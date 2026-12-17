import { withVueTs, vueTsConfigs } from '@vue/eslint-config-typescript';
import oxlint from 'eslint-plugin-oxlint';
import vue from 'eslint-plugin-vue';

export default withVueTs(
  // ==========================================================================
  // Ignored files
  // ==========================================================================
  {
    ignores: ['dist/**', 'coverage/**'],
  },

  // ==========================================================================
  // Base lint configuration
  // ==========================================================================
  vue.configs['flat/essential'],
  vueTsConfigs.recommended,

  // ==========================================================================
  // Oxlint integration
  // ==========================================================================
  ...(await oxlint.buildFromConfigFile('./.oxlintrc.json')),

  // ==========================================================================
  // Vue-specific rules
  // ==========================================================================
  {
    files: ['**/*.vue'],
    rules: {
      // Keep unused-variable checks for bindings referenced in Vue templates.
      '@typescript-eslint/no-unused-vars': 'error',
      'vue/define-props-declaration': ['error', 'type-based'],
      'vue/define-emits-declaration': ['error', 'type-based'],
    },
  },
);
