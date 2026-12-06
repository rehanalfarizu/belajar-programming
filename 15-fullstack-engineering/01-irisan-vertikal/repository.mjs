export function createBookingRepository(pool) {
  return {
    async list(owner) {
      const result = await pool.query(
        'SELECT id, title, slot FROM akademi15.reservations WHERE owner = $1 ORDER BY id',
        [owner],
      );
      return result.rows;
    },

    async add(owner, { title, slot }) {
      const result = await pool.query(
        'INSERT INTO akademi15.reservations(owner, title, slot) VALUES ($1, $2, $3) RETURNING id, title, slot',
        [owner, title, slot],
      );
      return result.rows[0];
    },

    async remove(owner, id) {
      const result = await pool.query('DELETE FROM akademi15.reservations WHERE id = $1 AND owner = $2', [id, owner]);
      return result.rowCount === 1;
    },
  };
}
