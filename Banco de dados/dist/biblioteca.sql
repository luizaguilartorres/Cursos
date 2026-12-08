PRAGMA foreign_keys = ON;

BEGIN;

CREATE TABLE autores (
  id INTEGER PRIMARY KEY,
  nome TEXT NOT NULL CHECK (length(trim(nome)) > 0)
);

CREATE TABLE livros (
  id INTEGER PRIMARY KEY,
  titulo TEXT NOT NULL CHECK (length(trim(titulo)) BETWEEN 1 AND 120),
  ano INTEGER NOT NULL CHECK (typeof(ano) = 'integer' AND ano BETWEEN 1 AND 9999),
  autor_id INTEGER NOT NULL REFERENCES autores(id)
);

INSERT INTO autores (id, nome) VALUES
  (1, 'Lia Costa'),
  (2, 'Rui Nunes'),
  (3, 'Mara Reis');

INSERT INTO livros (id, titulo, ano, autor_id) VALUES
  (1, 'A Cidade das Pontes', 1998, 1),
  (2, 'Mapa das Estrelas', 2018, 2),
  (3, 'O Jardim de Vidro', 2018, 1),
  (4, 'Cartas do Farol', 2022, 2);

PRAGMA user_version = 1;

COMMIT;
