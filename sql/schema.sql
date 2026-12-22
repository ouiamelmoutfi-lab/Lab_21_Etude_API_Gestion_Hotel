CREATE TABLE IF NOT EXISTS client (
    id BIGINT PRIMARY KEY,
    nom VARCHAR(100) NOT NULL,
    prenom VARCHAR(100) NOT NULL,
    email VARCHAR(160) NOT NULL,
    telephone VARCHAR(40) NOT NULL
);
CREATE TABLE IF NOT EXISTS chambre (
    id BIGINT PRIMARY KEY,
    type VARCHAR(40) NOT NULL,
    prix DECIMAL(9,2) NOT NULL,
    disponible BOOLEAN NOT NULL
);
CREATE TABLE IF NOT EXISTS reservation (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    client_id BIGINT NOT NULL REFERENCES client(id),
    chambre_id BIGINT NOT NULL REFERENCES chambre(id),
    date_debut DATE NOT NULL,
    date_fin DATE NOT NULL,
    preferences MEDIUMTEXT NOT NULL,
    CONSTRAINT dates_valides CHECK (date_fin > date_debut)
);
INSERT IGNORE INTO client VALUES (1, 'Client', 'Demo', 'demo@example.test', '000-000-0000');
INSERT IGNORE INTO chambre VALUES (1, 'double', 790.00, TRUE);
