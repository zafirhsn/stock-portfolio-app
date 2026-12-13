import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router';
import App from './App.vue'
import vuetify from './plugins/vuetify';
import {store} from './store/store'
import {routes} from './routes';

const router = createRouter({
  history: createWebHistory(),
  routes
})

createApp(App)
  .use(vuetify)
  .use(router)
  .use(store)
  .mount('#app')
