/** One JSON object per line, so log tools can filter by field. */
export function logFailure(message, fields = {}) {
  console.error(JSON.stringify({ level: 'ERROR', message, ...fields }));
}
