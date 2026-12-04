import { createRouter, createWebHistory } from 'vue-router'
import { supabase } from '../supabase'
import HomeView from '../views/HomeView.vue'
import TrackingView from '../views/TrackingView.vue'
import LoginView from '../views/LoginView.vue'
import PicDashboardView from '../views/PicDashboardView.vue' // Sesuaikan jika nama file view dashboard PIC berbeda
import HoApprovalView from '../views/HoApprovalView.vue'     // Sesuaikan jika nama file view dashboard HRD berbeda

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/tracking',
    name: 'tracking',
    component: TrackingView
  },
  {
    path: '/login',
    name: 'login',
    component: LoginView
  },
  {
    path: '/pic-dashboard',
    name: 'pic-dashboard',
    component: PicDashboardView,
    meta: { requiresAuth: true, allowedRole: 'pic_wilayah' }
  },
  {
    path: '/ho-approval',
    name: 'ho-approval',
    component: HoApprovalView,
    meta: { requiresAuth: true, allowedRole: 'hrd_ho' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// Penjaga Keamanan Rute (Navigation Guard)
router.beforeEach(async (to, from, next) => {
  const { data: { session } } = await supabase.auth.getSession()

  // Jika halaman butuh login tapi user belum login -> arahkan ke halaman login
  if (to.meta.requiresAuth && !session) {
    return next({ name: 'login' })
  }

  // Jika sudah login dan mencoba membuka halaman login, arahkan ke dashboard sesuai role mereka di database
  if (session && to.name === 'login') {
    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', session.user.id)
      .single()

    if (profile?.role === 'hrd_ho') {
      return next({ name: 'ho-approval' })
    } else {
      return next({ name: 'pic-dashboard' })
    }
  }

  next()
})

export default router