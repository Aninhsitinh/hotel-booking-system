<template>
  <div class="bg-background-light dark:bg-background-dark font-display min-h-screen flex flex-col items-center justify-center px-4 py-12">
    <div v-if="booking" class="max-w-2xl w-full">
      <!-- Success Icon -->
      <div class="text-center mb-8">
        <div class="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 dark:bg-green-900/30 mb-4">
          <span class="material-symbols-outlined text-5xl text-green-600 dark:text-green-400">check_circle</span>
        </div>
        <h1 class="font-serif text-4xl font-bold text-gray-900 dark:text-white mb-2">Booking Confirmed!</h1>
        <p class="text-gray-600 dark:text-gray-300">Your reservation has been successfully processed</p>
      </div>

      <!-- Confirmation Card -->
      <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden mb-6">
        <!-- Confirmation Number -->
        <div class="bg-primary/5 dark:bg-primary/10 px-6 py-4 border-b border-primary/10">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-gray-600 dark:text-gray-400">Confirmation Number</p>
              <p class="text-2xl font-bold text-primary dark:text-primary font-mono">{{ booking.confirmationCode }}</p>
            </div>
            <button @click="copyConfirmation" class="flex items-center gap-2 px-4 py-2 text-sm font-medium text-primary hover:bg-primary/10 rounded-lg transition-colors">
              <span class="material-symbols-outlined text-[20px]">content_copy</span>
              Copy
            </button>
          </div>
        </div>

        <!-- Hotel Details -->
        <div class="p-6 border-b border-gray-100 dark:border-gray-700">
          <h3 class="font-bold text-lg mb-4 text-gray-900 dark:text-white">Stay Details</h3>
          <div class="flex gap-4 mb-4">
            <img v-if="booking.hotel?.images?.[0]" :src="booking.hotel.images[0]" :alt="booking.hotel.name" class="w-32 h-32 object-cover rounded-lg" />
            <div>
              <h4 class="font-bold text-xl text-gray-900 dark:text-white mb-1">{{ booking.hotel?.name }}</h4>
              <div class="flex items-center gap-1 text-gray-600 dark:text-gray-300 text-sm mb-2">
                <span class="material-symbols-outlined text-[16px]">location_on</span>
                {{ booking.hotel?.location?.address }}
              </div>
              <div class="flex items-center gap-1 text-yellow-500">
                <span v-for="n in 5" :key="n" class="material-symbols-outlined filled text-[16px]">star</span>
                <span class="text-sm text-gray-600 dark:text-gray-400 ml-1">({{ booking.hotel?.reviewCount }} reviews)</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Booking Information -->
        <div class="p-6 space-y-4">
          <div class="grid grid-cols-2 gap-4">
            <div>
              <p class="text-sm text-gray-500 dark:text-gray-400 mb-1">Check-in</p>
              <p class="font-bold text-gray-900 dark:text-white">{{ formatDate(booking.checkIn) }}</p>
              <p class="text-xs text-gray-500">After 3:00 PM</p>
            </div>
            <div>
              <p class="text-sm text-gray-500 dark:text-gray-400 mb-1">Check-out</p>
              <p class="font-bold text-gray-900 dark:text-white">{{ formatDate(booking.checkOut) }}</p>
              <p class="text-xs text-gray-500">Before 12:00 PM</p>
            </div>
          </div>

          <div class="border-t border-dashed border-gray-200 dark:border-gray-700 pt-4">
            <div class="flex justify-between mb-2">
              <span class="text-gray-600 dark:text-gray-400">Room Type</span>
              <span class="font-bold text-gray-900 dark:text-white">{{ booking.room?.type }}</span>
            </div>
            <div class="flex justify-between mb-2">
              <span class="text-gray-600 dark:text-gray-400">Guests</span>
              <span class="font-bold text-gray-900 dark:text-white">{{ booking.guests }}</span>
            </div>
            <div class="flex justify-between mb-2">
              <span class="text-gray-600 dark:text-gray-400">Total Nights</span>
              <span class="font-bold text-gray-900 dark:text-white">{{ nights }}</span>
            </div>
          </div>

          <div class="border-t border-gray-200 dark:border-gray-700 pt-4">
            <div class="flex justify-between items-center">
              <span class="text-gray-600 dark:text-gray-400">Total Paid</span>
              <span class="text-2xl font-bold text-primary">${{ booking.totalPrice }}</span>
            </div>
          </div>
        </div>

        <!-- Guest Information -->
        <div class="bg-gray-50 dark:bg-gray-900 px-6 py-4">
          <h3 class="font-bold text-sm text-gray-900 dark:text-white mb-3">Guest Information</h3>
          <div class="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p class="text-gray-500 dark:text-gray-400">Name</p>
              <p class="font-medium text-gray-900 dark:text-white">{{ booking.guestInfo?.firstName }} {{ booking.guestInfo?.lastName }}</p>
            </div>
            <div>
              <p class="text-gray-500 dark:text-gray-400">Email</p>
              <p class="font-medium text-gray-900 dark:text-white">{{ booking.guestInfo?.email }}</p>
            </div>
            <div>
              <p class="text-gray-500 dark:text-gray-400">Phone</p>
              <p class="font-medium text-gray-900 dark:text-white">{{ booking.guestInfo?.phone }}</p>
            </div>
            <div>
              <p class="text-gray-500 dark:text-gray-400">Status</p>
              <span class="inline-flex items-center px-2 py-1 rounded-full text-xs font-bold bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                {{ booking.status }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="grid grid-cols-2 gap-4 mb-6">
        <button @click="downloadInvoice" class="flex items-center justify-center gap-2 px-6 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
          <span class="material-symbols-outlined">download</span>
          <span class="font-medium">Download Invoice</span>
        </button>
        <button @click="emailConfirmation" class="flex items-center justify-center gap-2 px-6 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
          <span class="material-symbols-outlined">mail</span>
          <span class="font-medium">Email Confirmation</span>
        </button>
      </div>

      <!-- Next Steps -->
      <div class="bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 rounded-lg p-4 mb-6">
        <h3 class="font-bold text-blue-900 dark:text-blue-300 mb-2 flex items-center gap-2">
          <span class="material-symbols-outlined">info</span>
          What's Next?
        </h3>
        <ul class="text-sm text-blue-800 dark:text-blue-200 space-y-1">
          <li>• You'll receive a confirmation email shortly</li>
          <li>• Check-in starts at 3:00 PM on {{ formatDate(booking.checkIn) }}</li>
          <li>• Bring a valid ID and this confirmation number</li>
          <li>• Contact the hotel directly for special requests</li>
        </ul>
      </div>

      <!-- Bottom Actions -->
      <div class="flex gap-4">
        <router-link to="/profile" class="flex-1 text-center px-6 py-3 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white font-bold rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
          View My Bookings
        </router-link>
        <router-link to="/" class="flex-1 text-center px-6 py-3 bg-primary text-white font-bold rounded-lg hover:bg-primary-hover transition-colors shadow-lg">
          Book Another Stay
        </router-link>
      </div>
    </div>

    <!-- Loading State -->
    <div v-else class="text-center">
      <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
      <p class="text-gray-500">Loading confirmation...</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import api from '../../services/api'

const route = useRoute()
const router = useRouter()

const booking = ref(null)

const nights = computed(() => {
  if (!booking.value) return 0
  const checkIn = new Date(booking.value.checkIn)
  const checkOut = new Date(booking.value.checkOut)
  return Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24))
})

const fetchBooking = async () => {
  try {
    const response = await api.get(`/bookings/${route.params.id}`)
    booking.value = response.data
  } catch (error) {
    console.error('Error fetching booking:', error)
    router.push('/search')
  }
}

const copyConfirmation = () => {
  navigator.clipboard.writeText(booking.value.confirmationCode)
  alert('Confirmation number copied!')
}

const downloadInvoice = async () => {
  try {
    const response = await api.get(`/bookings/${route.params.id}/invoice`, {
      responseType: 'blob'
    })
    const url = window.URL.createObjectURL(new Blob([response.data]))
    const link = document.createElement('a')
    link.href = url
    link.setAttribute('download', `booking-${booking.value.confirmationCode}.pdf`)
    document.body.appendChild(link)
    link.click()
    link.remove()
  } catch (error) {
    console.error('Error downloading invoice:', error)
  }
}

const emailConfirmation = async () => {
  try {
    await api.post(`/bookings/${route.params.id}/email`)
    alert('Confirmation email sent!')
  } catch (error) {
    console.error('Error sending email:', error)
  }
}

const formatDate = (date) => {
  if (!date) return ''
  return new Date(date).toLocaleDateString('en-US', { 
    weekday: 'long',
    year: 'numeric',  
    month: 'long', 
    day: 'numeric' 
  })
}

onMounted(() => {
  fetchBooking()
})
</script>
