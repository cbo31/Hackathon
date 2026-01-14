import { createRouter, createWebHistory } from 'vue-router'

import Signin from '/src/views/Signin.vue'
import Home from '/src/views/Home.vue'
import EventComponent from '/src/components/EventComponent.vue'
import FeedPublic from '/src/components/FeedPublic.vue'
import FeedProfile from '/src/components/FeedProfile.vue'


const routes = [
  {
    path:'/',
    component: Signin,
  },
  {
   path:'/home/:userId',
   component: Home, 
   children: [
    {path:'/profile', component: FeedProfile},
   ]
  },
  {
    path:'/feed_public',
    component: FeedPublic,
  },
  {
    path:'/feed_profile',
    component: FeedProfile,
  },

]

const router = createRouter({
   history: createWebHistory(),
   routes
})

export default router