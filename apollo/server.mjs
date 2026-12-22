import {readFileSync} from 'node:fs';
import {ApolloServer} from '@apollo/server';
import {expressMiddleware} from '@as-integrations/express5';
import express from 'express';
import {GraphQLError} from 'graphql';
import mysql from 'mysql2/promise';
import {collectDefaultMetrics, Counter, Histogram, register} from 'prom-client';

const pool = mysql.createPool({
    host: process.env.DB_HOST ?? '127.0.0.1',
    port: Number(process.env.DB_PORT ?? 53306),
    user: process.env.DB_USER ?? 'hotel',
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME ?? 'hotel',
    dateStrings: true,
    connectionLimit: 24,
});
const sql = Object.fromEntries(['insert', 'find', 'update', 'delete'].map(name => [
    name, readFileSync(new URL('../sql/requetes/' + name + '.sql', import.meta.url), 'utf8').trim(),
]));

function parameters(input) {
    const {clientId, chambreId, dateDebut, dateFin, preferences} = input;
    if (!Number.isSafeInteger(Number(clientId)) || Number(clientId) < 1 ||
        !Number.isSafeInteger(Number(chambreId)) || Number(chambreId) < 1 ||
        !/^\d{4}-\d\d-\d\d$/.test(dateDebut) || !/^\d{4}-\d\d-\d\d$/.test(dateFin) || dateFin <= dateDebut) {
        throw new GraphQLError('Client, chambre et dates valides sont requis', {extensions: {code: 'BAD_USER_INPUT'}});
    }
    return [Number(clientId), Number(chambreId), dateDebut, dateFin, preferences];
}

async function find(id, db = pool) {
    const [[row]] = await db.execute(sql.find, [Number(id)]);
    if (!row) throw new GraphQLError('Réservation introuvable', {extensions: {code: 'NOT_FOUND'}});
    return row;
}

async function transaction(action) {
    const connection = await pool.getConnection();
    try {
        await connection.beginTransaction();
        const result = await action(connection);
        await connection.commit();
        return result;
    } catch (error) {
        await connection.rollback();
        throw error;
    } finally {
        connection.release();
    }
}

const typeDefs = `
    type Reservation {
        id: ID!, clientId: ID!, chambreId: ID!,
        dateDebut: String!, dateFin: String!, preferences: String!
    }
    input ReservationInput {
        clientId: ID!, chambreId: ID!, dateDebut: String!, dateFin: String!, preferences: String!
    }
    type Query { reservation(id: ID!): Reservation! }
    type Mutation {
        createReservation(input: ReservationInput!): Reservation!
        updateReservation(id: ID!, input: ReservationInput!): Reservation!
        deleteReservation(id: ID!): Boolean!
    }
`;

const server = new ApolloServer({typeDefs, resolvers: {
    Query: {reservation: (_, {id}) => find(id)},
    Mutation: {
        createReservation: (_, {input}) => transaction(async connection => {
            const [result] = await connection.execute(sql.insert, parameters(input));
            return find(result.insertId, connection);
        }),
        updateReservation: (_, {id, input}) => transaction(async connection => {
            await connection.execute(sql.update, [...parameters(input), Number(id)]);
            return find(id, connection);
        }),
        deleteReservation: async (_, {id}) => {
            const [result] = await pool.execute(sql.delete, [Number(id)]);
            if (!result.affectedRows) throw new GraphQLError('Réservation introuvable', {extensions: {code: 'NOT_FOUND'}});
            return true;
        },
    },
}});

collectDefaultMetrics();
const requests = new Counter({name: 'hotel_http_requests_total', help: 'GraphQL HTTP requests'});
const duration = new Histogram({name: 'hotel_http_request_duration_seconds', help: 'GraphQL HTTP latency'});
await server.start();
const app = express();
app.get('/health', async (_, response) => {
    await pool.query('SELECT 1');
    response.json({status:'UP'});
});
app.get('/metrics', async (_, response) => {
    response.type(register.contentType).send(await register.metrics());
});
app.use('/graphql', express.json({limit: '1mb'}), (req, res, next) => {
    const end = duration.startTimer();
    res.on('finish', () => { requests.inc(); end(); });
    next();
}, expressMiddleware(server));
app.listen(Number(process.env.HOTEL_PORT ?? 8122), process.env.HOTEL_HOST ?? '127.0.0.1',
    () => console.log('Apollo Server prêt sur /graphql'));
