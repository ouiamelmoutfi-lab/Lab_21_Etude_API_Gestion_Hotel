import { createRequire } from 'node:module';
import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { performance } from 'node:perf_hooks';

const require = createRequire(new URL('../apollo/package.json', import.meta.url));
const grpc = require('@grpc/grpc-js');
const loader = require('@grpc/proto-loader');
const proto = loader.loadSync(fileURLToPath(new URL('../src/main/proto/reservations.proto', import.meta.url)), {longs: String});
const rpc = new (grpc.loadPackageDefinition(proto).hotel.Reservations)(
    process.env.HOTEL_GRPC_TARGET ?? '127.0.0.1:9190', grpc.credentials.createInsecure());
const simple = process.argv.includes('--controle');
const urls = {
    rest: process.env.HOTEL_REST_URL ?? 'http://127.0.0.1:8120',
    soap: process.env.HOTEL_SOAP_URL ?? 'http://127.0.0.1:8121',
    graphql: process.env.HOTEL_GRAPHQL_URL ?? 'http://127.0.0.1:8122',
};
const resultDirectory = new URL('../mesures/resultats/', import.meta.url);
const controlFile = process.env.HOTEL_CONTROL_FILE ?? 'controle-crud.json';
const fields = 'id clientId chambreId dateDebut dateFin preferences';
const graphOperations = {
    create: ['mutation($input:ReservationInput!){createReservation(input:$input){'+fields+'}}','createReservation'],
    read: ['query($id:ID!){reservation(id:$id){'+fields+'}}','reservation'],
    change: ['mutation($id:ID!,$input:ReservationInput!){updateReservation(id:$id,input:$input){'+fields+'}}','updateReservation'],
    remove: ['mutation($id:ID!){deleteReservation(id:$id)}','deleteReservation'],
};
const statuses = {create: 201, read: 200, change: 200, remove: 204};

async function rest(operation, id, input) {
    const method = {create:'POST',read:'GET',change:'PUT',remove:'DELETE'}[operation];
    const url = urls.rest + '/reservations' + (id ? '/' + id : '');
    const response = await fetch(url,{method, signal:AbortSignal.timeout(20000),
        headers:{'Content-Type':'application/json'}, body:input && JSON.stringify(input)});
    if (response.status !== statuses[operation]) throw new Error('REST ' + response.status);
    return response.status === 204 ? {deleted:true} : response.json();
}

async function soap(operation, id, input) {
    const value = Object.entries({...(id ? {id} : {}),...input})
        .map(([key, data]) => '<h:' + key + '>' + data + '</h:' + key + '>').join('');
    const body = '<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/" '
        + 'xmlns:h="http://ensmarrakech.ma/reservations"><soap:Body><h:' + operation + 'Request>'
        + value + '</h:' + operation + 'Request></soap:Body></soap:Envelope>';
    const response = await fetch(urls.soap + '/ws', {
        method:'POST',signal:AbortSignal.timeout(20000),headers:{'Content-Type':'text/xml; charset=utf-8'},body,
    });
    const xml = await response.text();
    if (!response.ok || !xml.includes(operation + 'Response')) throw new Error('SOAP ' + response.status + ' ' + xml.slice(0,400));
    return operation === 'remove' ? {deleted:xml.includes('>true<')}
        : Object.fromEntries([...xml.matchAll(/<(?:\w+:)?(id|preferences)>([^<]*)<\//g)].map(match=>match.slice(1)));
}

async function graphql(operation, id, input) {
    const [query,key] = graphOperations[operation];
    const response = await fetch(urls.graphql + '/graphql', {
        method:'POST',signal:AbortSignal.timeout(20000),headers:{'Content-Type':'application/json'},
        body:JSON.stringify({query,variables:{id:id && String(id),input:input && {...input,
            clientId:String(input.clientId),chambreId:String(input.chambreId)}}}),
    });
    const data = await response.json();
    if (!response.ok || data.errors) throw new Error(JSON.stringify(data.errors ?? response.status));
    return operation === 'remove' ? {deleted:data.data[key]} : data.data[key];
}

function grpcRequest(operation, id, input) {
    const request = operation === 'create' ? input : operation === 'change' ? {id,input} : {id};
    return new Promise((resolve,reject) => rpc[operation](request,{deadline:Date.now()+20000},
        (error,result)=>error ? reject(error) : resolve(result)));
}

const protocols = {REST:rest, SOAP:soap, GraphQL:graphql, gRPC:grpcRequest};
const operations = ['create','read','change','remove'];
const levels = [10,100,500,1000];
const sizes = [1024,10240,102400];
const repetitions = 3;
const rows = [['protocole','concurrence','preferences_octets','repetition','operation','requêtes','erreurs','moyenne_ms','p50_ms','p95_ms','p99_ms','cycle_op_s']];
const controls = {};
const makeInput = size => ({clientId:1,chambreId:1,dateDebut:'2027-01-10',dateFin:'2027-01-13',preferences:'x'.repeat(size)});

async function cycle(adapter, data, measures){
    let id;
    try {
        for (const operation of operations) {
            const start = performance.now();
            try {
                const input = operation === 'create' ? data : operation === 'change'
                    ? {...data,preferences:'y'+data.preferences.slice(1)} : undefined;
                const row = await adapter(operation,id,input);
                if (operation === 'create') {
                    id = row.id;
                    if (!id) throw Error('Identifiant absent');
                }
                if (operation === 'remove' && !row.deleted) throw Error('Suppression non confirmée');
                if (operation === 'read' && row.preferences !== data.preferences) throw Error('Lecture différente');
                if (operation === 'change' && row.preferences !== input.preferences) throw Error('Modification non confirmée');
                measures[operation].ok.push(performance.now()-start);
                if (operation === 'remove') id = undefined;
            } catch(error) {
                measures[operation].errors.push(error.message);
                break;
            }
        }
    } finally {
        if (id) await adapter('remove',id).catch(()=>{});
    }
}

function measuresForOperations(){
    return Object.fromEntries(operations.map(operation=>[operation,{ok:[],errors:[]}]));
}

await mkdir(resultDirectory,{recursive:true});
try {
    for (const [name, adapter] of Object.entries(protocols)) {
        const initial = measuresForOperations();
        await cycle(adapter,makeInput(1024),initial);
        controls[name] = Object.fromEntries(Object.entries(initial).map(([key,data])=>[
            key,{success:data.ok.length===1,errors:data.errors},
        ]));
        if (Object.values(controls[name]).some(operation=>!operation.success)) {
            console.error(name,controls[name]);
            throw Error('Contrôle CRUD en échec');
        }
        console.log(name + ' — CRUD vérifié');
        if (simple) continue;
        for (const size of sizes) for (const level of levels) for (let run=1;run<=repetitions;run++) {
            const measures = measuresForOperations();
            const data = makeInput(size);
            const start = performance.now();
            await Promise.all(Array.from({length:level},()=>cycle(adapter,data,measures)));
            const seconds=(performance.now()-start)/1000;
            const completed=operations.reduce((total,op)=>total+measures[op].ok.length,0);
            for (const operation of operations) {
                const {ok,errors}=measures[operation];
                ok.sort((a,b)=>a-b);
                const percentile=q=>ok.length ? ok[Math.ceil(q*ok.length)-1].toFixed(2) : '';
                rows.push([name,level,size,run,operation,ok.length+errors.length,errors.length,
                    ok.length ? (ok.reduce((a,b)=>a+b,0)/ok.length).toFixed(2) : '',
                    percentile(.5),percentile(.95),percentile(.99),(completed/seconds).toFixed(2)]);
                if (errors.length) console.log(name,level,size,run,operation,errors.length,errors[0]);
            }
            if (run===3) console.log(name,size,level,completed,'opérations sur',4*level);
            await writeFile(new URL('campagne-locale.csv',resultDirectory),rows.map(row=>row.join(',')).join('\n')+'\n');
        }
    }
} finally {
    await writeFile(new URL(controlFile,resultDirectory),JSON.stringify(controls,null,2)+'\n');
    rpc.close();
}
