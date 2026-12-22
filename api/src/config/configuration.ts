export function validateEnvironment(
  environment: Record<string, unknown>
): Record<string, unknown> {
  const port = Number(environment.API_PORT);
  const sessionTtlMs = Number(environment.API_SESSION_TTL_MS);
  const databaseUrl = environment.DATABASE_URL;

  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('API_PORT must be an integer between 1 and 65535');
  }
  if (!Number.isInteger(sessionTtlMs) || sessionTtlMs < 60_000) {
    throw new Error('API_SESSION_TTL_MS must be an integer of at least 60000');
  }
  if (
    typeof databaseUrl !== 'string' ||
    !/^postgres(ql)?:\/\//.test(databaseUrl)
  ) {
    throw new Error('DATABASE_URL must be a PostgreSQL connection URL');
  }

  return {
    ...environment,
    PORT: port,
    SESSION_TTL_MS: sessionTtlMs,
    NODE_ENV: environment.NODE_ENV,
    WEB_ORIGIN: environment.WEB_ORIGIN
  };
}
