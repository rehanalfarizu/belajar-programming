export function postgresRepository(pool) {
  return {
    async list() {
      const { rows } = await pool.query('SELECT sku, label, units FROM stock ORDER BY sku LIMIT 100');
      return rows;
    },
    async create({ sku, label, units }) {
      const { rowCount } = await pool.query(
        'INSERT INTO stock (sku, label, units) VALUES ($1, $2, $3) ON CONFLICT DO NOTHING',
        [sku, label, units],
      );
      return rowCount === 1;
    },
    async move({ actor, id, sku, delta }) {
      const pg = await pool.connect();
      let releaseError;
      try {
        await pg.query('BEGIN');
        const insertion = await pg.query(
          `INSERT INTO movement (actor, req_id, sku, delta)
           SELECT $1, $2, sku, $4 FROM stock WHERE sku = $3
           ON CONFLICT (actor, req_id) DO NOTHING`,
          [actor, id, sku, delta],
        );
        if (!insertion.rowCount) {
          const { rows: [existing] } = await pg.query(
            'SELECT sku, delta, units_after AS units FROM movement WHERE actor = $1 AND req_id = $2',
            [actor, id],
          );
          await pg.query('ROLLBACK');
          if (!existing) return { kind: 'not-found' };
          if (existing.sku !== sku || existing.delta !== delta) return { kind: 'conflict' };
          return { kind: 'replayed', units: existing.units };
        }
        const { rows: [updated] } = await pg.query(
          `UPDATE stock SET units = (units::bigint + $2)::integer
           WHERE sku = $1 AND units::bigint + $2 BETWEEN 0 AND 2147483647
           RETURNING units`,
          [sku, delta],
        );
        if (!updated) {
          await pg.query('ROLLBACK');
          return { kind: 'out-of-range' };
        }
        await pg.query(
          'UPDATE movement SET units_after = $3 WHERE actor = $1 AND req_id = $2',
          [actor, id, updated.units],
        );
        await pg.query('COMMIT');
        return { kind: 'recorded', units: updated.units };
      } catch (error) {
        try {
          await pg.query('ROLLBACK');
        } catch {
          releaseError = error;
        }
        throw error;
      } finally {
        pg.release(releaseError);
      }
    },
  };
}
