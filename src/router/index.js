import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Departments from '../views/Departments.vue'
import Activities from '../views/Activities.vue'
import ServiceCenter from '../views/ServiceCenter.vue';
import AdminActivity from '../views/AdminActivity.vue';

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/departments',
    name: 'Departments',
    component: Departments
  },
  {
    path: '/activities',
    name: 'Activities',
    component: Activities
  },
  {
    path: '/service-center',
    name: 'ServiceCenter',
    component: ServiceCenter
  },
  {
    path: '/admin-activity',
    name: 'AdminActivity',
    component: AdminActivity
  }
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

export default router