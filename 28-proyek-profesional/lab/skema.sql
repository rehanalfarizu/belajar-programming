CREATE TABLE stock (
  sku text PRIMARY KEY CHECK (sku ~ '^[A-Z0-9-]{1,20}$'),
  label text NOT NULL CHECK (char_length(label) BETWEEN 1 AND 80),
  units integer NOT NULL CHECK (units >= 0)
);

CREATE TABLE movement (
  actor text NOT NULL,
  req_id uuid NOT NULL,
  sku text NOT NULL REFERENCES stock(sku),
  delta integer NOT NULL CHECK (delta <> 0 AND delta BETWEEN -1000000 AND 1000000),
  units_after integer CHECK (units_after >= 0),
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (actor, req_id)
);
