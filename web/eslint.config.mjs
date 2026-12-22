// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs';

export default withNuxt({
  ignores: ['**/.agents/**'],
  rules: {
    '@stylistic/indent': 'off',
    '@stylistic/comma-dangle': 'off',
    '@stylistic/arrow-parens': 'off',
    '@stylistic/member-delimiter-style': 'off',
    '@stylistic/operator-linebreak': 'off',
    '@stylistic/quotes': 'off',
    '@stylistic/semi': 'off',
    'nuxt/nuxt-config-keys-order': 'off',
    'vue/comma-dangle': 'off',
    'vue/html-indent': 'off',
    'vue/html-closing-bracket-newline': 'off',
    'vue/max-attributes-per-line': 'off',
    'vue/operator-linebreak': 'off',
    'vue/script-indent': 'off',
    'vue/singleline-html-element-content-newline': 'off',
  },
});
