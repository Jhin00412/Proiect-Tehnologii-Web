SET NAMES utf8mb4;
CREATE DATABASE IF NOT EXISTS imobiliare CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE imobiliare;

DROP TABLE IF EXISTS proprietati;
DROP TABLE IF EXISTS categorii;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nume VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  parola_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE categorii (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  cod ENUM('vanzare', 'inchiriere', 'licitatie') NOT NULL UNIQUE,
  nume VARCHAR(50) NOT NULL UNIQUE
) ENGINE=InnoDB;

CREATE TABLE proprietati (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  categorie_id INT UNSIGNED NULL,
  titlu VARCHAR(100) NOT NULL,
  descriere TEXT NOT NULL,
  pret DECIMAL(12,2) NOT NULL,
  suprafata DECIMAL(10,2) NOT NULL,
  camere SMALLINT UNSIGNED NOT NULL,
  locatie VARCHAR(150) NOT NULL,
  poze JSON NOT NULL,
  tip_proprietate ENUM('apartament', 'casa', 'garsoniera') NOT NULL DEFAULT 'apartament',
  status ENUM('activ', 'vandut', 'retras') NOT NULL DEFAULT 'activ',
  vandut BOOLEAN NOT NULL DEFAULT FALSE,
  utilizator VARCHAR(100) NOT NULL DEFAULT 'Utilizator Demo',
  data_publicarii DATE NOT NULL DEFAULT (CURRENT_DATE),
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_proprietati_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_proprietati_categorie FOREIGN KEY (categorie_id) REFERENCES categorii(id) ON DELETE SET NULL,
  INDEX idx_proprietati_user (user_id)
) ENGINE=InnoDB;

INSERT INTO users (id, nume, email, parola_hash) VALUES
  (1, 'Ana Demo', 'ana@imobiliare.local', '$2b$10$HFA5AEE1YiIQ3gqqta6b9.yxY9arLAxWj9EVfMuje3PeDMuipcoEC'),
  (2, 'Bogdan Demo', 'bogdan@imobiliare.local', '$2b$10$HFA5AEE1YiIQ3gqqta6b9.yxY9arLAxWj9EVfMuje3PeDMuipcoEC');
INSERT INTO categorii (id, cod, nume) VALUES
  (1, 'vanzare', 'Vanzare'), (2, 'inchiriere', 'Inchiriere'), (3, 'licitatie', 'Licitatie');

INSERT INTO proprietati
(id, user_id, categorie_id, titlu, descriere, pret, suprafata, camere, locatie, poze, tip_proprietate, status, vandut, utilizator, data_publicarii)
VALUES
(1,1,1,'Apartament 2 camere','Apartament modern, luminos, situat aproape de metrou si de zona centrala.',89500,52,2,'Eroilor, Bucuresti',JSON_ARRAY('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80','https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80','https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=80'),'apartament','activ',FALSE,'Ana Demo','2026-10-01'),
(2,1,2,'Casa cu gradina','Casa spatioasa cu gradina proprie, potrivita pentru o familie.',1100,120,4,'Berceni, Bucuresti',JSON_ARRAY('https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1000&q=80','https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1000&q=80','https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80'),'casa','activ',FALSE,'Ana Demo','2026-10-02'),
(3,1,1,'Garsoniera Iancului','Garsoniera renovata complet, cu acces rapid la mijloacele de transport.',62000,34,1,'Iancului, Bucuresti',JSON_ARRAY('https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1000&q=80','https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1000&q=80','https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1000&q=80'),'garsoniera','vandut',TRUE,'Ana Demo','2026-09-15'),
(4,2,3,'Apartament 3 camere','Apartament spatios in zona Tineretului, disponibil initial pentru licitatie.',125000,75,3,'Tineretului, Bucuresti',JSON_ARRAY('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80','https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80'),'apartament','retras',FALSE,'Bogdan Demo','2026-09-20'),
(5,2,1,'Vila moderna Pipera','Vila individuala cu finisaje premium, curte amenajata si garaj dublu.',320000,210,5,'Pipera, Bucuresti',JSON_ARRAY('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80','https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80'),'casa','activ',FALSE,'Bogdan Demo','2026-10-05'),
(6,2,2,'Studio Aviatiei','Studio cochet complet mobilat si utilat, pozitionat excelent langa parcul Herastrau.',550,40,1,'Aviatiei, Bucuresti',JSON_ARRAY('https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1000&q=80','https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1000&q=80'),'apartament','activ',FALSE,'Bogdan Demo','2026-10-08');
