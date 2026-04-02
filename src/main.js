import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import './assets/main.css'

const app = createApp(App)

// Create Pinia instance and install it as a Vue plugin.
// This makes Pinia stores available to every component in the app
// via the useXxxStore() composable functions.
const pinia = createPinia()
app.use(pinia)

app.mount('#app')
