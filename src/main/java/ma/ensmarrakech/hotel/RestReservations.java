package ma.ensmarrakech.hotel;

import java.net.URI;
import java.util.NoSuchElementException;
import org.springframework.context.annotation.Profile;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import ma.ensmarrakech.hotel.ReservationStore.Input;
import ma.ensmarrakech.hotel.ReservationStore.Reservation;

@Profile("rest")
@RestController
@RequestMapping("/reservations")
class RestReservations {
    private final ReservationStore store;

    RestReservations(ReservationStore store) { this.store = store; }

    @PostMapping
    ResponseEntity<Reservation> create(@RequestBody Input input) {
        Reservation reservation = store.create(input);
        return ResponseEntity.created(URI.create("/reservations/" + reservation.id())).body(reservation);
    }
    @GetMapping("/{id}")
    Reservation read(@PathVariable long id) { return store.read(id); }
    @PutMapping("/{id}")
    Reservation change(@PathVariable long id, @RequestBody Input input) { return store.change(id, input); }
    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void remove(@PathVariable long id) { store.remove(id); }

    @ExceptionHandler(NoSuchElementException.class)
    @ResponseStatus(HttpStatus.NOT_FOUND)
    void missing() {}

    @ExceptionHandler({IllegalArgumentException.class, DataIntegrityViolationException.class})
    @ResponseStatus(HttpStatus.BAD_REQUEST)
    void invalid() {}
}
