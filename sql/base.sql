-- Base fictícia, independente do banco do CotaLead. Horários ISO em UTC.
PRAGMA foreign_keys=ON;
CREATE TABLE lead (
  id INTEGER PRIMARY KEY,
  apelido TEXT NOT NULL,
  criado_em TEXT NOT NULL
);
CREATE TABLE historico (
  lead_id INTEGER NOT NULL REFERENCES lead(id),
  etapa INTEGER NOT NULL CHECK(etapa BETWEEN 1 AND 3),
  ocorrido_em TEXT NOT NULL,
  PRIMARY KEY (lead_id, etapa, ocorrido_em)
);
CREATE TABLE contato (
  lead_id INTEGER NOT NULL REFERENCES lead(id),
  ocorrido_em TEXT NOT NULL,
  PRIMARY KEY (lead_id, ocorrido_em)
);
CREATE TABLE retorno (
  id INTEGER PRIMARY KEY,
  lead_id INTEGER NOT NULL REFERENCES lead(id),
  vence_em TEXT NOT NULL,
  concluido_em TEXT
);
INSERT INTO lead VALUES
 (1,'Lead A','2026-12-01 12:00:00'),(2,'Lead B','2026-12-01 13:00:00'),
 (3,'Lead C','2026-12-01 14:00:00'),(4,'Lead D','2026-12-01 15:00:00'),
 (5,'Lead E','2026-12-02 12:00:00'),(6,'Lead F','2026-12-19 12:00:00');
INSERT INTO historico VALUES
 (1,1,'2026-12-01 12:20:00'),(1,1,'2026-12-01 13:00:00'),
 (1,2,'2026-12-02 12:00:00'),(1,3,'2026-12-04 12:00:00'),
 (2,1,'2026-12-01 14:00:00'),(2,2,'2026-12-02 14:00:00'),
 (2,3,'2026-12-19 12:00:00'),
 (3,1,'2026-12-01 14:10:00'),(5,2,'2026-12-03 12:00:00');
INSERT INTO contato VALUES
 (1,'2026-12-01 12:20:00'),(1,'2026-12-02 12:00:00'),
 (2,'2026-12-01 14:00:00'),(3,'2026-12-01 14:10:00'),
 (4,'2026-12-18 12:00:00'),(5,'2026-12-02 11:59:00');
INSERT INTO retorno VALUES
 (1,1,'2026-12-16 12:00:00',NULL),
 (2,2,'2026-12-17 12:00:00',NULL),
 (3,3,'2026-12-16 12:00:00','2026-12-17 11:59:00'),
 (4,4,'2026-12-16 12:00:00','2026-12-17 13:00:00'),
 (5,5,'2026-12-16 11:00:00','2026-12-17 12:00:00');
