import { createRouter, createWebHistory } from 'vue-router'

import Signin from '/src/views/Signin.vue'
import Home from '/src/views/Home.vue'
import EventComponent from '/src/components/EventComponent.vue'

const routes = [
  {
    path:'/',
    component: Signin,
  },
  {
   path:'/home',
   component: Home
  },
  {
    path:'/event_temp',
    component: EventComponent,
  }
]

const router = createRouter({
   history: createWebHistory('/'),
   routes
})

export default router