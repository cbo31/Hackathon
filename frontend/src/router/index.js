import { createRouter, createWebHistory } from 'vue-router'

import Signin from '/src/views/Signin.vue'
import Home from '/src/views/Home.vue'
import EventComponent from '/src/components/EventComponent.vue'
import FeedPublic from '/src/components/FeedPublic.vue'
import FeedProfile from '/src/components/FeedProfile.vue'
import Register from '../views/Register.vue'
import RegisterVerify from '../views/RegisterVerify.vue'
import RegisterNewUser from '../views/RegisterNewUser.vue'


const routes = [
  {
    path:'/',
    component: Signin,
  },
  {
    path:'/home/:userId',
    component: Home, 
    children: [
      {
        path: '',
        component: FeedPublic,
      },
      {
        path: 'profile',
        component: FeedProfile,
      },
    ]
  },
  {
    path: '/register',
    component: Register
  },
  {
    path: '/register_verify',
    component: RegisterVerify,
  },
  {
    path: '/register_new_user',
    component: RegisterNewUser,
  },

]

const router = createRouter({
   history: createWebHistory(),
   routes
})

export default router