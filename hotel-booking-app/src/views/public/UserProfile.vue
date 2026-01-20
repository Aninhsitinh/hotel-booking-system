<template>
  <div class="bg-background-light dark:bg-background-dark min-h-screen">
    <!-- Header -->
    <header class="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4">
      <div class="max-w-7xl mx-auto flex items-center justify-between">
        <router-link to="/" class="flex items-center gap-3 text-primary hover:opacity-80">
          <span class="material-symbols-outlined text-3xl">diamond</span>
          <h2 class="text-xl font-bold">LuxeStays</h2>
        </router-link>
        <button @click="logout" class="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-primary">
          Logout
        </button>
      </div>
    </header>

    <!-- Main Content -->
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <!-- Sidebar -->
        <aside class="lg:col-span-1">
          <nav class="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
            <button @click="activeTab = 'bookings'" :class="activeTab === 'bookings' ? 'bg-primary/10 text-primary border-l-4 border-primary' : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'" class="w-full flex items-center gap-3 px-6 py-4 text-left transition-colors">
              <span class="material-symbols-outlined">book_online</span>
              <span class="font-medium">My Bookings</span>
            </button>
            <button @click="activeTab = 'profile'" :class="activeTab === 'profile' ? 'bg-primary/10 text-primary border-l-4 border-primary' : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'" class="w-full flex items-center gap-3 px-6 py-4 text-left transition-colors border-t border-gray-100 dark:border-gray-700">
              <span class="material-symbols-outlined">person</span>
              <span class="font-medium">Profile</span>
            </button>
            <button @click="activeTab = 'favorites'" :class="activeTab === 'favorites' ? 'bg-primary/10 text-primary border-l-4 border-primary' : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'" class="w-full flex items-center gap-3 px-6 py-4 text-left transition-colors border-t border-gray-100 dark:border-gray-700">
              <span class="material-symbols-outlined">favorite</span>
              <span class="font-medium">Favorites</span>
            </button>
          </nav>
        </aside>

        <!-- Content Area -->
        <div class="lg:col-span-3">
          <!-- My Bookings Tab -->
          <div v-if="activeTab === 'bookings'">
            <h1 class="font-serif text-3xl font-bold text-gray-900 dark:text-white mb-6">My Bookings</h1>
            
            <div v-if="bookings && bookings.length > 0" class="space-y-4">
              <div v-for="booking in bookings" :key="booking._id" class="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-md transition-shadow">
                <div class="flex flex-col md:flex-row">
                  <img v-if="booking.hotel?.images?.[0]" :src="booking.hotel.images[0]" :alt="booking.hotel.name" class="w-full md:w-48 h-48 object-cover" />
                  
                  <div class="flex-1 p-6">
                    <div class="flex justify-between items-start mb-2">
                      <div>
                        <h3 class="font-bold text-xl text-gray-900 dark:text-white">{{ booking.hotel?.name }}</h3>
                        <p class="text-sm text-gray-600 dark:text-gray-400">{{ booking.hotel?.location?.city }}</p>
                      </div>
                      <span :class="getStatusClass(booking.status)" class="px-3 py-1 rounded-full text-xs font-bold">
                        {{ booking.status }}
                      </span>
                    </div>
                    
                    <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4 text-sm">
                      <div>
                        <p class="text-gray-500 dark:text-gray-400">Check-in</p>
                        <p class="font-medium text-gray-900 dark:text-white">{{ formatShortDate(booking.checkIn) }}</p>
                      </div>
                      <div>
                        <p class="text-gray-500 dark:text-gray-400">Check-out</p>
                        <p class="font-medium text-gray-900 dark:text-white">{{ formatShortDate(booking.checkOut) }}</p>
                      </div>
                      <div>
                        <p class="text-gray-500 dark:text-gray-400">Room</p>
                        <p class="font-medium text-gray-900 dark:text-white">{{ booking.room?.type }}</p>
                      </div>
                      <div>
                        <p class="text-gray-500 dark:text-gray-400">Total</p>
                        <p class="font-medium text-primary">${{ booking.totalPrice }}</p>
                      </div>
                    </div>
                    
                    <div class="flex gap-3 mt-4">
                      <router-link :to="`/booking/${booking._id}/confirmation`" class="px-4 py-2 text-sm font-medium text-primary border border-primary rounded-lg hover:bg-primary/10 transition-colors">
                        View Details
                      </router-link>
                      <button v-if="booking.status === 'confirmed'" @click="cancelBooking(booking._id)" class="px-4 py-2 text-sm font-medium text-red-600 border border-red-200 rounded-lg hover:bg-red-50 transition-colors">
                        Cancel Booking
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div v-else class="text-center py-12 bg-white dark:bg-gray-800 rounded-xl">
              <span class="material-symbols-outlined text-6xl text-gray-300 mb-4">travel_explore</span>
              <p class="text-gray-600 dark:text-gray-400 mb-4">No bookings yet</p>
              <router-link to="/search" class="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-hover transition-colors">
                <span>Start Exploring</span>
                <span class="material-symbols-outlined">arrow_forward</span>
              </router-link>
            </div>
          </div>

          <!-- Profile Tab -->
          <div v-if="activeTab === 'profile'">
            <h1 class="font-serif text-3xl font-bold text-gray-900 dark:text-white mb-6">Profile Settings</h1>
            
            <div class="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <div class="grid gap-6 md:grid-cols-2">
                <label class="block">
                  <span class="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">First Name</span>
                  <input v-model="profile.firstName" class="form-input w-full rounded-lg border-gray-300 dark:border-gray-600 dark:bg-gray-700" type="text" />
                </label>
                
                <label class="block">
                  <span class="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">Last Name</span>
                  <input v-model="profile.lastName" class="form-input w-full rounded-lg border-gray-300 dark:border-gray-600 dark:bg-gray-700" type="text" />
                </label>
                
                <label class="block md:col-span-2">
                  <span class="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">Email</span>
                  <input v-model="profile.email" class="form-input w-full rounded-lg border-gray-300 dark:border-gray-600 dark:bg-gray-700" type="email" />
                </label>
                
                <label class="block md:col-span-2">
                  <span class="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">Phone</span>
                  <input v-model="profile.phone" class="form-input w-full rounded-lg border-gray-300 dark:border-gray-600 dark:bg-gray-700" type="tel" />
                </label>
              </div>
              
              <button @click="updateProfile" class="mt-6 px-6 py-3 bg-primary text-white font-bold rounded-lg hover:bg-primary-hover transition-colors">
                Save Changes
              </button>
            </div>
          </div>

          <!-- Favorites Tab -->
          <div v-if="activeTab === 'favorites'">
            <h1 class="font-serif text-3xl font-bold text-gray-900 dark:text-white mb-6">Favorite Hotels</h1>
            
            <div v-if="favorites && favorites.length > 0" class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div v-for="hotel in favorites" :key="hotel._id" class="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-md transition-shadow">
                <img v-if="hotel.images?.[0]" :src="hotel.images[0]" :alt="hotel.name" class="w-full h-48 object-cover" />
                <div class="p-4">
                  <h3 class="font-bold text-lg text-gray-900 dark:text-white mb-1">{{ hotel.name }}</h3>
                  <p class="text-sm text-gray-600 dark:text-gray-400 mb-3">{{ hotel.location?.city }}</p>
                  <div class="flex justify-between items-center">
                    <span class="text-primary font-bold">From ${{ hotel.price?.min }}/night</span>
                    <router-link :to="`/hotels/${hotel._id}`" class="px-4 py-2 text-sm font-medium text-primary border border-primary rounded-lg hover:bg-primary/10">
                      View Hotel
                    </router-link>
                  </div>
                </div>
              </div>
            </div>
            
            <div v-else class="text-center py-12 bg-white dark:bg-gray-800 rounded-xl">
              <span class="material-symbols-outlined text-6xl text-gray-300 mb-4">favorite_border</span>
              <p class="text-gray-600 dark:text-gray-400">No favorites yet</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import api from '../../services/api'
import { useAuthStore } from '../../stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const activeTab = ref('bookings')
const bookings = ref([])
const favorites = ref([])
const profile = ref({
  firstName: '',
  lastName: '',
  email: '',
  phone: ''
})

const fetchUserData = async () => {
  try {
    const [bookingsRes, profileRes, favoritesRes] = await Promise.all([
      api.get('/bookings'),
      api.get('/auth/me'),
      api.get('/users/favorites')
    ])
    
    bookings.value = bookingsRes.data
    profile.value = profileRes.data
    favorites.value = favoritesRes.data
  } catch (error) {
    console.error('Error fetching user data:', error)
  }
}

const cancelBooking = async (bookingId) => {
  if (!confirm('Are you sure you want to cancel this booking?')) return
  
  try {
    await api.put(`/bookings/${bookingId}/cancel`)
    fetchUserData()
  } catch (error) {
    console.error('Error cancelling booking:', error)
  }
}

const updateProfile = async () => {
  try {
    await api.put('/auth/update-profile', profile.value)
    alert('Profile updated successfully!')
  } catch (error) {
    console.error('Error updating profile:', error)
  }
}

const logout = () => {
  authStore.logout()
  router.push('/')
}

const getStatusClass = (status) => {
  const classes = {
    'confirmed': 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
    'pending': 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
    'cancelled': 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
  }
  return classes[status] || 'bg-gray-100 text-gray-700'
}

const formatShortDate = (date) => {
  if (!date) return ''
  return new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

onMounted(() => {
  fetchUserData()
})
</script>
