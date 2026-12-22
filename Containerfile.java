FROM docker.io/library/eclipse-temurin:21-jre
WORKDIR /opt/hotel
COPY target/hotel-api-1.0.0.jar hotel.jar
USER 65532:65532
ENTRYPOINT ["java", "-jar", "hotel.jar"]
