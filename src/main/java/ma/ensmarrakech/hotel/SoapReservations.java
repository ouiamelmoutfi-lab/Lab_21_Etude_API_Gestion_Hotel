package ma.ensmarrakech.hotel;

import java.time.LocalDate;
import javax.xml.parsers.DocumentBuilderFactory;
import javax.xml.parsers.ParserConfigurationException;
import org.springframework.context.annotation.Profile;
import org.springframework.ws.server.endpoint.annotation.*;
import org.w3c.dom.Document;
import org.w3c.dom.Element;

@Profile("soap")
@Endpoint
class SoapReservations {
    static final String NAMESPACE = "http://ensmarrakech.ma/reservations";
    private final ReservationStore store;

    SoapReservations(ReservationStore store) { this.store = store; }

    @PayloadRoot(namespace=NAMESPACE, localPart="createRequest")
    @ResponsePayload
    public Element create(@RequestPayload Element request) {
        return reservation("createResponse", store.create(input(request)));
    }

    @PayloadRoot(namespace=NAMESPACE, localPart="readRequest")
    @ResponsePayload
    public Element read(@RequestPayload Element request) {
        return reservation("readResponse", store.read(number(request, "id")));
    }

    @PayloadRoot(namespace=NAMESPACE, localPart="changeRequest")
    @ResponsePayload
    public Element change(@RequestPayload Element request) {
        return reservation("changeResponse", store.change(number(request, "id"), input(request)));
    }

    @PayloadRoot(namespace=NAMESPACE, localPart="removeRequest")
    @ResponsePayload
    public Element remove(@RequestPayload Element request) {
        store.remove(number(request, "id"));
        Element root = element("removeResponse");
        field(root, "deleted", "true");
        return root;
    }

    private static Element reservation(String name, ReservationStore.Reservation row) {
        Element root = element(name);
        field(root, "id", row.id());
        field(root, "clientId", row.clientId());
        field(root, "chambreId", row.chambreId());
        field(root, "dateDebut", row.dateDebut());
        field(root, "dateFin", row.dateFin());
        field(root, "preferences", row.preferences());
        return root;
    }

    private static ReservationStore.Input input(Element request) {
        return new ReservationStore.Input(number(request, "clientId"), number(request, "chambreId"),
                LocalDate.parse(text(request, "dateDebut")), LocalDate.parse(text(request, "dateFin")),
                text(request, "preferences"));
    }

    private static long number(Element element, String name) {
        return Long.parseLong(text(element, name));
    }

    private static String text(Element element, String name) {
        var matches = element.getElementsByTagNameNS(NAMESPACE, name);
        if (matches.getLength() != 1) {
            throw new IllegalArgumentException("Champ SOAP obligatoire : " + name);
        }
        return matches.item(0).getTextContent();
    }

    private static Element element(String name) {
        try {
            Document document = DocumentBuilderFactory.newDefaultInstance().newDocumentBuilder().newDocument();
            Element root = document.createElementNS(NAMESPACE, "h:" + name);
            document.appendChild(root);
            return root;
        } catch (ParserConfigurationException e) {
            throw new IllegalStateException("Construction de la réponse SOAP", e);
        }
    }

    private static void field(Element root, String name, Object value) {
        Element child = root.getOwnerDocument().createElementNS(NAMESPACE, "h:" + name);
        child.setTextContent(value.toString());
        root.appendChild(child);
    }
}
