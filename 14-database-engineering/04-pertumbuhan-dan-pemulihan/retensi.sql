BEGIN;

CREATE TEMP TABLE lab_events (event_id integer NOT NULL, event_day date NOT NULL) PARTITION BY RANGE (event_day);
CREATE TEMP TABLE lab_events_202611 PARTITION OF lab_events
  FOR VALUES FROM ('2026-11-01') TO ('2026-12-01');
CREATE TEMP TABLE lab_events_202612 PARTITION OF lab_events
  FOR VALUES FROM ('2026-12-01') TO ('2027-01-01');
INSERT INTO lab_events VALUES
  (1, DATE '2026-11-10'), (2, DATE '2026-11-12'), (3, DATE '2026-12-04');

CREATE TEMP TABLE lab_archive (event_id integer PRIMARY KEY, event_day date NOT NULL);
INSERT INTO lab_archive
SELECT event_id, event_day
FROM lab_events
WHERE event_day < DATE '2026-12-01';

SELECT COUNT(*) AS archive_candidates FROM lab_archive;
SELECT pg_relation_size('lab_events_202611') AS table_bytes,
       pg_indexes_size('lab_archive') AS index_bytes;

EXPLAIN (COSTS OFF)
SELECT event_id FROM lab_events
WHERE event_day >= DATE '2026-12-01';

SELECT COUNT(*) AS active_events FROM lab_events
WHERE event_day >= DATE '2026-12-01';

ROLLBACK;
