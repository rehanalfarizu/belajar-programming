BEGIN;

CREATE TEMP TABLE lab_growth (
  id integer PRIMARY KEY,
  occurred_on date NOT NULL,
  room_id smallint NOT NULL,
  note text NOT NULL
);

CREATE TEMP TABLE lab_growth_samples (
  stage text PRIMARY KEY,
  rows_seen bigint,
  heap_bytes bigint,
  index_bytes bigint,
  total_bytes bigint
);

INSERT INTO lab_growth
SELECT id, DATE '2026-01-01' + id / 100, (id % 20)::smallint, repeat('catatan ', 8)
FROM generate_series(1, 1000) AS series(id);

INSERT INTO lab_growth_samples
SELECT '01_awal', count(*), pg_relation_size('lab_growth'),
       pg_indexes_size('lab_growth'), pg_total_relation_size('lab_growth')
FROM lab_growth;

INSERT INTO lab_growth
SELECT id, DATE '2026-01-01' + id / 100, (id % 20)::smallint, repeat('catatan ', 8)
FROM generate_series(1001, 10000) AS series(id);

INSERT INTO lab_growth_samples
SELECT '02_tumbuh', count(*), pg_relation_size('lab_growth'),
       pg_indexes_size('lab_growth'), pg_total_relation_size('lab_growth')
FROM lab_growth;

INSERT INTO lab_growth
SELECT id, DATE '2026-01-01' + id / 100, (id % 20)::smallint, repeat('catatan ', 8)
FROM generate_series(10001, 50000) AS series(id);

ANALYZE lab_growth;

INSERT INTO lab_growth_samples
SELECT '03_sebelum_indeks', count(*), pg_relation_size('lab_growth'),
       pg_indexes_size('lab_growth'), pg_total_relation_size('lab_growth')
FROM lab_growth;

EXPLAIN (ANALYZE, BUFFERS, TIMING OFF)
SELECT id, occurred_on FROM lab_growth
WHERE room_id = 3 AND occurred_on = DATE '2026-07-01';

CREATE INDEX ON lab_growth (room_id, occurred_on);

EXPLAIN (ANALYZE, BUFFERS, TIMING OFF)
SELECT id, occurred_on FROM lab_growth
WHERE room_id = 3 AND occurred_on = DATE '2026-07-01';

INSERT INTO lab_growth_samples
SELECT '04_sesudah_indeks', count(*), pg_relation_size('lab_growth'),
       pg_indexes_size('lab_growth'), pg_total_relation_size('lab_growth')
FROM lab_growth;

UPDATE lab_growth
SET note = note || 'koreksi'
WHERE id <= 20000;

INSERT INTO lab_growth_samples
SELECT '05_sesudah_koreksi', count(*), pg_relation_size('lab_growth'),
       pg_indexes_size('lab_growth'), pg_total_relation_size('lab_growth')
FROM lab_growth;

SELECT stage, rows_seen, heap_bytes, index_bytes, total_bytes
FROM lab_growth_samples
ORDER BY stage;

SELECT count(*) AS lookup_matches FROM lab_growth
WHERE room_id = 3 AND occurred_on = DATE '2026-07-01';

SELECT count(*) AS archive_candidates FROM lab_growth
WHERE occurred_on < DATE '2026-01-10';

ROLLBACK;
