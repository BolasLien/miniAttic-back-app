import { createStore } from 'vuex'
import * as getters from './getters'
import * as mutations from './mutations'
import state from './state'
import createPersistedState from 'vuex-persistedstate'

// import example from './module-example'

// @quasar/app-vite 只接 Pinia，Vuex 改由 boot/store.js 安裝（app.use）
const Store = createStore({
  modules: {
    // example
  },
  state,
  getters,
  mutations,
  // enable strict mode (adds overhead!)
  // for dev mode only
  strict: import.meta.env.DEV,
  plugins: [createPersistedState()]
})

export default Store
