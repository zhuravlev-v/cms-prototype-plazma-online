export function validateEnvironment(environment: Record<string, unknown>): Record<string, unknown> {
  const port = environment.PORT === undefined ? 3001 : Number(environment.PORT);
  const sessionTtlMs = environment.SESSION_TTL_MS === undefined ? 7 * 24 * 60 * 60 * 1000 : Number(environment.SESSION_TTL_MS);

  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('PORT must be an integer between 1 and 65535');
  }
  if (!Number.isInteger(sessionTtlMs) || sessionTtlMs < 60_000) {
    throw new Error('SESSION_TTL_MS must be an integer of at least 60000');
  }

  return {
    ...environment,
    PORT: port,
    SESSION_TTL_MS: sessionTtlMs,
    NODE_ENV: environment.NODE_ENV ?? 'development',
    WEB_ORIGIN: environment.WEB_ORIGIN ?? 'http://localhost:3000',
  };
}
