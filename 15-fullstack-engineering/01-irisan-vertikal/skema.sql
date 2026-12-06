CREATE SCHEMA akademi15;

CREATE TABLE akademi15.reservations (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  owner text NOT NULL CHECK (length(owner) > 0),
  title text NOT NULL CHECK (length(title) BETWEEN 1 AND 80),
  slot text NOT NULL CHECK (slot IN ('pagi', 'siang')),
  UNIQUE (owner, slot)
);
