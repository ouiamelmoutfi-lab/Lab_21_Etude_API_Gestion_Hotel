# Lab 21 — Mesurer quatre API pour la réservation hôtelière

Ce guide reprend le protocole de l’étude. Les chiffres et les captures d’exécution seront à produire pendant les essais. [Énoncé sur MLIAEdu](https://mliaedu.toubkalit.com/student/courses/7/labs/182)

## Définir le même service pour chaque technologie

Une API de réservation doit pouvoir créer, consulter, modifier et supprimer une réservation. La création renseigne le client, les dates et les préférences de chambre. La consultation restitue les détails. La modification peut changer les dates ou les renseignements du client. L’annulation peut être demandée par l’utilisateur ou un administrateur. L’étude évalue une plateforme multi-utilisateur destinée à traiter un volume important de requêtes et des messages de tailles différentes.

| Objet | Champs à modéliser |
| --- | --- |
| `Client` | `id`, `nom`, `prenom`, `email`, `telephone` |
| `Chambre` | `id`, `type` (simple, double, etc.), `prix` par nuit, `disponible` |
| `Réservation` | `client`, `chambre`, `dateDebut`, `dateFin`, `preferences` |

Utiliser Spring Boot pour REST et SOAP, Apollo Server pour GraphQL et la bibliothèque Java gRPC pour gRPC. Le client React sert à vérifier les quatre opérations. Garder les mêmes requêtes SQL et le même stockage MySQL ou PostgreSQL pour toutes les variantes. Le serveur peut être local ou dans le cloud en gardant une configuration identique.

![Architecture illustrée dans l’énoncé](assets/images/001.png)

## Organiser les vérifications et les essais de charge

Valider d’abord le CRUD de chaque variante. Pour REST, les opérations correspondent à `POST`, `GET`, `PUT` et `DELETE`. Exécuter les opérations équivalentes dans SOAP, avec des queries ou mutations GraphQL, puis avec les appels gRPC.

Combiner les charges de **10, 100, 500 et 1 000 requêtes simultanées** avec des messages de **1, 10 et 100 Ko**. Le premier décrit une réservation simple, le second ajoute des détails et le dernier représente un dossier plus lourd avec pièces jointes ou historique.

L’énoncé prévoit un environnement équivalent par service, avec **4 vCPU, 8 Go de RAM et 100 Go de SSD**. Standardiser la configuration avec Docker et utiliser Kubernetes pour l’orchestration à grande échelle. Faire monter la charge progressivement et refaire chaque essai **trois fois**. Utiliser des scripts pour répéter la même procédure, documenter la configuration et automatiser les campagnes avec CI/CD.

### Outils indiqués dans la fiche

| Besoin | Outils et rôle |
| --- | --- |
| Générer la charge | JMeter 5.5 pour les plans et les temps de réponse, k6 0.42.0 pour le stress et l’endurance, Locust 2.15.1 pour les scénarios utilisateur Python et Gatling 3.9.0 pour la montée progressive |
| Collecter et afficher | Prometheus 2.42.0 avec une collecte toutes les 15 s et Grafana 9.5.1 pour les tableaux de bord |
| Suivre les appels et les journaux | Jaeger 1.41.0 pour tracer une requête de bout en bout, Elastic Stack 8.7.0 pour centraliser et analyser les logs |
| Examiner la performance | Apache Benchmark 2.3 pour les vérifications HTTP ciblées, wrk 4.2.0 pour le débit HTTP, Wireshark 4.0.5 pour le réseau et Chrome DevTools pour le chargement côté client |
| Valider manuellement | Postman 10.13.0 pour REST et GraphQL, BloomRPC 1.5.3 pour gRPC, GraphQL Playground 1.8.10 pour les requêtes GraphQL et SoapUI 5.7.0 pour SOAP ou REST |

## Collecter les mêmes indicateurs partout

Relever les latences moyenne et médiane, p95 et p99, le débit, les erreurs et la latence réseau. Observer CPU, mémoire, disque, réseau, temps des requêtes SQL et connexions. Exporter les mesures utiles en CSV. Pour comparer la simplicité, noter le temps de réalisation, le nombre de lignes, les outils et le temps de prise en main. Comparer également TLS, le support d’OAuth2 et de JWT, la résistance aux attaques, la flexibilité et le comportement sous une charge croissante.

### Latence des opérations (ms)

| Taille (Ko) | Opération | REST | SOAP | GraphQL | gRPC |
| --- | --- | --- | --- | --- | --- |
| 1 | Créer |  |  |  |  |
| 1 | Consulter |  |  |  |  |
| 1 | Modifier |  |  |  |  |
| 1 | Supprimer |  |  |  |  |
| 10 | Créer |  |  |  |  |
| 10 | Consulter |  |  |  |  |
| 10 | Modifier |  |  |  |  |
| 10 | Supprimer |  |  |  |  |
| 100 | Créer |  |  |  |  |
| 100 | Consulter |  |  |  |  |
| 100 | Modifier |  |  |  |  |
| 100 | Supprimer |  |  |  |  |

### Charge, débit et consommation

| Débit (req/s) selon la concurrence | REST | SOAP | GraphQL | gRPC |
| --- | --- | --- | --- | --- |
| 10 |  |  |  |  |
| 100 |  |  |  |  |
| 500 |  |  |  |  |
| 1 000 |  |  |  |  |

| CPU (%) selon la concurrence | REST | SOAP | GraphQL | gRPC |
| --- | --- | --- | --- | --- |
| 10 |  |  |  |  |
| 100 |  |  |  |  |
| 500 |  |  |  |  |
| 1 000 |  |  |  |  |

| Mémoire (Mo) selon la concurrence | REST | SOAP | GraphQL | gRPC |
| --- | --- | --- | --- | --- |
| 10 |  |  |  |  |
| 100 |  |  |  |  |
| 500 |  |  |  |  |
| 1 000 |  |  |  |  |

### Effort de développement

| Critère | REST | SOAP | GraphQL | gRPC |
| --- | --- | --- | --- | --- |
| Temps de mise en place (h) | | | | |
| Lignes de code | | | | |
| Outils à disposition | | | | |
| Temps de prise en main (jours) | | | | |

### Sécurité

| Critère | REST | SOAP | GraphQL | gRPC |
| --- | --- | --- | --- | --- |
| Support TLS/SSL | Oui/Non | Oui/Non | Oui/Non | Oui/Non |
| Authentification disponible | | | | |
| Résistance aux attaques | | | | |

### Bilan par technologie

| Critère | REST | SOAP | GraphQL | gRPC |
| --- | --- | --- | --- | --- |
| Latence moyenne (ms) | | | | |
| Débit moyen (req/s) | | | | |
| CPU moyen (%) | | | | |
| Mémoire moyenne (Mo) | | | | |
| Sécurité et flexibilité | | | | |
| Simplicité de mise en œuvre | | | | |

Fonder les recommandations sur les mesures des quatre variantes. Préciser les usages pour lesquels chaque solution répond le mieux au besoin.
