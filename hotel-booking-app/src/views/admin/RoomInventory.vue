<template>
  <div class="bg-background-light dark:bg-background-dark min-h-screen flex">
    <!-- Sidebar (reuse from AdminDashboard) -->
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
        
        <router-link to="/admin/bookings" class="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-primary/10 hover:text-primary transition-colors">
          <span class="material-symbols-outlined">book_online</span>
          <span class="font-medium">Bookings</span>
        </router-link>
        
        <router-link to="/admin/rooms" class="flex items-center gap-3 px-4 py-3 rounded-lg bg-primary/10 text-primary font-medium">
          <span class="material-symbols-outlined">hotel</span>
          <span>Room Inventory</span>
        </router-link>
      </nav>
    </aside>

    <!-- Main Content -->
    <div class="flex-1 overflow-auto">
      <header class="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-8 py-6 flex items-center justify-between">
        <div>
          <h1 class="text-2xl font-bold text-gray-900 dark:text-white">Room Inventory</h1>
          <p class="text-gray-600 dark:text-gray-400">Manage rooms and availability</p>
        </div>
        <button @click="openAddRoomModal" class="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-hover transition-colors">
          <span class="material-symbols-outlined">add</span>
          <span class="font-medium">Add Room</span>
        </button>
      </header>

      <main class="p-8">
        <!-- Filters -->
        <div class="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-200 dark:border-gray-700 mb-6 flex gap-4">
          <select v-model="filterHotel" class="form-select rounded-lg border-gray-300 dark:border-gray-600 dark:bg-gray-700">
            <option value="">All Hotels</option>
            <option v-for="hotel in hotels" :key="hotel._id" :value="hotel._id">{{ hotel.name }}</option>
          </select>
          
          <select v-model="filterStatus" class="form-select rounded-lg border-gray-300 dark:border-gray-600 dark:bg-gray-700">
            <option value="">All Status</option>
            <option value="available">Available</option>
            <option value="occupied">Occupied</option>
            <option value="maintenance">Maintenance</option>
          </select>
          
          <input v-model="searchQuery" type="text" placeholder="Search rooms..." class="form-input flex-1 rounded-lg border-gray-300 dark:border-gray-600 dark:bg-gray-700" />
        </div>

        <!-- Rooms Grid -->
        <div v-if="filteredRooms && filteredRooms.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div v-for="room in filteredRooms" :key="room._id" class="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-md transition-shadow">
            <img v-if="room.images?.[0]" :src="room.images[0]" :alt="room.type" class="w-full h-48 object-cover" />
            
            <div class="p-4">
              <div class="flex justify-between items-start mb-2">
                <h3 class="font-bold text-lg text-gray-900 dark:text-white">{{ room.type }}</h3>
                <span :class="getStatusClass(room.status)" class="px-2 py-1 rounded-full text-xs font-bold">
                  {{ room.status }}
                </span>
              </div>
              
              <div class="space-y-2 text-sm text-gray-600 dark:text-gray-400 mb-4">
                <div class="flex items-center gap-2">
                  <span class="material-symbols-outlined text-[16px]">hotel</span>
                  <span>{{ room.bedType }} • {{ room.size }}m²</span>
                </div>
                <div class="flex items-center gap-2">
                  <span class="material-symbols-outlined text-[16px]">people</span>
                  <span>Max {{ room.maxGuests }} guests</span>
                </div>
                <div class="flex items-center gap-2">
                  <span class="material-symbols-outlined text-[16px]">attach_money</span>
                  <span class="font-bold text-primary">${{ room.price }}/night</span>
                </div>
              </div>
              
              <div class="flex gap-2">
                <button @click="editRoom(room)" class="flex-1 px-3 py-2 text-sm font-medium text-primary border border-primary rounded-lg hover:bg-primary/10 transition-colors">
                  Edit
                </button>
                <button @click="toggleAvailability(room)" class="flex-1 px-3 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                  {{ room.status === 'available' ? 'Mark Unavailable' : 'Mark Available' }}
                </button>
              </div>
            </div>
          </div>
        </div>
        
        <div v-else class="text-center py-12 bg-white dark:bg-gray-800 rounded-xl">
          <span class="material-symbols-outlined text-6xl text-gray-300 mb-4">hotel</span>
          <p class="text-gray-600 dark:text-gray-400">No rooms found</p>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import api from '../../services/api'

const hotels = ref([])
const rooms = ref([])
const filterHotel = ref('')
const filterStatus = ref('')
const searchQuery = ref('')

const filteredRooms = computed(() => {
  let filtered = rooms.value
  
  if (filterHotel.value) {
    filtered = filtered.filter(r => r.hotelId === filterHotel.value)
  }
  
  if (filterStatus.value) {
    filtered = filtered.filter(r => r.status === filterStatus.value)
  }
  
  if (searchQuery.value) {
    filtered = filtered.filter(r => 
      r.type.toLowerCase().includes(searchQuery.value.toLowerCase())
    )
  }
  
  return filtered
})

const fetchData = async () => {
  try {
    const [hotelsRes, roomsRes] = await Promise.all([
      api.get('/hotels'),
      api.get('/admin/rooms')
    ])
    
    hotels.value = hotelsRes.data
    rooms.value = roomsRes.data
  } catch (error) {
    console.error('Error fetching data:', error)
  }
}

const openAddRoomModal = () => {
  // TODO: Open modal
  alert('Add room modal - to be implemented')
}

const editRoom = (room) => {
  // TODO: Open edit modal
  console.log('Edit room:', room)
}

const toggleAvailability = async (room) => {
  try {
    const newStatus = room.status === 'available' ? 'occupied' : 'available'
    await api.put(`/admin/rooms/${room._id}`, { status: newStatus })
    fetchData()
  } catch (error) {
    console.error('Error updating room:', error)
  }
}

const getStatusClass = (status) => {
  const classes = {
    'available': 'bg-green-100 text-green-700',
    'occupied': 'bg-red-100 text-red-700',
    'maintenance': 'bg-yellow-100 text-yellow-700'
  }
  return classes[status] || 'bg-gray-100 text-gray-700'
}

onMounted(() => {
  fetchData()
})
</script>
