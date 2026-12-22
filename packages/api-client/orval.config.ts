import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'orval';

const rootEnvPath = resolve(import.meta.dirname, '../../.env');
if (existsSync(rootEnvPath)) {
  process.loadEnvFile(rootEnvPath);
}

export default defineConfig({
  cms: {
    input: process.env.OPENAPI_INPUT ?? `${process.env.API_BASE_URL}/docs-json`,
    output: {
      target: './src/generated.ts',
      client: 'fetch',
      mode: 'single',
      clean: false,
      override: {
        mutator: {
          path: './src/fetcher.ts',
          name: 'customFetch',
        },
      },
    },
  },
});
