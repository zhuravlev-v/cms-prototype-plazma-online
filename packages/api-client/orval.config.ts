import { defineConfig } from 'orval';

export default defineConfig({
  cms: {
    input: `${process.env.API_BASE_URL}/docs-json`,
    output: {
      target: './src/generated.ts',
      client: 'fetch',
      mode: 'single',
      clean: true,
      override: {
        mutator: {
          path: './src/fetcher.ts',
          name: 'customFetch',
        },
      },
    },
  },
});
