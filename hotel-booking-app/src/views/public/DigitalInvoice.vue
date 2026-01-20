<template>
  <div class="min-h-screen bg-background-light dark:bg-background-dark text-text-main dark:text-text-light">
    <header class="sticky top-0 z-50 w-full border-b border-primary/10 dark:border-white/10 bg-surface-light/90 dark:bg-surface-dark/90 backdrop-blur-md">
      <div class="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <router-link to="/" class="flex items-center gap-3">
          <div class="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <span class="material-symbols-outlined text-3xl">local_florist</span>
          </div>
          <span class="text-2xl font-display font-bold tracking-tight">RoseStay</span>
        </router-link>
        <router-link to="/" class="flex h-10 items-center justify-center rounded-full bg-primary px-6 text-sm font-bold text-white hover:bg-primary-dark transition-colors">Back to Home</router-link>
      </div>
    </header>

    <main class="max-w-7xl mx-auto px-4 py-12">
      <div class="text-center mb-12">
        <span class="material-symbols-outlined text-7xl text-blue-500 mb-4 block">receipt_long</span>
        <h1 class="text-6xl font-display font-bold mb-6">Digital Receipts</h1>
        <p class="text-xl text-secondary-text dark:text-gray-400">Access your booking history and invoices</p>
      </div>

      <!-- Filter Section -->
      <div class="bg-surface-light dark:bg-surface-dark rounded-2xl p-6 mb-8 shadow-lg">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label class="block text-sm font-bold mb-2">Date Range</label>
            <select v-model="filterRange" class="w-full bg-surface-accent dark:bg-white/5 border-2 border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 focus:border-primary focus:ring-0">
              <option value="all">All Time</option>
              <option value="30">Last 30 Days</option>
              <option value="90">Last 3 Months</option>
              <option value="365">Last Year</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-bold mb-2">Status</label>
            <select v-model="filterStatus" class="w-full bg-surface-accent dark:bg-white/5 border-2 border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 focus:border-primary focus:ring-0">
              <option value="all">All Status</option>
              <option value="paid">Paid</option>
              <option value="pending">Pending</option>
            </select>
          </div>
          <div class="flex items-end">
            <button @click="applyFilters" class="w-full bg-primary text-white py-3 rounded-xl font-bold hover:bg-primary-dark transition-colors">
              Apply Filters
            </button>
          </div>
        </div>
      </div>

      <!-- Bookings List -->
      <div class="space-y-4">
        <div v-for="booking in filteredBookings" :key="booking.id" class="bg-surface-light dark:bg-surface-dark rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all">
          <div class="p-6">
            <div class="flex flex-col md:flex-row justify-between gap-6">
              <div class="flex gap-6">
                <div class="w-32 h-32 rounded-xl bg-cover bg-center flex-shrink-0" :style="`background-image: url('${booking.image}');`"></div>
                <div>
                  <div class="flex items-center gap-3 mb-2">
                    <h3 class="text-2xl font-bold">{{ booking.hotelName }}</h3>
                    <span :class="[
                      'text-xs px-3 py-1 rounded-full font-bold',
                      booking.status === 'paid' ? 'bg-green-100 dark:bg-green-900/20 text-green-600 dark:text-green-400' : 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-600 dark:text-yellow-400'
                    ]">
                      {{ booking.status.toUpperCase() }}
                    </span>
                  </div>
                  <p class="text-secondary-text mb-2">{{ booking.roomType }}</p>
                  <div class="space-y-1 text-sm text-secondary-text">
                    <p><span class="font-semibold">Booking ID:</span> {{ booking.id }}</p>
                    <p><span class="font-semibold">Check-in:</span> {{ booking.checkin }}</p>
                    <p><span class="font-semibold">Check-out:</span> {{ booking.checkout }}</p>
                    <p><span class="font-semibold">Guests:</span> {{ booking.guests }} adults</p>
                  </div>
                </div>
              </div>
              <div class="flex flex-col justify-between items-end">
                <div class="text-right mb-4">
                  <p class="text-sm text-secondary-text mb-1">Total Amount</p>
                  <p class="text-3xl font-bold text-primary">${{ booking.total }}</p>
                </div>
                <div class="flex flex-wrap gap-2">
                  <button @click="viewInvoice(booking)" class="px-4 py-2 bg-primary text-white rounded-xl font-bold hover:bg-primary-dark transition-colors flex items-center gap-2">
                    <span class="material-symbols-outlined text-sm">visibility</span>
                    View
                  </button>
                  <button @click="downloadInvoice(booking)" class="px-4 py-2 bg-surface-accent dark:bg-white/5 rounded-xl font-bold hover:bg-primary/10 transition-colors flex items-center gap-2">
                    <span class="material-symbols-outlined text-sm">download</span>
                    PDF
                  </button>
                <button @click="printInvoice(booking)" class="px-4 py-2 bg-surface-accent dark:bg-white/5 rounded-xl font-bold hover:bg-primary/10 transition-colors flex items-center gap-2">
                    <span class="material-symbols-outlined text-sm">print</span>
                    Print
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div v-if="filteredBookings.length === 0" class="text-center py-20">
        <span class="material-symbols-outlined text-6xl text-gray-300 dark:text-gray-600 mb-4 block">receipt</span>
        <p class="text-xl text-secondary-text">No bookings found</p>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const filterRange = ref('all')
const filterStatus = ref('all')

const bookings = ref([
  {
    id: 'RS-2026-001',
    hotelName: 'RoseStay Hanoi',
    roomType: 'Deluxe King Room',
    checkin: 'Jan 15, 2026',
    checkout: 'Jan 18, 2026',
    guests: 2,
    total: 450,
    status: 'paid',
    image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=300'
  },
  {
    id: 'RS-2026-002',
    hotelName: 'RoseStay Da Nang',
    roomType: 'Ocean View Suite',
    checkin: 'Feb 10, 2026',
    checkout: 'Feb 14, 2026',
    guests: 2,
    total: 680,
    status: 'pending',
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=300'
  },
  {
    id: 'RS-2025-098',
    hotelName: 'RoseStay Hoi An',
    roomType: 'Heritage Room',
    checkin: 'Dec 20, 2025',
    checkout: 'Dec 23, 2025',
    guests: 2,
    total: 390,
    status: 'paid',
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=300'
  },
  {
    id: 'RS-2025-087',
    hotelName: 'RoseStay Saigon',
    roomType: 'Executive Suite',
    checkin: 'Nov 5, 2025',
    checkout: 'Nov 8, 2025',
    guests: 1,
    total: 520,
    status: 'paid',
    image: 'https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?w=300'
  }
])

const filteredBookings = computed(() => {
  let result = bookings.value
  if (filterStatus.value !== 'all') {
    result = result.filter(b => b.status === filterStatus.value)
  }
  return result
})

const applyFilters = () => {
  // Filters are applied reactively
  alert('Filters applied!')
}

const viewInvoice = (booking) => {
  alert(`Viewing invoice for booking ${booking.id}`)
}

const downloadInvoice = (booking) => {
  alert(`Downloading PDF invoice for booking ${booking.id}...`)
}

const printInvoice = (booking) => {
  alert(`Printing invoice for booking ${booking.id}...`)
  window.print()
}
</script>
