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
        <router-link to="/" class="flex h-10 items-center justify-center rounded-full bg-primary px-6 text-sm font-bold text-white hover:bg-primary-dark transition-colors">
          Back to Home
        </router-link>
      </div>
    </header>

    <!-- Main Content -->
    <main>
      <!-- Hero -->
      <section class="relative overflow-hidden bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 py-20">
        <div class="max-w-7xl mx-auto px-4 text-center">
          <span class="material-symbols-outlined text-7xl text-amber-500 mb-4 block">concierge</span>
          <h1 class="text-6xl font-display font-bold mb-6">Concierge Services</h1>
          <p class="text-xl text-secondary-text dark:text-gray-400 max-w-2xl mx-auto">
            Your personal assistant for an exceptional stay
          </p>
        </div>
      </section>

      <!-- Services Grid -->
      <section class="max-w-7xl mx-auto px-4 py-20">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          <div v-for="service in services" :key="service.id" 
            @click="openServiceModal(service)"
            class="bg-surface-light dark:bg-surface-dark rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all cursor-pointer group">
            <div :class="`flex items-center justify-center h-16 w-16 rounded-full ${service.bgColor} ${service.textColor} mb-6 group-hover:scale-110 transition-transform`">
              <span class="material-symbols-outlined text-3xl">{{ service.icon }}</span>
            </div>
            <h3 class="text-2xl font-bold mb-3">{{ service.title }}</h3>
            <p class="text-secondary-text dark:text-gray-400 mb-4">{{ service.description }}</p>
            <span class="inline-flex items-center gap-2 text-primary font-bold group-hover:gap-3 transition-all">
              Request Service
              <span class="material-symbols-outlined text-sm">arrow_forward</span>
            </span>
          </div>
        </div>

        <!-- Featured Service Form -->
        <div class="bg-gradient-to-r from-primary/10 to-blush/10 dark:from-primary/20 dark:to-blush/20 rounded-3xl p-12">
          <div class="max-w-3xl mx-auto">
            <h2 class="text-3xl font-bold mb-6 text-center">Restaurant Reservation</h2>
            <form @submit.prevent="submitRequest" class="space-y-6">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label class="block text-sm font-bold mb-2">Restaurant Name</label>
                  <input v-model="form.restaurant" type="text" placeholder="e.g. La Mesa Fine Dining" 
                    class="w-full bg-white dark:bg-surface-dark border-2 border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 focus:border-primary focus:ring-0 transition-colors" />
                </div>
                <div>
                  <label class="block text-sm font-bold mb-2">Number of Guests</label>
                  <select v-model="form.guests" 
                    class="w-full bg-white dark:bg-surface-dark border-2 border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 focus:border-primary focus:ring-0 transition-colors">
                    <option value="">Select</option>
                    <option v-for="n in 10" :key="n" :value="n">{{ n }} {{ n === 1 ? 'guest' : 'guests' }}</option>
                  </select>
                </div>
                <div>
                  <label class="block text-sm font-bold mb-2">Date</label>
                  <input v-model="form.date" type="date" 
                    class="w-full bg-white dark:bg-surface-dark border-2 border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 focus:border-primary focus:ring-0 transition-colors" />
                </div>
                <div>
                  <label class="block text-sm font-bold mb-2">Time</label>
                  <input v-model="form.time" type="time" 
                    class="w-full bg-white dark:bg-surface-dark border-2 border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 focus:border-primary focus:ring-0 transition-colors" />
                </div>
              </div>
              <div>
                <label class="block text-sm font-bold mb-2">Special Requests (Optional)</label>
                <textarea v-model="form.notes" rows="3" placeholder="Allergies, seating preferences, etc." 
                  class="w-full bg-white dark:bg-surface-dark border-2 border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 focus:border-primary focus:ring-0 transition-colors"></textarea>
              </div>
              <button type="submit" 
                class="w-full bg-primary text-white py-4 rounded-xl font-bold text-lg hover:bg-primary-dark transition-colors shadow-lg shadow-primary/20 flex items-center justify-center gap-2">
                <span class="material-symbols-outlined">check_circle</span>
                Submit Request
              </button>
            </form>
          </div>
        </div>
      </section>

      <!-- 24/7 Support -->
      <section class="bg-surface-accent/30 dark:bg-surface-dark/30 py-20">
        <div class="max-w-5xl mx-auto px-4 text-center">
          <h2 class="text-4xl font-display font-bold mb-6">24/7 Personal Assistance</h2>
          <p class="text-xl text-secondary-text dark:text-gray-400 mb-12">
            Our dedicated concierge team is always here to help make your stay unforgettable
          </p>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div class="bg-surface-light dark:bg-surface-dark rounded-2xl p-6">
              <span class="material-symbols-outlined text-5xl text-primary mb-4 block">phone</span>
              <h3 class="font-bold text-lg mb-2">Call Us</h3>
              <p class="text-secondary-text">+84 123 456 789</p>
            </div>
            <div class="bg-surface-light dark:bg-surface-dark rounded-2xl p-6">
              <span class="material-symbols-outlined text-5xl text-primary mb-4 block">mail</span>
              <h3 class="font-bold text-lg mb-2">Email Us</h3>
              <p class="text-secondary-text">concierge@rosestay.com</p>
            </div>
            <div class="bg-surface-light dark:bg-surface-dark rounded-2xl p-6">
              <span class="material-symbols-outlined text-5xl text-primary mb-4 block">chat</span>
              <h3 class="font-bold text-lg mb-2">Live Chat</h3>
              <p class="text-secondary-text">Available in app</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const form = ref({
  restaurant: '',
  guests: '',
  date: '',
  time: '',
  notes: ''
})

const services = ref([
  {
    id: 1,
    icon: 'restaurant',
    title: 'Restaurant Reservations',
    description: 'Book tables at the finest restaurants in town',
    bgColor: 'bg-amber-50 dark:bg-amber-900/20',
    textColor: 'text-amber-500'
  },
  {
    id: 2,
    icon: 'confirmation_number',
    title: 'Event Tickets',
    description: 'Secure tickets for concerts, shows, and sporting events',
    bgColor: 'bg-purple-50 dark:bg-purple-900/20',
    textColor: 'text-purple-500'
  },
  {
    id: 3,
    icon: 'shopping_bag',
    title: 'Personal Shopping',
    description: 'Expert assistance with your shopping needs',
    bgColor: 'bg-pink-50 dark:bg-pink-900/20',
    textColor: 'text-pink-500'
  },
  {
    id: 4,
    icon: 'local_florist',
    title: 'Flower Arrangements',
    description: 'Beautiful bouquets for any occasion',
    bgColor: 'bg-rose-50 dark:bg-rose-900/20',
    textColor: 'text-rose-500'
  },
  {
    id: 5,
    icon: 'celebration',
    title: 'Special Occasions',
    description: 'Plan birthdays, anniversaries, and celebrations',
    bgColor: 'bg-blue-50 dark:bg-blue-900/20',
    textColor: 'text-blue-500'
  },
  {
    id: 6,
    icon: 'explore',
    title: 'Local Experiences',
    description: 'Discover hidden gems and authentic local spots',
    bgColor: 'bg-green-50 dark:bg-green-900/20',
    textColor: 'text-green-500'
  }
])

const openServiceModal = (service) => {
  alert(`${service.title} service selected. Our concierge team will contact you shortly.`)
}

const submitRequest = () => {
  if (!form.value.restaurant || !form.value.guests || !form.value.date || !form.value.time) {
    alert('Please fill in all required fields')
    return
  }
  alert('Reservation request submitted! Our concierge will confirm shortly.')
  form.value = { restaurant: '', guests: '', date: '', time: '', notes: '' }
}
</script>
