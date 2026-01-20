import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import api from '../services/api'

export const useAuthStore = defineStore('auth', () => {
    const user = ref(null)
    const token = ref(localStorage.getItem('token') || null)

    const isAuthenticated = computed(() => !!token.value)
    const isAdmin = computed(() => user.value?.role === 'admin')
    const isStaff = computed(() => user.value?.role === 'staff')

    // Login
    async function login(credentials) {
        try {
            const response = await api.post('/auth/login', credentials)
            token.value = response.data.token
            user.value = response.data.user
            localStorage.setItem('token', response.data.token)

            // Set token in API headers
            api.defaults.headers.common['Authorization'] = `Bearer ${response.data.token}`

            return response.data
        } catch (error) {
            console.error('Login error:', error)
            throw error
        }
    }

    // Register
    async function register(userData) {
        try {
            const response = await api.post('/auth/register', {
                firstName: userData.firstName,
                lastName: userData.lastName,
                email: userData.email,
                phone: userData.phone,
                password: userData.password
            })
            return response.data
        } catch (error) {
            console.error('Register error:', error)
            throw error
        }
    }

    // Fetch current user
    async function fetchUser() {
        try {
            if (!token.value) return null

            api.defaults.headers.common['Authorization'] = `Bearer ${token.value}`
            const response = await api.get('/auth/me')
            user.value = response.data
            return response.data
        } catch (error) {
            console.error('Fetch user error:', error)
            logout()
            return null
        }
    }

    // Logout
    function logout() {
        user.value = null
        token.value = null
        localStorage.removeItem('token')
        delete api.defaults.headers.common['Authorization']
    }

    // Initialize auth state on app load
    if (token.value) {
        fetchUser()
    }

    return {
        user,
        token,
        isAuthenticated,
        isAdmin,
        isStaff,
        login,
        register,
        fetchUser,
        logout
    }
})
