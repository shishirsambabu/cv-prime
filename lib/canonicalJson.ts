/**
 * JSON with object keys sorted and `undefined` object values dropped, so two
 * values that store the same content encode to the same string. Postgres jsonb
 * reorders keys, which makes plain JSON.stringify comparisons unreliable.
 *
 * Browser-safe: used by lib/cvVersion.ts (server) and lib/saveCv.ts (client).
 */
export function canonicalJson(value: unknown): string {
  if (value === null || typeof value !== 'object') {
    // undefined (and functions/symbols) inside arrays become null, as in JSON.
    const encoded = JSON.stringify(value);
    return encoded === undefined ? 'null' : encoded;
  }

  if (Array.isArray(value)) {
    return `[${value.map((item) => canonicalJson(item)).join(',')}]`;
  }

  const record = value as Record<string, unknown>;
  const entries = Object.keys(record)
    .filter((key) => record[key] !== undefined)
    .sort()
    .map((key) => `${JSON.stringify(key)}:${canonicalJson(record[key])}`);
  return `{${entries.join(',')}}`;
}
