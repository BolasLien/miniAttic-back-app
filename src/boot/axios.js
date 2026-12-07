import { defineBoot } from '#q-app'
import axios from 'axios'
import VueAxios from 'vue-axios'

axios.defaults.withCredentials = true

export default defineBoot(({ app }) => {
  app.use(VueAxios, axios)
  app.config.globalProperties.$axios = axios
})
