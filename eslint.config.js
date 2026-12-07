import js from '@eslint/js'
import globals from 'globals'
import pluginVue from 'eslint-plugin-vue'
import pluginQuasar from '@quasar/app-vite/eslint'

export default [
  ...pluginQuasar.configs.recommended(),
  js.configs.recommended,
  ...pluginVue.configs['flat/essential'],

  {
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.browser,
        ...globals.node,
        process: 'readonly' // process.env.API
      }
    },

    rules: {
      // 沿用 Quasar 1 時期的元件命名（Login、Heading…）
      'vue/multi-word-component-names': 'off',
      // 首頁內容頁沿用「子元件直接改父層傳進來的物件欄位」的寫法
      'vue/no-mutating-props': ['error', { shallowOnly: true }]
    }
  }
]
