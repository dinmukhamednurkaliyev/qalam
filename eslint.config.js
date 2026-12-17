import { withVueTs, vueTsConfigs } from '@vue/eslint-config-typescript';
import oxlint from 'eslint-plugin-oxlint';
import vue from 'eslint-plugin-vue';

export default withVueTs(
  {
    ignores: ['dist/**', 'coverage/**'],
  },

  vue.configs['flat/essential'],
  vueTsConfigs.recommended,

  ...(await oxlint.buildFromConfigFile('./.oxlintrc.json')),

  {
    files: ['**/*.vue'],
    rules: {
      '@typescript-eslint/no-unused-vars': 'error',
      'vue/define-props-declaration': ['error', 'type-based'],
      'vue/define-emits-declaration': ['error', 'type-based'],
    },
  },
);
