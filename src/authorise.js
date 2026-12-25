import { logFailure } from './log.js';

/** Authorises a card charge. `db` and `network` are passed in for testing. */
export async function authorise(charge, { db, network }) {
  const connection = await db.connect();
  try {
    const result = await network.authorise(charge);
    await connection.query('INSERT INTO charges (id, status) VALUES ($1, $2)', [
      charge.id,
      result.status,
    ]);
    return result;
  } catch (error) {
    logFailure('AuthorizationHandler: upstream_unavailable processing charge', {
      chargeId: charge.id,
    });
    throw error;
  } finally {
    connection.release();
  }
}
