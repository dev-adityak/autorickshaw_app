import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080/api',
  headers: { 'Content-Type': 'application/json' },
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

let isRefreshing = false
let failedQueue: any[] = []

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error)
    } else {
      prom.resolve(token)
    }
  })
  failedQueue = []
}

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config

    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      originalRequest.url &&
      !originalRequest.url.includes('/auth/login') &&
      !originalRequest.url.includes('/auth/refresh')
    ) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject })
        })
          .then((token) => {
            originalRequest.headers.Authorization = `Bearer ${token}`
            return api(originalRequest)
          })
          .catch((err) => {
            return Promise.reject(err)
          })
      }

      originalRequest._retry = true
      isRefreshing = true

      const refreshToken = localStorage.getItem('refreshToken')
      if (refreshToken) {
        try {
          const response = await axios.post(`${api.defaults.baseURL}/v1/auth/refresh`, {
            refreshToken,
          })

          const data = response.data?.data
          if (data && data.accessToken) {
            localStorage.setItem('token', data.accessToken)
            if (data.refreshToken) {
              localStorage.setItem('refreshToken', data.refreshToken)
            }

            // Dynamically import store to avoid circular dependency issues at boot time
            const store = (await import('@/stores/auth-store')).useAuthStore.getState()
            if (store.user) {
              store.setAuth(store.user, data.accessToken, data.refreshToken || refreshToken)
            }

            api.defaults.headers.common['Authorization'] = `Bearer ${data.accessToken}`
            originalRequest.headers.Authorization = `Bearer ${data.accessToken}`

            processQueue(null, data.accessToken)
            isRefreshing = false
            return api(originalRequest)
          }
        } catch (refreshError) {
          processQueue(refreshError, null)
          isRefreshing = false

          localStorage.removeItem('token')
          localStorage.removeItem('refreshToken')
          const store = (await import('@/stores/auth-store')).useAuthStore.getState()
          store.logout()
          window.location.href = '/login'
          return Promise.reject(refreshError)
        }
      } else {
        localStorage.removeItem('token')
        const store = (await import('@/stores/auth-store')).useAuthStore.getState()
        store.logout()
        window.location.href = '/login'
      }
    }
    return Promise.reject(error)
  },
)

export default api
