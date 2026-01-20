<template>
  <div class="min-h-screen bg-gray-50 relative overflow-hidden">
    <!-- Confetti Background -->
    <div class="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <div class="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-pink-100/40 rounded-full blur-[120px]"></div>
      <div class="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-blue-100/40 rounded-full blur-[100px]"></div>
      
      <!-- Confetti pieces -->
      <div v-for="i in 8" :key="i" 
           :class="`confetti-piece c${i}`"
           :style="confettiStyles[i]"></div>
    </div>

    <!-- Content -->
    <div class="relative z-10">
      <!-- Header -->
      <header class="bg-white/80 backdrop-blur-md border-b border-pink-100 px-6 py-4 sticky top-0 z-50">
        <div class="max-w-7xl mx-auto flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="h-10 w-10 bg-blue-500/10 rounded-lg flex items-center justify-center">
              <span class="material-symbols-outlined text-blue-500 text-2xl">travel_explore</span>
            </div>
            <h2 class="text-xl font-bold text-gray-800">RoseStay</h2>
          </div>
          <div class="flex gap-4 text-sm font-medium text-gray-600">
            <router-link to="/" class="hover:text-blue-500 transition-colors">Home</router-link>
            <router-link to="/profile" class="hover:text-blue-500 transition-colors">My Bookings</router-link>
          </div>
        </div>
      </header>

      <!-- Main Content -->
      <main class="flex items-center justify-center p-4 md:p-8 min-h-[calc(100vh-80px)]">
        <div class="w-full max-w-[800px] animate-float">
          <!-- Success Card -->
          <div class="bg-white rounded-2xl shadow-[0_20px_40px_-15px_rgba(249,168,212,0.3)] overflow-hidden border border-pink-100">
            
            <!-- Success Header -->
            <div class="flex flex-col items-center justify-center pt-10 pb-6 px-6 text-center bg-gradient-to-b from-white to-pink-50/30">
              <div class="h-20 w-20 rounded-full bg-blue-500 flex items-center justify-center shadow-lg shadow-blue-500/30 mb-6">
                <span class="material-symbols-outlined text-white text-5xl font-bold">check</span>
              </div>
              <h1 class="text-gray-900 text-3xl md:text-4xl font-extrabold tracking-tight mb-2">
                Đặt phòng thành công!
              </h1>
              <p class="text-gray-500 text-base max-w-md">
                Đơn đặt phòng của bạn đã được xác nhận. Chúng tôi đã gửi email xác nhận đến 
                <span class="text-gray-900 font-medium">{{ bookingEmail }}</span>
              </p>
              <div class="mt-6 inline-flex items-center gap-2 px-4 py-2 bg-pink-50 rounded-full border border-pink-100">
                <span class="text-xs font-bold text-gray-500 uppercase tracking-wider">Mã đặt phòng</span>
                <span class="text-sm font-mono font-bold text-blue-500">{{ bookingId }}</span>
              </div>
            </div>

            <!-- Hotel Info -->
            <div class="px-6 md:px-10 pb-8">
              <!-- Hotel Card -->
              <div class="flex flex-col md:flex-row gap-5 p-4 rounded-xl bg-gray-50 border border-gray-100 mb-8">
                <div class="w-full md:w-48 h-32 md:h-auto bg-cover bg-center rounded-lg flex-shrink-0"
                     :style="`background-image: url('${hotelImage}')`"></div>
                <div class="flex flex-col justify-between py-1 flex-grow">
                  <div>
                    <div class="flex justify-between items-start">
                      <h3 class="text-lg font-bold text-gray-900">{{ hotelName }}</h3>
                      <div class="flex gap-1 text-amber-400">
                        <span v-for="i in 5" :key="i" class="material-symbols-outlined text-sm">star</span>
                      </div>
                    </div>
                    <p class="text-gray-500 text-sm mt-1 flex items-center gap-1">
                      <span class="material-symbols-outlined text-base">location_on</span>
                      {{ hotelLocation }}
                    </p>
                  </div>
                  <router-link :to="`/hotels/${hotelId}`" 
                               class="mt-4 flex items-center gap-2 text-sm text-blue-500 font-medium hover:underline">
                    <span>Xem chi tiết khách sạn</span>
                    <span class="material-symbols-outlined text-sm">arrow_forward</span>
                  </router-link>
                </div>
              </div>

              <!-- Booking Details Grid -->
              <div class="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12 border-t border-gray-100 pt-6">
                <!-- Check-in -->
                <div class="flex gap-4 items-start">
                  <div class="h-10 w-10 rounded-full bg-pink-50 flex items-center justify-center text-pink-400">
                    <span class="material-symbols-outlined">calendar_today</span>
                  </div>
                  <div>
                    <p class="text-gray-500 text-xs font-bold uppercase tracking-wide">Ngày nhận phòng</p>
                    <p class="text-gray-900 font-semibold mt-0.5">{{ formatDate(checkInDate) }}</p>
                    <p class="text-gray-400 text-xs mt-0.5">Sau 14:00</p>
                  </div>
                </div>

                <!-- Check-out -->
                <div class="flex gap-4 items-start">
                  <div class="h-10 w-10 rounded-full bg-pink-50 flex items-center justify-center text-pink-400">
                    <span class="material-symbols-outlined">event_available</span>
                  </div>
                  <div>
                    <p class="text-gray-500 text-xs font-bold uppercase tracking-wide">Ngày trả phòng</p>
                    <p class="text-gray-900 font-semibold mt-0.5">{{ formatDate(checkOutDate) }}</p>
                    <p class="text-gray-400 text-xs mt-0.5">Trước 11:00</p>
                  </div>
                </div>

                <!-- Guests -->
                <div class="flex gap-4 items-start">
                  <div class="h-10 w-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-500">
                    <span class="material-symbols-outlined">group</span>
                  </div>
                  <div>
                    <p class="text-gray-500 text-xs font-bold uppercase tracking-wide">Số khách</p>
                    <p class="text-gray-900 font-semibold mt-0.5">{{ guestCount }}</p>
                  </div>
                </div>

                <!-- Room Type -->
                <div class="flex gap-4 items-start">
                  <div class="h-10 w-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-500">
                    <span class="material-symbols-outlined">bed</span>
                  </div>
                  <div>
                    <p class="text-gray-500 text-xs font-bold uppercase tracking-wide">Loại phòng</p>
                    <p class="text-gray-900 font-semibold mt-0.5">{{ roomType }}</p>
                    <p class="text-gray-400 text-xs mt-0.5">{{ roomView }}</p>
                  </div>
                </div>
              </div>

              <!-- Total Cost -->
              <div class="mt-8 flex items-center justify-between p-4 bg-pink-50/50 rounded-xl border border-pink-100">
                <div class="flex items-center gap-3">
                  <span class="material-symbols-outlined text-gray-500">receipt_long</span>
                  <span class="text-gray-700 font-medium">Tổng thanh toán</span>
                </div>
                <span class="text-xl font-bold text-gray-900">{{ formatCurrency(totalAmount) }}</span>
              </div>
            </div>

            <!-- Action Footer -->
            <div class="bg-gray-50 px-6 py-5 flex flex-col sm:flex-row gap-3 items-center justify-center border-t border-gray-100">
              <button @click="downloadReceipt" 
                      class="w-full sm:w-auto flex-1 max-w-xs flex items-center justify-center gap-2 h-12 px-6 bg-blue-500 hover:bg-blue-600 text-white font-bold rounded-xl transition-all shadow-lg shadow-blue-200 active:scale-95">
                <span class="material-symbols-outlined">download</span>
                Tải hóa đơn
              </button>
              <router-link to="/" 
                           class="w-full sm:w-auto flex-1 max-w-xs flex items-center justify-center gap-2 h-12 px-6 bg-white hover:bg-gray-50 text-gray-900 font-bold rounded-xl border border-gray-200 transition-all active:scale-95">
                Về trang chủ
              </router-link>
            </div>
          </div>

          <!-- Help Link -->
          <div class="mt-8 text-center">
            <p class="text-sm text-gray-500">
              Cần hỗ trợ? 
              <router-link to="/help" class="text-blue-500 font-semibold hover:underline">Liên hệ hỗ trợ</router-link>
            </p>
          </div>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

// Mock data - replace with actual booking data from API
const bookingId = ref('#HS-8392-BLK')
const bookingEmail = ref('user@example.com')
const hotelId = ref('1')
const hotelName = ref('Khách sạn Grand Hà Nội')
const hotelLocation = ref('Hoàn Kiếm, Hà Nội, Việt Nam')
const hotelImage = ref('https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400')
const checkInDate = ref(new Date(2024, 7, 12))
const checkOutDate = ref(new Date(2024, 7, 16))
const guestCount = ref('2 Người lớn, 1 Trẻ em')
const roomType = ref('Phòng Superior King')
const roomView = ref('Hướng thành phố')
const totalAmount = ref(3100000)

// Confetti animation styles
const confettiStyles = ref({
  1: { left: '10%', animationDuration: '4s', animationDelay: '0s', backgroundColor: '#19a1e6' },
  2: { left: '25%', animationDuration: '6s', animationDelay: '2s', backgroundColor: '#f472b6' },
  3: { left: '40%', animationDuration: '5s', animationDelay: '1s', backgroundColor: '#fb7185' },
  4: { left: '60%', animationDuration: '4.5s', animationDelay: '3s', backgroundColor: '#19a1e6' },
  5: { left: '75%', animationDuration: '5.5s', animationDelay: '0.5s', backgroundColor: '#f472b6' },
  6: { left: '90%', animationDuration: '4s', animationDelay: '1.5s', backgroundColor: '#fb7185' },
  7: { left: '15%', animationDuration: '5s', animationDelay: '2.5s', backgroundColor: '#19a1e6' },
  8: { left: '85%', animationDuration: '4.5s', animationDelay: '1s', backgroundColor: '#f472b6' }
})

const formatDate = (date) => {
  return new Intl.DateTimeFormat('vi-VN', {
    weekday: 'short',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(date)
}

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND'
  }).format(amount)
}

const downloadReceipt = () => {
  // TODO: Implement PDF download
  alert('Tải hóa đơn...')
}

onMounted(() => {
  // TODO: Fetch booking data from API using route.params.id
  if (route.params.id) {
    bookingId.value = `#${route.params.id.toUpperCase()}`
  }
})
</script>

<style scoped>
@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-20px); }
}

@keyframes fall {
  0% { transform: translateY(-20px) rotate(0deg); opacity: 1; }
  100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
}

.animate-float {
  animation: float 6s ease-in-out infinite;
}

.confetti-piece {
  position: absolute;
  width: 12px;
  height: 12px;
  opacity: 0.8;
  border-radius: 2px;
  animation: fall 5s linear infinite;
}

.material-symbols-outlined {
  font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
}
</style>
