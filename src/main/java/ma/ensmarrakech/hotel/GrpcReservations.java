package ma.ensmarrakech.hotel;

import java.time.LocalDate;
import java.time.format.DateTimeParseException;
import java.util.NoSuchElementException;
import java.util.function.Supplier;
import io.grpc.Status;
import io.grpc.stub.StreamObserver;
import io.micrometer.core.instrument.MeterRegistry;
import io.micrometer.core.instrument.Timer;
import net.devh.boot.grpc.server.service.GrpcService;
import org.springframework.context.annotation.Profile;
import org.springframework.dao.DataIntegrityViolationException;
import ma.ensmarrakech.hotel.grpc.*;

@Profile("grpc")
@GrpcService
class GrpcReservations extends ReservationsGrpc.ReservationsImplBase {
    private final ReservationStore store;
    private final MeterRegistry metrics;

    GrpcReservations(ReservationStore store, MeterRegistry metrics) {
        this.store = store;
        this.metrics = metrics;
    }

    @Override
    public void create(ReservationInput input, StreamObserver<Reservation> out) {
        respond("create", out, () -> encode(store.create(decode(input))));
    }
    @Override
    public void read(ReservationId id, StreamObserver<Reservation> out) {
        respond("read", out, () -> encode(store.read(id.getId())));
    }
    @Override
    public void change(ChangeReservation request, StreamObserver<Reservation> out) {
        respond("change", out, () -> encode(store.change(request.getId(), decode(request.getInput()))));
    }
    @Override
    public void remove(ReservationId id, StreamObserver<Deletion> out) {
        respond("remove", out, () -> {
            store.remove(id.getId());
            return Deletion.newBuilder().setDeleted(true).build();
        });
    }

    private <T> void respond(String operation, StreamObserver<T> out, Supplier<T> action) {
        Timer.Sample sample = Timer.start(metrics);
        Status status = Status.OK;
        try {
            out.onNext(action.get());
            out.onCompleted();
        } catch (NoSuchElementException e) {
            status = Status.NOT_FOUND;
            out.onError(status.asRuntimeException());
        } catch (IllegalArgumentException | DateTimeParseException | DataIntegrityViolationException e) {
            status = Status.INVALID_ARGUMENT;
            out.onError(status.asRuntimeException());
        } finally {
            sample.stop(metrics.timer("hotel.grpc.requests", "operation", operation, "status", status.getCode().name()));
        }
    }

    private static ReservationStore.Input decode(ReservationInput input) {
        return new ReservationStore.Input(input.getClientId(), input.getChambreId(),
                LocalDate.parse(input.getDateDebut()), LocalDate.parse(input.getDateFin()), input.getPreferences());
    }

    private static Reservation encode(ReservationStore.Reservation result) {
        return Reservation.newBuilder().setId(result.id()).setClientId(result.clientId())
                .setChambreId(result.chambreId()).setDateDebut(result.dateDebut().toString())
                .setDateFin(result.dateFin().toString()).setPreferences(result.preferences()).build();
    }
}
