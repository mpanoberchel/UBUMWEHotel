import { createRouter, createWebHistory } from "vue-router"

import AboutComponent from "../components/AboutComponent.vue"
import RegistrationComponent from "../components/RegistrationComponent.vue"
import ContactComponent from "../components/ContactComponent.vue"
import HomeComponent from "../components/HomeComponent.vue"

const routes = [
  {
    path: "/home",
    component: HomeComponent
  },
  {
    path: "/about",
    component: AboutComponent
  },
  {
    path: "/registration",
    component: RegistrationComponent
  },
  {
    path: "/contact",
    component: ContactComponent
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router