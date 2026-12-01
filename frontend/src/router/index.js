import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    redirect: '/login'
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/auth/Login.vue')
  },
  {
    path: '/siswa/dashboard',
    name: 'StudentDashboard',
    component: () => import('../views/student/Dashboard.vue')
  },
  {
    path: '/siswa/asesmen/pengerjaan',
    name: 'AssessmentWorking',
    component: () => import('../views/student/AssessmentWorking.vue')
  },
  {
    path: '/guru/dashboard',
    name: 'TeacherDashboard',
    component: () => import('../views/teacher/Dashboard.vue')
  },
  {
    path: '/guru/notifikasi',
    name: 'TeacherNotifications',
    component: () => import('../views/teacher/Notifications.vue')
  },
  {
    path: '/admin/whatsapp',
    name: 'AdminWhatsApp',
    component: () => import('../views/admin/WhatsAppDashboard.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
