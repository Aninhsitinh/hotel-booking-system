<template>
  <div class="min-h-screen bg-background-light dark:bg-background-dark text-text-main dark:text-text-light">
    <!-- Header -->
    <header class="sticky top-0 z-50 w-full border-b border-primary/10 dark:border-white/10 bg-surface-light/90 dark:bg-surface-dark/90 backdrop-blur-md">
      <div class="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <router-link to="/" class="flex items-center gap-3">
          <div class="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <span class="material-symbols-outlined text-3xl">local_florist</span>
          </div>
          <span class="text-2xl font-display font-bold tracking-tight">RoseStay</span>
        </router-link>
        <router-link to="/search" class="flex h-10 items-center justify-center rounded-full bg-primary px-6 text-sm font-bold text-white hover:bg-primary-dark transition-colors">
          Back to Search
        </router-link>
      </div>
    </header>

    <!-- Main Content -->
    <main class="max-w-5xl mx-auto px-4 py-12">
      <div class="text-center mb-12">
        <span class="material-symbols-outlined text-6xl text-primary mb-4 block">qr_code_scanner</span>
        <h1 class="text-5xl font-display font-bold mb-4">Online Check-In</h1>
        <p class="text-xl text-secondary-text dark:text-gray-400">Skip the queue and check-in from anywhere</p>
      </div>

      <!-- Check-in Form -->
      <div class="bg-surface-light dark:bg-surface-dark rounded-3xl p-8 shadow-2xl max-w-2xl mx-auto">
        <div class="mb-8">
          <div class="flex items-center justify-between mb-6">
            <h2 class="text-2xl font-bold">Guest Information</h2>
            <div class="bg-primary/10 px-4 py-2 rounded-full">
              <span class="text-sm font-bold text-primary">Step 1 of 3</span>
            </div>
          </div>

          <!-- Progress Bar -->
          <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-8">
            <div class="bg-primary h-2 rounded-full transition-all" style="width: 33%"></div>
          </div>
        </div>

        <form @submit.prevent="handleSubmit" class="space-y-6">
          <!-- Booking Reference -->
          <div>
            <label class="block text-sm font-bold mb-2">Booking Reference Number</label>
            <input v-model="form.bookingRef" type="text" placeholder="e.g. RS-123456" 
              class="w-full bg-surface-accent dark:bg-white/5 border-2 border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 focus:border-primary focus:ring-0 transition-colors" />
          </div>

          <!-- Email -->
          <div>
            <label class="block text-sm font-bold mb-2">Email Address</label>
            <input v-model="form.email" type="email" placeholder="your.email@example.com" 
              class="w-full bg-surface-accent dark:bg-white/5 border-2 border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 focus:border-primary focus:ring-0 transition-colors" />
          </div>

          <!-- Phone -->
          <div>
            <label class="block text-sm font-bold mb-2">Phone Number</label>
            <input v-model="form.phone" type="tel" placeholder="+1 (555) 000-0000" 
              class="w-full bg-surface-accent dark:bg-white/5 border-2 border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 focus:border-primary focus:ring-0 transition-colors" />
          </div>

          <!-- Estimated Arrival Time -->
          <div>
            <label class="block text-sm font-bold mb-2">Estimated Arrival Time</label>
            <select v-model="form.arrivalTime" 
              class="w-full bg-surface-accent dark:bg-white/5 border-2 border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 focus:border-primary focus:ring-0 transition-colors">
              <option value="">Select time</option>
              <option value="morning">Morning (6:00 AM - 12:00 PM)</option>
              <option value="afternoon">Afternoon (12:00 PM - 6:00 PM)</option>
              <option value="evening">Evening (6:00 PM - 12:00 AM)</option>
              <option value="late">Late Night (After 12:00 AM)</option>
            </select>
          </div>

          <!-- Special Requests -->
          <div>
            <label class="block text-sm font-bold mb-2">Special Requests (Optional)</label>
            <textarea v-model="form.requests" rows="4" placeholder="E.g., high floor, specific view..." 
              class="w-full bg-surface-accent dark:bg-white/5 border-2 border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 focus:border-primary focus:ring-0 transition-colors"></textarea>
          </div>

          <!-- Submit Button -->
          <button type="submit" 
            class="w-full bg-primary text-white py-4 rounded-xl font-bold text-lg hover:bg-primary-dark transition-colors shadow-lg shadow-primary/20 flex items-center justify-center gap-2">
            <span class="material-symbols-outlined">check_circle</span>
            Continue to Payment
          </button>
        </form>
      </div>

      <!-- Benefits -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
        <div class="text-center">
          <div class="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <span class="material-symbols-outlined text-3xl text-primary">schedule</span>
          </div>
          <h3 class="font-bold mb-2">Save Time</h3>
          <p class="text-sm text-secondary-text">Skip the front desk queue</p>
        </div>
        <div class="text-center">
          <div class="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <span class="material-symbols-outlined text-3xl text-primary">phone_iphone</span>
          </div>
          <h3 class="font-bold mb-2">Digital Key</h3>
          <p class="text-sm text-secondary-text">Access your room with your phone</p>
        </div>
        <div class="text-center">
          <div class="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <span class="material-symbols-outlined text-3xl text-primary">verified</span>
          </div>
          <h3 class="font-bold mb-2">Secure</h3>
          <p class="text-sm text-secondary-text">Encrypted and safe</p>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const form = ref({
  bookingRef: '',
  email: '',
  phone: '',
  arrivalTime: '',
  requests: ''
})

const handleSubmit = () => {
  // Validate form
  if (!form.value.bookingRef || !form.value.email || !form.value.phone) {
    alert('Please fill in all required fields')
    return
  }
  
  // Navigate to next step or confirmation
  alert('Check-in information received! You will receive your digital key via email.')
  router.push('/search')
}
</script>
