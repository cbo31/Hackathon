import { createRouter, createWebHistory } from 'vue-router'

import Signin from '/src/views/Signin.vue'
import Home from '/src/views/Home.vue'


const routes = [
  {
    path:'/',
    component: Signin,
  },
  {
   path:'/home',
   component: Home
  },

]

const router = createRouter({
   history: createWebHistory('/'),
   routes
})

export default router