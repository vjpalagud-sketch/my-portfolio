/**
 * main.js
 */

// Components
import App from './App.vue'

// Composables
import { createApp } from 'vue'

// Plugins
import { registerPlugins } from '@/plugins'

// DELETE or COMMENT THIS LINE:
// import router from './router' 

const app = createApp(App)

registerPlugins(app)

// DELETE or COMMENT THIS LINE:
// app.use(router)

app.mount('#app')