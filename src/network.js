/** Card network client settings. */
export const networkConfig = {
  sdkVersion: '4.2.0',
  baseUrl: process.env.CARD_NETWORK_URL ?? 'https://card-network.example',
  timeoutMillis: 5000,
};
