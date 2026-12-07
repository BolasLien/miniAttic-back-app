import { defineBoot } from '#q-app'
import store from '../store/index'

export default defineBoot(({ app }) => {
  app.use(store)
})
