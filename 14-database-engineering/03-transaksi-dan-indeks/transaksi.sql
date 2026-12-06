BEGIN;

UPDATE akademi14.rooms
SET capacity = capacity - 2
WHERE name = 'Baca A' AND capacity >= 2
RETURNING name, capacity;

UPDATE akademi14.rooms
SET capacity = capacity + 2
WHERE name = 'Baca B'
RETURNING name, capacity;

ROLLBACK;

SELECT name, capacity
FROM akademi14.rooms
ORDER BY id;

BEGIN;
CREATE TEMP TABLE synthetic_events (
  id integer NOT NULL,
  category integer NOT NULL,
  event_at date NOT NULL
);
INSERT INTO synthetic_events
SELECT id, id % 2000, DATE '2026-12-01' + id % 28
FROM generate_series(1, 6000) AS id;
ANALYZE synthetic_events;

EXPLAIN (ANALYZE, BUFFERS, TIMING OFF)
SELECT id FROM synthetic_events WHERE category = 100 AND event_at = DATE '2026-12-17';

CREATE INDEX synthetic_events_category_day_idx ON synthetic_events (category, event_at);
ANALYZE synthetic_events;

EXPLAIN (ANALYZE, BUFFERS, TIMING OFF)
SELECT id FROM synthetic_events WHERE category = 100 AND event_at = DATE '2026-12-17';

ROLLBACK;
