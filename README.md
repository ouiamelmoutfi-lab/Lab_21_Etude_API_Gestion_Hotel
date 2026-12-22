# Lab 21 · Réservations d’hôtel avec REST, SOAP, GraphQL et gRPC

Les quatre API exposent la création, la consultation, la modification et l’annulation d’une réservation. Elles partagent le même schéma MariaDB et les mêmes quatre requêtes SQL. Cette organisation garde la persistance comparable d’un transport à l’autre.

## Démarrer les services

Créer la base hôtel puis appliquer `sql/schema.sql`. Le jeu contient un client et une chambre de démonstration. Les services lisent `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER` et `DB_PASSWORD`. Les mesures documentées utilisent une base de test dédiée sur 53306.

Ouvrir le projet Maven dans IntelliJ avec Java 21 et lancer `HotelApplication` avec le profil correspondant. Pour Apollo et le client React, installer les dépendances avec `npm ci` dans leurs dossiers respectifs.

| Transport | Démarrage | Accès |
| --- | --- | --- |
| REST | Profil `rest`, `HOTEL_PORT=8120` | `/reservations` |
| SOAP | Profil `soap`, `HOTEL_PORT=8121` | `/ws` et `/ws/reservations.wsdl` |
| GraphQL | `npm start` dans `apollo` | `/graphql` sur 8122 |
| gRPC | Profil `grpc`, `HOTEL_PORT=8123` | Protobuf sur 9190, Actuator sur 8123 |
| React | `npm run dev` dans `frontend` | Port 5173, client REST et GraphQL |

## Vérifier les réservations

Le contrôle de bout en bout crée une réservation, relit ses préférences, les modifie puis supprime l’enregistrement. Les quatre transports ont passé ce contrôle. [Résultat CRUD](mesures/resultats/controle-crud.json)

![Création REST depuis le client React](captures/01-reservation-rest.png)

Le client React permet aussi de sélectionner GraphQL et envoie les mutations au serveur Apollo.

![Création GraphQL depuis le même client](captures/02-reservation-graphql.png)

![Contrat WSDL exposé par Spring-WS](captures/03-contrat-soap.png)

Le contrat gRPC est dans `src/main/proto/reservations.proto`. Maven génère les classes et les stubs à partir de ce fichier.

## Comparer les mesures

`npm --prefix apollo run benchmark` enchaîne les quatre opérations pour chaque client lancé en parallèle. Le script mesure des salves locales de **10, 100, 500 et 1 000 clients**, répétées trois fois, avec **1, 10 et 100 Kio** dans le champ préférences des opérations d’écriture. Les requêtes de lecture et d’annulation transmettent seulement l’identifiant. Le volume transmis varie selon le transport. Le débit de chaque salve couvre les quatre opérations. Les latences et erreurs sont ventilées par opération.

| API | Opérations tentées | Échecs | Erreurs (%) |
| --- | --- | --- | --- |
| REST | 57960 | 0 | 0.00 |
| SOAP | 57945 | 12 | 0.02 |
| GraphQL | 57960 | 0 | 0.00 |
| gRPC | 57677 | 113 | 0.20 |

Pour les salves à 1 000 clients avec 100 Kio, le débit médian des trois essais est de 516.1 op/s pour REST, 193.5 op/s pour SOAP, 159.3 op/s pour GraphQL, 259.7 op/s pour gRPC.

Les échecs observés concernent SOAP et gRPC à 1 000 clients et 100 Kio. Les journaux Java montrent des attentes supérieures à 5 secondes dans le pool JDBC de 24 connexions. Une opération en échec interrompt le cycle de sa réservation et les opérations suivantes peuvent donc être absentes.

[Données par taille, palier, transport et opération](mesures/resultats/campagne-locale.csv)

[Comparaison par opération](mesures/resultats/bilan.md) · [Export Prometheus](mesures/resultats/ressources.csv)

Le plan JMeter REST constitue un contrôle supplémentaire du cycle sur 10 threads. [Échantillons JMeter](mesures/resultats/jmeter-rest.jtl)

![Séries de CPU, mémoire et requêtes dans Grafana](captures/04-grafana-hotel.png)

REST et GraphQL s’intègrent directement au client React de ce TP. SOAP publie le WSDL et gRPC génère les stubs à partir du contrat. Les validations de données sont actives. Les charges ont été mesurées sur une seule machine avec d’autres essais en cours. Le cluster sert à valider séparément le déploiement et le CRUD. Les mesures ont utilisé des connexions locales sans TLS ni OAuth2/JWT.

## Valider le déploiement Kubernetes

Les deux images ont été construites avec Podman à partir de `Containerfile.java` et `Containerfile.apollo`. Le déploiement utilise trois profils de l’image Java, une image Apollo et une base MariaDB isolée. Les API ont les mêmes limites de 4 vCPU et 8 Gio dans les manifests.

Importer les images dans le cluster, créer le namespace `hotel-lab21` et le Secret `hotel-db` avec la clé `DB_PASSWORD`, puis lancer `kubectl apply -k .`. La base de démonstration initialise le schéma depuis la ConfigMap. Le stockage de cette instance est temporaire et lié au pod.

Les quatre API ont passé le contrôle CRUD via des redirections de ports. [Résultat Kubernetes](mesures/resultats/controle-kubernetes.json)

![Pods et services prêts dans le cluster de test](captures/05-kubernetes.png)
