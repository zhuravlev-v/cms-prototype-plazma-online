import { existsSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';

const rootEnvPath = resolve(import.meta.dirname, '../.env');
if (existsSync(rootEnvPath)) {
  process.loadEnvFile(rootEnvPath);
}

const featuresDir = resolve(import.meta.dirname, 'app/features');
const featureComponents = readdirSync(featuresDir, { withFileTypes: true })
  .filter(entry => entry.isDirectory())
  .map(({ name }) => ({
    path: `~/features/${name}/components`,
    prefix: name.charAt(0).toUpperCase() + name.slice(1),
    pathPrefix: false,
  }));

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxt/eslint', '@nuxt/ui'],

  components: [
    '~/components',
    ...featureComponents,
  ],

  ssr: false,

  devtools: {
    enabled: true,
  },

  css: ['~/assets/css/main.css'],

  ui: {
    eslint: {
      rules: {
        'no-unknown-classes': 'error',
        'no-conflicting-classes': 'error',
        'no-palette-colors': 'error',
      },
    },
  },

  devServer: {
    port: Number(process.env.WEB_PORT ?? 3000),
  },

  compatibilityDate: '2026-06-30',

  vite: {
    envDir: '..',
    server: {
      cors: true,
    },
  },

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs',
      },
    },
  },
});
