// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs';

export default withNuxt({
  ignores: ['**/.agents/**'],
  rules: {
    '@stylistic/comma-dangle': 'off',
    '@stylistic/operator-linebreak': 'off',
    '@stylistic/quotes': 'off',
    '@stylistic/semi': 'off',
    'vue/comma-dangle': 'off',
    'vue/html-indent': 'off',
    'vue/operator-linebreak': 'off',
  },
});
