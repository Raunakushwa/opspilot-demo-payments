/** PostgreSQL connection settings, per pod. */
export const poolConfig = {
  host: process.env.DB_HOST ?? 'payments-db',
  port: 5432,
  max: 40,
  connectionTimeoutMillis: 2000,
};
