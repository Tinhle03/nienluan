import { defineStore } from 'pinia'
import api from '../api'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: JSON.parse(localStorage.getItem('user') || 'null'),
    token: localStorage.getItem('token') || null,
    messageCount: 0,
    commentCount: 0
  }),

  getters: {
    isLoggedIn: state => !!state.token,
    isAdmin: state => state.user?.role === 'admin'
  },

  actions: {
    async login(email, password) {
      const { data } = await api.post('/auth/login', { email, password })
      this.token = data.token
      this.user  = data.user
      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify(data.user))
      await this.fetchNotificationCount()
    },

    async register(form) {
      await api.post('/auth/register', form)
    },

    logout() {
      this.token = null
      this.user  = null
      this.messageCount = 0
      this.commentCount = 0
      localStorage.removeItem('token')
      localStorage.removeItem('user')
    }
    ,
    async fetchNotificationCount() {
      try {
        const { data } = await api.get('/notifications/count')
        this.messageCount = data.message || 0
        this.commentCount = data.comment || 0
      } catch (err) {
        this.messageCount = 0
        this.commentCount = 0
      }
    }
  }
})