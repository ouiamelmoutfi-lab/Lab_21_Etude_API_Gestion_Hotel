# Comparaison des quatre API hôtel

## Latence par opération

Chaque cellule de latence est la médiane de trois valeurs par répétition. Les erreurs sont comptées séparément.

| API | Clients | Préférences (octets) | Opération | Médiane des p50 (ms) | Médiane des p95 (ms) | Échecs |
| --- | --- | --- | --- | --- | --- | --- |
| REST | 10 | 1024 | create | 21.72 | 30.53 | 0 |
| REST | 10 | 1024 | read | 8.62 | 13.11 | 0 |
| REST | 10 | 1024 | change | 19.46 | 28.56 | 0 |
| REST | 10 | 1024 | remove | 11.71 | 19.14 | 0 |
| REST | 100 | 1024 | create | 83.65 | 156.24 | 0 |
| REST | 100 | 1024 | read | 53.62 | 102.11 | 0 |
| REST | 100 | 1024 | change | 68.79 | 106.68 | 0 |
| REST | 100 | 1024 | remove | 42.46 | 83.12 | 0 |
| REST | 500 | 1024 | create | 435.82 | 1132.20 | 0 |
| REST | 500 | 1024 | read | 445.36 | 829.72 | 0 |
| REST | 500 | 1024 | change | 476.07 | 621.43 | 0 |
| REST | 500 | 1024 | remove | 313.48 | 484.79 | 0 |
| REST | 1000 | 1024 | create | 1170.65 | 1680.11 | 0 |
| REST | 1000 | 1024 | read | 854.31 | 1277.30 | 0 |
| REST | 1000 | 1024 | change | 936.44 | 1282.09 | 0 |
| REST | 1000 | 1024 | remove | 752.02 | 1047.68 | 0 |
| REST | 10 | 10240 | create | 34.50 | 50.24 | 0 |
| REST | 10 | 10240 | read | 9.85 | 21.02 | 0 |
| REST | 10 | 10240 | change | 44.65 | 49.17 | 0 |
| REST | 10 | 10240 | remove | 25.65 | 35.20 | 0 |
| REST | 100 | 10240 | create | 106.81 | 241.98 | 0 |
| REST | 100 | 10240 | read | 94.92 | 129.69 | 0 |
| REST | 100 | 10240 | change | 105.79 | 155.21 | 0 |
| REST | 100 | 10240 | remove | 53.41 | 100.15 | 0 |
| REST | 500 | 10240 | create | 349.12 | 806.38 | 0 |
| REST | 500 | 10240 | read | 327.74 | 595.42 | 0 |
| REST | 500 | 10240 | change | 269.82 | 392.00 | 0 |
| REST | 500 | 10240 | remove | 174.52 | 352.64 | 0 |
| REST | 1000 | 10240 | create | 594.63 | 1582.03 | 0 |
| REST | 1000 | 10240 | read | 899.72 | 1254.55 | 0 |
| REST | 1000 | 10240 | change | 547.30 | 758.50 | 0 |
| REST | 1000 | 10240 | remove | 395.74 | 583.07 | 0 |
| REST | 10 | 102400 | create | 19.68 | 21.77 | 0 |
| REST | 10 | 102400 | read | 4.57 | 6.88 | 0 |
| REST | 10 | 102400 | change | 17.35 | 22.29 | 0 |
| REST | 10 | 102400 | remove | 8.56 | 11.96 | 0 |
| REST | 100 | 102400 | create | 106.76 | 217.88 | 0 |
| REST | 100 | 102400 | read | 96.09 | 167.58 | 0 |
| REST | 100 | 102400 | change | 120.32 | 182.05 | 0 |
| REST | 100 | 102400 | remove | 51.12 | 114.79 | 0 |
| REST | 500 | 102400 | create | 755.93 | 1610.67 | 0 |
| REST | 500 | 102400 | read | 691.00 | 1759.09 | 0 |
| REST | 500 | 102400 | change | 714.25 | 1409.62 | 0 |
| REST | 500 | 102400 | remove | 336.76 | 921.19 | 0 |
| REST | 1000 | 102400 | create | 1634.30 | 3045.46 | 0 |
| REST | 1000 | 102400 | read | 1856.09 | 2743.54 | 0 |
| REST | 1000 | 102400 | change | 1505.16 | 2533.43 | 0 |
| REST | 1000 | 102400 | remove | 1656.56 | 2445.66 | 0 |
| SOAP | 10 | 1024 | create | 45.74 | 63.03 | 0 |
| SOAP | 10 | 1024 | read | 19.73 | 33.22 | 0 |
| SOAP | 10 | 1024 | change | 40.36 | 50.78 | 0 |
| SOAP | 10 | 1024 | remove | 34.77 | 49.24 | 0 |
| SOAP | 100 | 1024 | create | 221.27 | 473.33 | 0 |
| SOAP | 100 | 1024 | read | 195.44 | 461.65 | 0 |
| SOAP | 100 | 1024 | change | 244.17 | 368.02 | 0 |
| SOAP | 100 | 1024 | remove | 131.87 | 277.60 | 0 |
| SOAP | 500 | 1024 | create | 525.40 | 1482.55 | 0 |
| SOAP | 500 | 1024 | read | 473.41 | 1184.09 | 0 |
| SOAP | 500 | 1024 | change | 440.91 | 965.51 | 0 |
| SOAP | 500 | 1024 | remove | 395.46 | 939.24 | 0 |
| SOAP | 1000 | 1024 | create | 959.17 | 1773.62 | 0 |
| SOAP | 1000 | 1024 | read | 1202.26 | 1993.15 | 0 |
| SOAP | 1000 | 1024 | change | 1061.65 | 1652.35 | 0 |
| SOAP | 1000 | 1024 | remove | 1043.30 | 1664.71 | 0 |
| SOAP | 10 | 10240 | create | 43.27 | 48.09 | 0 |
| SOAP | 10 | 10240 | read | 13.45 | 26.72 | 0 |
| SOAP | 10 | 10240 | change | 39.37 | 45.27 | 0 |
| SOAP | 10 | 10240 | remove | 22.95 | 28.99 | 0 |
| SOAP | 100 | 10240 | create | 125.90 | 262.53 | 0 |
| SOAP | 100 | 10240 | read | 88.60 | 170.30 | 0 |
| SOAP | 100 | 10240 | change | 123.47 | 237.70 | 0 |
| SOAP | 100 | 10240 | remove | 85.40 | 190.07 | 0 |
| SOAP | 500 | 10240 | create | 586.11 | 1316.31 | 0 |
| SOAP | 500 | 10240 | read | 587.59 | 1247.35 | 0 |
| SOAP | 500 | 10240 | change | 614.77 | 1510.28 | 0 |
| SOAP | 500 | 10240 | remove | 503.07 | 1150.80 | 0 |
| SOAP | 1000 | 10240 | create | 1626.52 | 3145.62 | 0 |
| SOAP | 1000 | 10240 | read | 1673.94 | 2842.73 | 0 |
| SOAP | 1000 | 10240 | change | 968.50 | 1882.87 | 0 |
| SOAP | 1000 | 10240 | remove | 1165.68 | 1946.94 | 0 |
| SOAP | 10 | 102400 | create | 83.65 | 150.81 | 0 |
| SOAP | 10 | 102400 | read | 34.97 | 92.24 | 0 |
| SOAP | 10 | 102400 | change | 101.09 | 147.92 | 0 |
| SOAP | 10 | 102400 | remove | 52.01 | 112.17 | 0 |
| SOAP | 100 | 102400 | create | 700.52 | 871.01 | 0 |
| SOAP | 100 | 102400 | read | 411.83 | 557.10 | 0 |
| SOAP | 100 | 102400 | change | 554.69 | 670.04 | 0 |
| SOAP | 100 | 102400 | remove | 224.54 | 427.25 | 0 |
| SOAP | 500 | 102400 | create | 1109.74 | 2410.37 | 0 |
| SOAP | 500 | 102400 | read | 1234.69 | 2422.32 | 0 |
| SOAP | 500 | 102400 | change | 1601.74 | 3300.45 | 0 |
| SOAP | 500 | 102400 | remove | 1216.08 | 2694.32 | 0 |
| SOAP | 1000 | 102400 | create | 4022.70 | 7669.61 | 2 |
| SOAP | 1000 | 102400 | read | 6013.80 | 8910.44 | 0 |
| SOAP | 1000 | 102400 | change | 3765.54 | 6617.76 | 9 |
| SOAP | 1000 | 102400 | remove | 4651.24 | 6657.28 | 1 |
| GraphQL | 10 | 1024 | create | 41.88 | 43.46 | 0 |
| GraphQL | 10 | 1024 | read | 7.93 | 8.87 | 0 |
| GraphQL | 10 | 1024 | change | 41.44 | 46.19 | 0 |
| GraphQL | 10 | 1024 | remove | 32.01 | 34.55 | 0 |
| GraphQL | 100 | 1024 | create | 202.05 | 333.79 | 0 |
| GraphQL | 100 | 1024 | read | 94.20 | 122.59 | 0 |
| GraphQL | 100 | 1024 | change | 116.50 | 207.01 | 0 |
| GraphQL | 100 | 1024 | remove | 96.89 | 197.11 | 0 |
| GraphQL | 500 | 1024 | create | 1237.52 | 1767.48 | 0 |
| GraphQL | 500 | 1024 | read | 1526.66 | 1689.08 | 0 |
| GraphQL | 500 | 1024 | change | 1588.73 | 2217.50 | 0 |
| GraphQL | 500 | 1024 | remove | 2085.66 | 2365.59 | 0 |
| GraphQL | 1000 | 1024 | create | 1224.49 | 1942.93 | 0 |
| GraphQL | 1000 | 1024 | read | 1366.40 | 1677.52 | 0 |
| GraphQL | 1000 | 1024 | change | 1294.27 | 1998.45 | 0 |
| GraphQL | 1000 | 1024 | remove | 1676.82 | 1986.38 | 0 |
| GraphQL | 10 | 10240 | create | 53.85 | 58.06 | 0 |
| GraphQL | 10 | 10240 | read | 15.55 | 23.42 | 0 |
| GraphQL | 10 | 10240 | change | 51.96 | 68.03 | 0 |
| GraphQL | 10 | 10240 | remove | 33.92 | 54.95 | 0 |
| GraphQL | 100 | 10240 | create | 246.54 | 381.92 | 0 |
| GraphQL | 100 | 10240 | read | 196.53 | 265.38 | 0 |
| GraphQL | 100 | 10240 | change | 231.77 | 331.70 | 0 |
| GraphQL | 100 | 10240 | remove | 140.91 | 293.96 | 0 |
| GraphQL | 500 | 10240 | create | 2005.04 | 2807.26 | 0 |
| GraphQL | 500 | 10240 | read | 1474.54 | 1922.61 | 0 |
| GraphQL | 500 | 10240 | change | 1322.30 | 1707.19 | 0 |
| GraphQL | 500 | 10240 | remove | 1258.89 | 1653.68 | 0 |
| GraphQL | 1000 | 10240 | create | 1437.92 | 2421.43 | 0 |
| GraphQL | 1000 | 10240 | read | 1244.66 | 1952.43 | 0 |
| GraphQL | 1000 | 10240 | change | 1104.02 | 1880.22 | 0 |
| GraphQL | 1000 | 10240 | remove | 1500.81 | 1832.54 | 0 |
| GraphQL | 10 | 102400 | create | 36.34 | 37.87 | 0 |
| GraphQL | 10 | 102400 | read | 8.13 | 10.00 | 0 |
| GraphQL | 10 | 102400 | change | 33.19 | 37.97 | 0 |
| GraphQL | 10 | 102400 | remove | 16.17 | 26.50 | 0 |
| GraphQL | 100 | 102400 | create | 147.17 | 206.72 | 0 |
| GraphQL | 100 | 102400 | read | 118.64 | 156.36 | 0 |
| GraphQL | 100 | 102400 | change | 263.00 | 297.58 | 0 |
| GraphQL | 100 | 102400 | remove | 110.65 | 225.86 | 0 |
| GraphQL | 500 | 102400 | create | 1600.97 | 2260.36 | 0 |
| GraphQL | 500 | 102400 | read | 1290.93 | 1850.50 | 0 |
| GraphQL | 500 | 102400 | change | 1370.20 | 2229.49 | 0 |
| GraphQL | 500 | 102400 | remove | 1080.01 | 1777.25 | 0 |
| GraphQL | 1000 | 102400 | create | 4931.31 | 9315.95 | 0 |
| GraphQL | 1000 | 102400 | read | 4207.05 | 8346.31 | 0 |
| GraphQL | 1000 | 102400 | change | 5767.05 | 9196.88 | 0 |
| GraphQL | 1000 | 102400 | remove | 7092.40 | 9676.91 | 0 |
| gRPC | 10 | 1024 | create | 83.60 | 129.15 | 0 |
| gRPC | 10 | 1024 | read | 28.11 | 43.05 | 0 |
| gRPC | 10 | 1024 | change | 80.79 | 121.59 | 0 |
| gRPC | 10 | 1024 | remove | 70.48 | 75.86 | 0 |
| gRPC | 100 | 1024 | create | 298.14 | 570.51 | 0 |
| gRPC | 100 | 1024 | read | 176.67 | 268.83 | 0 |
| gRPC | 100 | 1024 | change | 224.15 | 328.18 | 0 |
| gRPC | 100 | 1024 | remove | 188.45 | 306.23 | 0 |
| gRPC | 500 | 1024 | create | 762.41 | 1296.61 | 0 |
| gRPC | 500 | 1024 | read | 503.33 | 778.07 | 0 |
| gRPC | 500 | 1024 | change | 354.73 | 671.76 | 0 |
| gRPC | 500 | 1024 | remove | 505.40 | 732.54 | 0 |
| gRPC | 1000 | 1024 | create | 714.69 | 1711.81 | 0 |
| gRPC | 1000 | 1024 | read | 927.37 | 1357.96 | 0 |
| gRPC | 1000 | 1024 | change | 782.11 | 1304.23 | 0 |
| gRPC | 1000 | 1024 | remove | 923.51 | 1301.64 | 0 |
| gRPC | 10 | 10240 | create | 55.66 | 57.69 | 0 |
| gRPC | 10 | 10240 | read | 5.20 | 10.03 | 0 |
| gRPC | 10 | 10240 | change | 40.82 | 44.13 | 0 |
| gRPC | 10 | 10240 | remove | 21.48 | 32.84 | 0 |
| gRPC | 100 | 10240 | create | 178.87 | 438.53 | 0 |
| gRPC | 100 | 10240 | read | 130.72 | 222.28 | 0 |
| gRPC | 100 | 10240 | change | 108.12 | 199.03 | 0 |
| gRPC | 100 | 10240 | remove | 74.15 | 104.20 | 0 |
| gRPC | 500 | 10240 | create | 653.46 | 1276.45 | 0 |
| gRPC | 500 | 10240 | read | 560.41 | 932.60 | 0 |
| gRPC | 500 | 10240 | change | 430.27 | 810.25 | 0 |
| gRPC | 500 | 10240 | remove | 280.47 | 569.41 | 0 |
| gRPC | 1000 | 10240 | create | 1154.25 | 2651.97 | 0 |
| gRPC | 1000 | 10240 | read | 1510.20 | 2544.64 | 0 |
| gRPC | 1000 | 10240 | change | 1030.50 | 1709.49 | 0 |
| gRPC | 1000 | 10240 | remove | 738.11 | 1113.51 | 0 |
| gRPC | 10 | 102400 | create | 97.65 | 112.38 | 0 |
| gRPC | 10 | 102400 | read | 30.58 | 42.03 | 0 |
| gRPC | 10 | 102400 | change | 83.04 | 103.60 | 0 |
| gRPC | 10 | 102400 | remove | 19.97 | 43.82 | 0 |
| gRPC | 100 | 102400 | create | 521.48 | 705.83 | 0 |
| gRPC | 100 | 102400 | read | 292.43 | 484.09 | 0 |
| gRPC | 100 | 102400 | change | 330.53 | 514.57 | 0 |
| gRPC | 100 | 102400 | remove | 43.47 | 93.70 | 0 |
| gRPC | 500 | 102400 | create | 1390.03 | 3272.94 | 0 |
| gRPC | 500 | 102400 | read | 2145.67 | 3228.41 | 0 |
| gRPC | 500 | 102400 | change | 918.45 | 2632.66 | 0 |
| gRPC | 500 | 102400 | remove | 215.96 | 600.28 | 0 |
| gRPC | 1000 | 102400 | create | 4663.73 | 7810.08 | 75 |
| gRPC | 1000 | 102400 | read | 3433.23 | 5218.00 | 20 |
| gRPC | 1000 | 102400 | change | 2918.14 | 3807.63 | 18 |
| gRPC | 1000 | 102400 | remove | 2033.06 | 2641.81 | 0 |

## Débit global de chaque salve

| API | Clients | Préférences (octets) | Débit médian du cycle (op/s) |
| --- | --- | --- | --- |
| REST | 10 | 1024 | 549.40 |
| REST | 100 | 1024 | 1399.84 |
| REST | 500 | 1024 | 994.38 |
| REST | 1000 | 1024 | 1006.01 |
| REST | 10 | 10240 | 316.31 |
| REST | 100 | 10240 | 866.31 |
| REST | 500 | 10240 | 1329.47 |
| REST | 1000 | 10240 | 1321.42 |
| REST | 10 | 102400 | 614.57 |
| REST | 100 | 102400 | 827.59 |
| REST | 500 | 102400 | 597.48 |
| REST | 1000 | 102400 | 516.11 |
| SOAP | 10 | 1024 | 242.90 |
| SOAP | 100 | 1024 | 428.71 |
| SOAP | 500 | 1024 | 679.16 |
| SOAP | 1000 | 1024 | 789.14 |
| SOAP | 10 | 10240 | 311.97 |
| SOAP | 100 | 10240 | 709.97 |
| SOAP | 500 | 10240 | 629.29 |
| SOAP | 1000 | 10240 | 587.80 |
| SOAP | 10 | 102400 | 109.99 |
| SOAP | 100 | 102400 | 203.43 |
| SOAP | 500 | 102400 | 288.74 |
| SOAP | 1000 | 102400 | 193.50 |
| GraphQL | 10 | 1024 | 322.49 |
| GraphQL | 100 | 1024 | 695.04 |
| GraphQL | 500 | 1024 | 296.33 |
| GraphQL | 1000 | 1024 | 636.60 |
| GraphQL | 10 | 10240 | 197.58 |
| GraphQL | 100 | 10240 | 389.47 |
| GraphQL | 500 | 10240 | 319.98 |
| GraphQL | 1000 | 10240 | 688.20 |
| GraphQL | 10 | 102400 | 426.70 |
| GraphQL | 100 | 102400 | 588.80 |
| GraphQL | 500 | 102400 | 334.16 |
| GraphQL | 1000 | 102400 | 159.30 |
| gRPC | 10 | 1024 | 105.83 |
| gRPC | 100 | 1024 | 368.28 |
| gRPC | 500 | 1024 | 839.12 |
| gRPC | 1000 | 1024 | 889.44 |
| gRPC | 10 | 10240 | 356.19 |
| gRPC | 100 | 10240 | 587.19 |
| gRPC | 500 | 10240 | 808.68 |
| gRPC | 1000 | 10240 | 742.13 |
| gRPC | 10 | 102400 | 154.89 |
| gRPC | 100 | 102400 | 325.73 |
| gRPC | 500 | 102400 | 326.05 |
| gRPC | 1000 | 102400 | 259.66 |

## Interprétation

REST est le transport le plus direct à utiliser avec un client HTTP. GraphQL fournit un contrat typé et permet de choisir les champs renvoyés. La comparaison utilise les mêmes champs pour tous les transports. SOAP publie un WSDL et encode les messages en XML. gRPC utilise le contrat Protobuf et des appels typés. Les différences mesurées incluent le coût des serveurs et clients utilisés, du framing, de la sérialisation, du SQL commun et de la concurrence.

L’étude mesure des salves locales.

Les métriques Prometheus exportées incluent le tas des JVM et la mémoire résidente du processus Apollo. Comme ces deux mesures ne couvrent pas les mêmes zones mémoire, elles ne permettent pas de classer les quatre API par RAM totale. Les salves ont partagé la machine avec d’autres essais locaux.
