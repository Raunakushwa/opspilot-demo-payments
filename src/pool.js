/** PostgreSQL connection settings, per pod. */
export const poolConfig = {
  host: process.env.DB_HOST ?? 'payments-pgbouncer',
  port: 6432,
  max: 8,
  connectionTimeoutMillis: 2000,
};
