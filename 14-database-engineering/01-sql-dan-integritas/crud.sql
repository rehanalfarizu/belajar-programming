BEGIN;

INSERT INTO akademi14.rooms (name, capacity)
  VALUES ('Rapat D', 8)
  RETURNING id, name, capacity;

UPDATE akademi14.rooms
  SET capacity = capacity + 2
  WHERE name = 'Rapat D'
  RETURNING name, capacity;

SELECT name, capacity
  FROM akademi14.rooms
  WHERE capacity >= 6
  ORDER BY capacity DESC, name;

DELETE FROM akademi14.rooms
  WHERE name = 'Rapat D'
  RETURNING name;

ROLLBACK;
