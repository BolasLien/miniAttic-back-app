// Configuration for your app
// https://v2.quasar.dev/quasar-cli-vite/quasar-config-file

import { defineConfig } from '#q-app'
import { fileURLToPath } from 'node:url'

const src = dir => fileURLToPath(new URL(`./src/${dir}`, import.meta.url))

export default defineConfig((ctx) => {
  // MINIATTIC_API 可以覆寫（例如用正式打包版本接本機後端測試）
  const API = process.env.MINIATTIC_API || (ctx.dev
    ? 'http://localhost:8787'
    : 'https://miniattic-api.bolaslien.com')

  return {
    // app boot file (/src/boot)
    // https://v2.quasar.dev/quasar-cli-vite/boot-files
    boot: [
      'store',
      'axios'
    ],

    // https://v2.quasar.dev/quasar-cli-vite/quasar-config-file#css
    css: [
      'app.scss'
    ],

    // https://github.com/quasarframework/quasar/tree/dev/extras
    extras: [
      'fontawesome-v7', // 沿用 fas fa-* 圖示名稱
      'roboto-font',
      'material-icons'
    ],

    // https://v2.quasar.dev/quasar-cli-vite/quasar-config-file#build
    build: {
      vueRouterMode: 'hash', // available values: 'hash', 'history'

      // 頁面都是 Options API（data／computed／methods），@quasar/app-vite 預設關閉
      vueOptionsAPI: true,

      // 相對路徑：同一份打包放在 GitHub Pages 子路徑（/miniAttic-back-app/）或 e2e 的根目錄都能用
      publicPath: './',

      // 程式裡沿用 process.env.API
      define: {
        'process.env.API': JSON.stringify(API)
      },

      // 沿用 Quasar 1 的匯入路徑（components/、pages/、layouts/、~assets/）
      alias: {
        components: src('components'),
        layouts: src('layouts'),
        pages: src('pages'),
        assets: src('assets'),
        boot: src('boot')
      }
    },

    // https://v2.quasar.dev/quasar-cli-vite/quasar-config-file#devserver
    devServer: {
      port: 8080,
      open: true // opens browser window automatically
    },

    // https://v2.quasar.dev/quasar-cli-vite/quasar-config-file#framework
    framework: {
      iconSet: 'material-icons', // Quasar icon set
      lang: 'en-US', // Quasar language pack
      config: {},

      // Quasar plugins
      plugins: [
        'LocalStorage',
        'Dialog'
      ]
    },

    // https://v2.quasar.dev/options/animations
    animations: []
  }
})
