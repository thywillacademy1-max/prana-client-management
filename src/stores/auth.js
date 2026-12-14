import { defineStore } from 'pinia'

function readSession() {
  try {
    const saved = localStorage.getItem('prana-auth-session')
    const temporary = sessionStorage.getItem('prana-auth-session')
    return JSON.parse(saved || temporary || 'null')
  } catch {
    return null
  }
}

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: readSession(),
  }),

  getters: {
    isAuthenticated: (state) => Boolean(state.user),
  },

  actions: {
    login(email, rememberMe = false) {
      const user = {
        name: email.split('@')[0],
        email,
        role: 'Administrator',
      }

      localStorage.removeItem('prana-auth-session')
      sessionStorage.removeItem('prana-auth-session')

      const storage = rememberMe ? localStorage : sessionStorage
      storage.setItem('prana-auth-session', JSON.stringify(user))
      this.user = user
    },

    logout() {
      localStorage.removeItem('prana-auth-session')
      sessionStorage.removeItem('prana-auth-session')
      this.user = null
    },
  },
})
