package ma.ensmarrakech.hotel;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.sql.*;
import java.time.LocalDate;
import java.util.NoSuchElementException;
import org.springframework.core.io.ClassPathResource;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.support.GeneratedKeyHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
class ReservationStore {
    private final JdbcTemplate db;
    private final String insert = sql("insert");
    private final String find = sql("find");
    private final String update = sql("update");
    private final String delete = sql("delete");

    ReservationStore(JdbcTemplate db) {
        this.db = db;
    }

    @Transactional
    Reservation create(Input input) {
        validate(input);
        GeneratedKeyHolder keys = new GeneratedKeyHolder();
        db.update(connection -> {
            PreparedStatement statement = connection.prepareStatement(insert, Statement.RETURN_GENERATED_KEYS);
            statement.setLong(1, input.clientId);
            statement.setLong(2, input.chambreId);
            statement.setObject(3, input.dateDebut);
            statement.setObject(4, input.dateFin);
            statement.setString(5, input.preferences);
            return statement;
        }, keys);
        Number key = keys.getKey();
        if (key == null) {
            throw new IllegalStateException("Identifiant non généré");
        }
        return read(key.longValue());
    }

    Reservation read(long id) {
        return db.query(find, (row, index) -> new Reservation(row.getLong("id"),
                        row.getLong("clientId"), row.getLong("chambreId"),
                        row.getObject("dateDebut", LocalDate.class),
                        row.getObject("dateFin", LocalDate.class), row.getString("preferences")), id)
                .stream().findFirst().orElseThrow(() -> new NoSuchElementException("Réservation " + id));
    }

    @Transactional
    Reservation change(long id, Input input) {
        validate(input);
        db.update(update, input.clientId, input.chambreId, input.dateDebut,
                input.dateFin, input.preferences, id);
        return read(id);
    }

    void remove(long id) {
        if (db.update(delete, id) == 0) {
            throw new NoSuchElementException("Réservation " + id);
        }
    }

    private void validate(Input input) {
        if (input.clientId < 1 || input.chambreId < 1 || input.dateDebut == null || input.dateFin == null
                || !input.dateFin.isAfter(input.dateDebut) || input.preferences == null) {
            throw new IllegalArgumentException("Client, chambre, dates et préférences sont requis");
        }
    }

    private static String sql(String operation) {
        try {
            return new ClassPathResource("hotel-sql/requetes/" + operation + ".sql")
                    .getContentAsString(StandardCharsets.UTF_8).strip();
        } catch (IOException e) {
            throw new IllegalStateException("Requête SQL introuvable : " + operation, e);
        }
    }

    public record Reservation(long id, long clientId, long chambreId,
                              LocalDate dateDebut, LocalDate dateFin, String preferences) {}
    public record Input(long clientId, long chambreId,
                        LocalDate dateDebut, LocalDate dateFin, String preferences) {}
}
