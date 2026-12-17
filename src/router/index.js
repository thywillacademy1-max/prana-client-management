import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const routes = [
  {
    path: '/reset-password',
    name: 'reset-password',
    component: () => import('../views/auth/ResetPasswordView.vue'),
  },
  {
    path: '/forgot-password',
    name: 'forgot-password',
    component: () => import('../views/auth/ForgotPasswordView.vue'),
  },

  {
    path: '/register',
    name: 'register',
    component: () => import('../views/auth/RegisterView.vue'),
  },

  {
    path: '/change-password',
    name: 'change-password',
    component: () => import('../views/auth/ChangePasswordView.vue'),
  },

  {
    path: '/login',
    name: 'login',
    component: () => import('../views/auth/LoginView.vue'),
  },

  {
    path: '/',
    name: 'dashboard',
    component: () => import('../views/dashboard/DashboardView.vue'),
  },
  {
    path: '/management/users-roles',
    name: 'users-roles',
    component: () => import('../views/management/UsersRolesView.vue'),
  },
  {
    path: '/management/clients',
    name: 'clients',
    component: () => import('../views/management/ClientsView.vue'),
  },
  {
    path: '/management/funding-programs',
    name: 'funding-programs',
    component: () => import('../views/management/FundingProgramsView.vue'),
  },
  {
    path: '/management/contracts',
    name: 'contracts',
    component: () => import('../views/management/ContractsView.vue'),
  },
  {
    path: '/management/services',
    name: 'services',
    component: () => import('../views/management/ServicesView.vue'),
  },
  {
    path: '/management/potential-customers',
    name: 'potential-customers',
    component: () => import('../views/management/PotentialCustomersView.vue'),
  },
  {
    path: '/settings',
    name: 'settings',
    component: () => import('../views/settings/SettingsView.vue'),
  },
  {
    path: '/finance/reports',
    name: 'financial-reports',
    component: () => import('../views/finance/ReportsView.vue'),
  },
  {
    path: '/finance/records',
    name: 'financial-records',
    component: () => import('../views/finance/FinancialRecordsView.vue'),
  },
  {
    path: '/finance/payments',
    name: 'payments',
    component: () => import('../views/finance/PaymentsView.vue'),
  },
  {
    path: '/finance/billing',
    name: 'billing',
    component: () => import('../views/finance/BillingView.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

router.beforeEach(async (to) => {
  const auth = useAuthStore()
  const publicRoutes = ['login', 'register', 'forgot-password', 'reset-password']

  await auth.checkSession()

  if (!publicRoutes.includes(to.name) && !auth.isAuthenticated) {
    return { name: 'login' }
  }

  if (auth.isAuthenticated && auth.user.mustChangePassword) {
    if (to.name !== 'change-password') {
      return { name: 'change-password' }
    }
  }

  if (
    auth.isAuthenticated &&
    !auth.user.mustChangePassword &&
    to.name === 'change-password'
  ) {
    return { name: 'dashboard' }
  }

  if (to.name === 'login' && auth.isAuthenticated) {
    return {
      name: auth.user.mustChangePassword ? 'change-password' : 'dashboard',
    }
  }
})

export default router
