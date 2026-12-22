package ma.ensmarrakech.hotel;

import org.springframework.boot.web.servlet.ServletRegistrationBean;
import org.springframework.context.ApplicationContext;
import org.springframework.context.annotation.*;
import org.springframework.core.io.ClassPathResource;
import org.springframework.ws.config.annotation.EnableWs;
import org.springframework.ws.transport.http.MessageDispatcherServlet;
import org.springframework.ws.wsdl.wsdl11.DefaultWsdl11Definition;
import org.springframework.xml.xsd.SimpleXsdSchema;
import org.springframework.xml.xsd.XsdSchema;

@EnableWs
@Configuration
@Profile("soap")
class SoapConfiguration {
    @Bean
    ServletRegistrationBean<MessageDispatcherServlet> hotelSoapServlet(ApplicationContext context) {
        MessageDispatcherServlet servlet = new MessageDispatcherServlet();
        servlet.setApplicationContext(context);
        servlet.setTransformWsdlLocations(true);
        return new ServletRegistrationBean<>(servlet, "/ws/*");
    }

    @Bean
    XsdSchema reservationSchema() {
        return new SimpleXsdSchema(new ClassPathResource("reservation.xsd"));
    }

    @Bean(name = "reservations")
    DefaultWsdl11Definition reservations(XsdSchema schema) {
        DefaultWsdl11Definition result = new DefaultWsdl11Definition();
        result.setPortTypeName("ReservationPort");
        result.setLocationUri("/ws");
        result.setTargetNamespace(SoapReservations.NAMESPACE);
        result.setSchema(schema);
        return result;
    }
}
