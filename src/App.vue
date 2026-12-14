<template>
  <RouterView />

  <button
    v-if="showBackButton"
    class="global-back-button"
    type="button"
    @click="goBack"
    aria-label="Go back to previous page"
  >
    <span class="back-arrow">←</span>
    <span>Back</span>
  </button>

  <template v-if="showMobileNavigation">
    <button
      class="mobile-menu-trigger"
      type="button"
      :aria-expanded="menuOpen"
      aria-label="Open navigation menu"
      @click="menuOpen = !menuOpen"
    >
      <span v-if="!menuOpen">☰</span>
      <span v-else>✕</span>
      <span class="mobile-menu-trigger-label">Menu</span>
    </button>

    <Transition name="mobile-drawer">
      <div
        v-if="menuOpen"
        class="mobile-menu-backdrop"
        @click.self="menuOpen = false"
      >
        <nav class="mobile-navigation-panel" aria-label="Main navigation">
        <div class="mobile-navigation-header">
          <div>
            <strong>PRANA</strong>
            <span>Management System</span>
          </div>
          <button type="button" aria-label="Close menu" @click="menuOpen = false">✕</button>
        </div>

        <div v-for="group in navigationGroups" :key="group.title" class="mobile-navigation-group">
          <div class="mobile-navigation-label">{{ group.title }}</div>
          <RouterLink
            v-for="item in group.items"
            :key="item.path"
            :to="item.path"
            class="mobile-navigation-link"
            active-class="mobile-navigation-link-active"
            exact-active-class="mobile-navigation-link-active"
            @click="menuOpen = false"
          >
            <span class="mobile-navigation-icon">{{ item.icon }}</span>
            <span>{{ item.label }}</span>
            <span v-if="route.path === item.path" class="mobile-navigation-check">✓</span>
          </RouterLink>
        </div>
        </nav>
      </div>
    </Transition>
  </template>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()
const menuOpen = ref(false)

const publicPages = [
  'login',
  'register',
  'forgot-password',
  'reset-password',
  'dashboard',
]

const showBackButton = computed(
  () => !publicPages.includes(route.name)
)

const showMobileNavigation = computed(
  () => !['login', 'register', 'forgot-password', 'reset-password'].includes(route.name)
)

const navigationGroups = [
  {
    title: 'WORKSPACE',
    items: [
      { label: 'Dashboard', path: '/', icon: '▦' },
    ],
  },
  {
    title: 'MANAGEMENT',
    items: [
      { label: 'Users & Roles', path: '/management/users-roles', icon: '♙' },
      { label: 'Potential Customers', path: '/management/potential-customers', icon: '◎' },
      { label: 'Clients', path: '/management/clients', icon: '♧' },
      { label: 'Services', path: '/management/services', icon: '▤' },
      { label: 'Contracts', path: '/management/contracts', icon: '▣' },
      { label: 'Funding Programs', path: '/management/funding-programs', icon: '◇' },
    ],
  },
  {
    title: 'FINANCE',
    items: [
      { label: 'Billing & Invoices', path: '/finance/billing', icon: '▧' },
      { label: 'Payments', path: '/finance/payments', icon: '⇄' },
      { label: 'Financial Records', path: '/finance/records', icon: '▥' },
      { label: 'Reports', path: '/finance/reports', icon: '▤' },
    ],
  },
  {
    title: 'PREFERENCES',
    items: [
      { label: 'Settings', path: '/settings', icon: '⚙' },
    ],
  },
]

watch(() => route.fullPath, () => {
  menuOpen.value = false
})

function goBack() {
  const previousPage = window.history.state?.back
  const authPages = ['/login', '/register', '/forgot-password', '/reset-password']

  if (
    typeof previousPage === 'string' &&
    !authPages.includes(previousPage) &&
    previousPage !== route.path
  ) {
    router.back()
  } else {
    router.push({ name: 'dashboard' })
  }
}
</script>
