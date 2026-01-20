<template>
  <div class="bg-background-light dark:bg-background-dark min-h-screen flex">
    <!-- Sidebar -->
    <aside class="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col">
      <div class="p-6 border-b border-gray-200 dark:border-gray-700">
        <router-link to="/" class="flex items-center gap-3 text-primary">
          <span class="material-symbols-outlined text-3xl">diamond</span>
          <span class="font-bold text-xl">Admin Panel</span>
        </router-link>
      </div>
      
      <nav class="flex-1 p-4 space-y-1">
        <router-link to="/admin/dashboard" class="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-primary/10 hover:text-primary transition-colors">
          <span class="material-symbols-outlined">dashboard</span>
          <span class="font-medium">Dashboard</span>
        </router-link>
        
        <router-link to="/admin/bookings" class="flex items-center gap-3 px-4 py-3 rounded-lg bg-primary/10 text-primary font-medium">
          <span class="material-symbols-outlined">book_online</span>
          <span>Bookings</span>
        </router-link>
        
        <router-link to="/admin/rooms" class="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-primary/10 hover:text-primary transition-colors">
          <span class="material-symbols-outlined">hotel</span>
          <span class="font-medium">Room Inventory</span>
        </router-link>
        
        <router-link to="/admin/content" class="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-primary/10 hover:text-primary transition-colors">
          <span class="material-symbols-outlined">edit_note</span>
          <span class="font-medium">Content</span>
        </router-link>
        
        <router-link to="/admin/revenue" class="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-primary/10 hover:text-primary transition-colors">
          <span class="material-symbols-outlined">attach_money</span>
          <span class="font-medium">Revenue</span>
        </router-link>
      </nav>
      
      <div class="p-4 border-t border-gray-200 dark:border-gray-700">
        <button @click="logout" class="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-red-50 hover:text-red-600 transition-colors w-full">
          <span class="material-symbols-outlined">logout</span>
          <span class="font-medium">Logout</span>
        </button>
      </div>
    </aside>

    <!-- Main Content -->
    <div class="flex-1 overflow-auto">
      <header class="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-8 py-6">
        <h1 class="text-2xl font-bold text-gray-900 dark:text-white">Dashboard Overview</h1>
        <p class="text-gray-600 dark:text-gray-400">Welcome back! Here's what's happening today.</p>
      </header>

      <main class="p-8">
        <!-- Stats Cards -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div v-for="stat in stats" :key="stat.label" class="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
            <div class="flex items-center justify-between mb-4">
              <div :class="`p-3 rounded-lg ${stat.bgColor}`">
                <span class="material-symbols-outlined" :class="stat.iconColor">{{ stat.icon }}</span>
              </div>
              <span :class="`text-sm font-medium ${stat.changeColor}`">{{ stat.change }}</span>
            </div>
            <h3 class="text-2xl font-bold text-gray-900 dark:text-white mb-1">{{ stat.value }}</h3>
            <p class="text-sm text-gray-600 dark:text-gray-400">{{ stat.label }}</p>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <!-- Recent Bookings -->
          <div class="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <h2 class="text-lg font-bold text-gray-900 dark:text-white mb-4">Recent Bookings</h2>
            <div v-if="recentBookings && recentBookings.length > 0" class="space-y-3">
              <div v-for="booking in recentBookings.slice(0, 5)" :key="booking._id" class="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <span class="material-symbols-outlined text-primary">person</span>
                  </div>
                  <div>
                    <p class="font-medium text-gray-900 dark:text-white">{{ booking.guestInfo?.firstName }} {{ booking.guestInfo?.lastName }}</p>
                    <p class="text-sm text-gray-600 dark:text-gray-400">{{ booking.room?.type }}</p>
                  </div>
                </div>
                <span class="text-sm font-bold text-primary">${{ booking.totalPrice }}</span>
              </div>
            </div>
            <router-link to="/admin/bookings" class="mt-4 text-sm font-medium text-primary hover:underline inline-block">
              View all bookings →
            </router-link>
          </div>

          <!-- Revenue Chart Placeholder -->
          <div class="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <h2 class="text-lg font-bold text-gray-900 dark:text-white mb-4">Revenue Overview</h2>
            <div class="h-64 flex items-center justify-center border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-lg">
              <div class="text-center">
                <span class="material-symbols-outlined text-5xl text-gray-300 mb-2">show_chart</span>
                <p class="text-gray-500">Chart integration coming soon</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Quick Actions -->
        <div class="mt-8 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h2 class="text-lg font-bold text-gray-900 dark:text-white mb-4">Quick Actions</h2>
          <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button @click="createNewBooking" class="flex flex-col items-center gap-2 p-4 rounded-lg border-2 border-dashed border-gray-200 dark:border-gray-700 hover:border-primary hover:bg-primary/5 transition-colors">
              <span class="material-symbols-outlined text-3xl text-primary">add_circle</span>
              <span class="text-sm font-medium text-gray-700 dark:text-gray-300">New Booking</span>
            </button>
            
            <button @click="manageRooms" class="flex flex-col items-center gap-2 p-4 rounded-lg border-2 border-dashed border-gray-200 dark:border-gray-700 hover:border-primary hover:bg-primary/5 transition-colors">
              <span class="material-symbols-outlined text-3xl text-primary">hotel</span>
              <span class="text-sm font-medium text-gray-700 dark:text-gray-300">Manage Rooms</span>
            </button>
            
            <button @click="viewReports" class="flex flex-col items-center gap-2 p-4 rounded-lg border-2 border-dashed border-gray-200 dark:border-gray-700 hover:border-primary hover:bg-primary/5 transition-colors">
              <span class="material-symbols-outlined text-3xl text-primary">analytics</span>
              <span class="text-sm font-medium text-gray-700 dark:text-gray-300">View Reports</span>
            </button>
            
            <button @click="settings" class="flex flex-col items-center gap-2 p-4 rounded-lg border-2 border-dashed border-gray-200 dark:border-gray-700 hover:border-primary hover:bg-primary/5 transition-colors">
              <span class="material-symbols-outlined text-3xl text-primary">settings</span>
              <span class="text-sm font-medium text-gray-700 dark:text-gray-300">Settings</span>
            </button>
          </div>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import api from '../../services/api'

const router = useRouter()

const stats = ref([
  { label: 'Total Bookings', value: '0', change: '+0%', icon: 'book_online', bgColor: 'bg-blue-50', iconColor: 'text-blue-600', changeColor: 'text-green-600' },
  { label: 'Revenue (Month)', value: '$0', change: '+0%', icon: 'attach_money', bgColor: 'bg-green-50', iconColor: 'text-green-600', changeColor: 'text-green-600' },
  { label: 'Occupancy Rate', value: '0%', change: '+0%', icon: 'hotel', bgColor: 'bg-purple-50', iconColor: 'text-purple-600', changeColor: 'text-green-600' },
  { label: 'Active Guests', value: '0', change: '0 today', icon: 'people', bgColor: 'bg-orange-50', iconColor: 'text-orange-600', changeColor: 'text-gray-600' }
])

const recentBookings = ref([])

const fetchDashboardData = async () => {
  try {
    const [statsRes, bookingsRes] = await Promise.all([
      api.get('/admin/stats'),
      api.get('/admin/bookings?limit=5')
    ])
    
    // Update stats with real data
    const data = statsRes.data
    stats.value[0].value = data.totalBookings || '0'
    stats.value[1].value = `$${data.monthlyRevenue || '0'}`
    stats.value[2].value = `${data.occupancyRate || '0'}%`
    stats.value[3].value = data.activeGuests || '0'
    
    recentBookings.value = bookingsRes.data
  } catch (error) {
    console.error('Error fetching dashboard data:', error)
  }
}

const createNewBooking = () => {
  router.push('/admin/bookings/new')
}

const manageRooms = () => {
  router.push('/admin/rooms')
}

const viewReports = () => {
  router.push('/admin/revenue')
}

const settings = () => {
  router.push('/admin/settings')
}

const logout = () => {
  localStorage.removeItem('token')
  router.push('/')
}

onMounted(() => {
  fetchDashboardData()
})
</script>
