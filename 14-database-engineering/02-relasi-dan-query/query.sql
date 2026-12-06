SELECT
  r.name,
  COUNT(b.id) AS bookings,
  COALESCE(SUM(b.seats), 0) AS booked_seats
FROM akademi14.rooms AS r
LEFT JOIN akademi14.bookings AS b ON b.room_id = r.id
GROUP BY r.id, r.name
ORDER BY booked_seats DESC, r.name;

SELECT r.name
FROM akademi14.rooms AS r
WHERE NOT EXISTS (SELECT 1 FROM akademi14.bookings AS b WHERE b.room_id = r.id)
ORDER BY r.name;

WITH by_date AS (
  SELECT day, SUM(seats) AS seats
  FROM akademi14.bookings
  GROUP BY day
)
SELECT day, seats, SUM(seats) OVER (ORDER BY day) AS cumulative_seats
FROM by_date
ORDER BY day;
