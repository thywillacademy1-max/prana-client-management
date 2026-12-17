import { defineStore } from 'pinia'
import { apiRequest } from '../services/api'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    initialized: false,
    loading: false,
  }),

  getters: {
    isAuthenticated: (state) => Boolean(state.user),
  },

  actions: {
    async login(email, password, rememberMe = false) {
      this.loading = true

      try {
        const result = await apiRequest('/auth/login', {
          method: 'POST',
          body: JSON.stringify({ email, password, rememberMe }),
        })

        this.user = result.user
        this.initialized = true
        return result.user
      } finally {
        this.loading = false
      }
    },

    async checkSession() {
      if (this.initialized) return this.user

      try {
        const result = await apiRequest('/auth/me')
        this.user = result.user
        return this.user
      } catch {
        this.user = null
        return null
      } finally {
        this.initialized = true
      }
    },

    async changePassword(currentPassword, newPassword, confirmPassword) {
      const result = await apiRequest('/auth/change-password', {
        method: 'POST',
        body: JSON.stringify({
          currentPassword,
          newPassword,
          confirmPassword,
        }),
      })

      if (this.user) {
        this.user.mustChangePassword = false
      }

      return result
    },

    async logout() {
      try {
        await apiRequest('/auth/logout', { method: 'POST' })
      } finally {
        this.user = null
        this.initialized = true
      }
    },
  },
})
