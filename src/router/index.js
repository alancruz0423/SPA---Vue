import { createRouter, createWebHistory } from 'vue-router'
import IfView from '../views/IfView.vue'
import ShowView from '../views/ShowView.vue'
import ForView from '../views/ForView.vue'
import BindKeyView from '../views/BindKeyView.vue'

const routes = [
  { path: '/if', component: IfView },
  { path: '/show', component: ShowView },
  { path: '/for', component: ForView },
  { path: '/bindkey', component: BindKeyView },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router