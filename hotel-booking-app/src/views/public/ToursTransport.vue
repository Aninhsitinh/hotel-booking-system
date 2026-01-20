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
    <main class="max-w-7xl mx-auto px-4 py-12">
      <div class="text-center mb-12">
        <span class="material-symbols-outlined text-6xl text-primary mb-4 block">luggage</span>
        <h1 class="text-5xl font-display font-bold mb-4">Tours & Transport</h1>
        <p class="text-xl text-secondary-text dark:text-gray-400">Explore the city with our curated experiences</p>
      </div>

      <!-- Services Tabs -->
      <div class="flex flex-wrap gap-3 mb-12 justify-center">
        <button v-for="tab in tabs" :key="tab.id" 
          @click="activeTab = tab.id"
          :class="[
            'px-6 py-3 rounded-full font-bold transition-all flex items-center gap-2',
            activeTab === tab.id 
              ? 'bg-primary text-white shadow-lg shadow-primary/20' 
              : 'bg-surface-accent dark:bg-white/5 hover:bg-primary/10'
          ]">
          <span class="material-symbols-outlined">{{ tab.icon }}</span>
          {{ tab.name }}
        </button>
      </div>

      <!-- Tours Section -->
      <div v-if="activeTab === 'tours'" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div v-for="tour in tours" :key="tour.id" 
          class="bg-surface-light dark:bg-surface-dark rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all group">
          <div class="aspect-[4/3] bg-cover bg-center relative" :style="`background-image: url('${tour.image}');`">
            <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-6">
              <div class="text-white">
                <h3 class="text-2xl font-bold mb-1">{{ tour.name }}</h3>
                <p class="text-sm opacity-90">{{ tour.duration }}</p>
              </div>
            </div>
            <div class="absolute top-4 right-4 bg-white/90 dark:bg-black/80 backdrop-blur-sm px-3 py-1 rounded-full">
              <span class="text-sm font-bold text-primary">${{ tour.price }}</span>
            </div>
          </div>
          <div class="p-6">
            <p class="text-sm text-secondary-text mb-4">{{ tour.description }}</p>
            <div class="flex items-center gap-2 mb-4 text-sm">
              <span class="material-symbols-outlined text-primary text-base">groups</span>
              <span>Max {{ tour.maxGuests }} guests</span>
            </div>
            <button class="w-full bg-primary text-white py-3 rounded-xl font-bold hover:bg-primary-dark transition-colors">
              Book Tour
            </button>
          </div>
        </div>
      </div>

      <!-- Transport Section -->
      <div v-if="activeTab === 'transport'" class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div v-for="vehicle in transport" :key="vehicle.id" 
          class="bg-surface-light dark:bg-surface-dark rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all">
          <div class="flex items-start gap-6">
            <div class="w-32 h-32 rounded-xl bg-cover bg-center flex-shrink-0" :style="`background-image: url('${vehicle.image}');`"></div>
            <div class="flex-1">
              <div class="flex justify-between items-start mb-3">
                <div>
                  <h3 class="text-xl font-bold mb-1">{{ vehicle.name }}</h3>
                  <p class="text-sm text-secondary-text">{{ vehicle.capacity }}</p>
                </div>
                <div class="text-right">
                  <p class="text-2xl font-bold text-primary">${{ vehicle.price }}</p>
                  <p class="text-xs text-secondary-text">{{ vehicle.pricing }}</p>
                </div>
              </div>
              <p class="text-sm text-secondary-text mb-4">{{ vehicle.description }}</p>
              <div class="flex gap-2 flex-wrap mb-4">
                <span v-for="feature in vehicle.features" :key="feature" 
                  class="bg-primary/10 text-primary text-xs px-3 py-1 rounded-full font-semibold">
                  {{ feature }}
                </span>
              </div>
              <button class="w-full bg-primary text-white py-2.5 rounded-xl font-bold hover:bg-primary-dark transition-colors">
                Reserve Vehicle
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Airport Transfer Section -->
      <div v-if="activeTab === 'airport'" class="max-w-3xl mx-auto">
        <div class="bg-surface-light dark:bg-surface-dark rounded-3xl p-8 shadow-2xl">
          <div class="text-center mb-8">
            <span class="material-symbols-outlined text-5xl text-primary mb-3 block">flight</span>
            <h2 class="text-3xl font-bold mb-2">Airport Transfer Service</h2>
            <p class="text-secondary-text">Comfortable and reliable airport pickup & drop-off</p>
          </div>

          <form @submit.prevent="bookTransfer" class="space-y-6">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-bold mb-2">Service Type</label>
                <select v-model="transferForm.type" 
                  class="w-full bg-surface-accent dark:bg-white/5 border-2 border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 focus:border-primary focus:ring-0">
                  <option value="pickup">Airport Pickup</option>
                  <option value="dropoff">Airport Drop-off</option>
                  <option value="both">Round Trip</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-bold mb-2">Vehicle Type</label>
                <select v-model="transferForm.vehicle" 
                  class="w-full bg-surface-accent dark:bg-white/5 border-2 border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 focus:border-primary focus:ring-0">
                  <option value="sedan">Sedan (1-3 pax) - $45</option>
                  <option value="suv">SUV (1-6 pax) - $65</option>
                  <option value="van">Van (1-10 pax) - $85</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-bold mb-2">Date</label>
                <input v-model="transferForm.date" type="date" 
                  class="w-full bg-surface-accent dark:bg-white/5 border-2 border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 focus:border-primary focus:ring-0" />
              </div>
              <div>
                <label class="block text-sm font-bold mb-2">Time</label>
                <input v-model="transferForm.time" type="time" 
                  class="w-full bg-surface-accent dark:bg-white/5 border-2 border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 focus:border-primary focus:ring-0" />
              </div>
            </div>
            <div>
              <label class="block text-sm font-bold mb-2">Flight Number (Optional)</label>
              <input v-model="transferForm.flight" type="text" placeholder="e.g. VN123" 
                class="w-full bg-surface-accent dark:bg-white/5 border-2 border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 focus:border-primary focus:ring-0" />
            </div>
            <button type="submit" 
              class="w-full bg-primary text-white py-4 rounded-xl font-bold text-lg hover:bg-primary-dark transition-colors shadow-lg shadow-primary/20">
              Book Airport Transfer
            </button>
          </form>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const activeTab = ref('tours')

const tabs = [
  { id: 'tours', name: 'City Tours', icon: 'explore' },
  { id: 'transport', name: 'Private Transport', icon: 'directions_car' },
  { id: 'airport', name: 'Airport Transfer', icon: 'flight' }
]

const tours = [
  {
    id: 1,
    name: 'Old Quarter Walking Tour',
    duration: '3 hours',
    price: 45,
    maxGuests: 8,
    description: 'Explore the historic streets, markets, and hidden gems of Hanoi\'s Old Quarter with a local guide.',
    image: 'https://images.unsplash.com/photo-1583416750470-965b2707b355?w=800'
  },
  {
    id: 2,
    name: 'Ha Long Bay Day Cruise',
    duration: 'Full day',
    price: 180,
    maxGuests: 20,
    description: 'Discover UNESCO World Heritage site with kayaking, swimming, and fresh seafood lunch.',
    image: 'https://images.unsplash.com/photo-1528127269322-539801943592?w=800'
  },
  {
    id: 3,
    name: 'Street Food Adventure',
    duration: '2.5 hours',
    price: 38,
    maxGuests: 10,
    description: 'Taste authentic Vietnamese cuisine at hidden local spots guided by a food expert.',
    image: 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=800'
  }
]

const transport = [
  {
    id: 1,
    name: 'Luxury Sedan',
    capacity: '1-3 passengers',
    price: 55,
    pricing: 'per hour',
    description: 'Mercedes E-Class or similar with professional chauffeur for business or leisure.',
    features: ['WiFi', 'Water', 'Leather Seats'],
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=300'
  },
  {
    id: 2,
    name: 'Premium SUV',
    capacity: '1-6 passengers',
    price: 75,
    pricing: 'per hour',
    description: 'Spacious and comfortable for families or groups exploring the city.',
    features: ['WiFi', 'Child Seats', 'Large Luggage'],
    image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=300'
  },
  {
    id: 3,
    name: 'Executive Van',
    capacity: '1-10 passengers',
    price: 95,
    pricing: 'per hour',
    description: 'Perfect for larger groups or corporate events with premium amenities.',
    features: ['WiFi', 'Refreshments', 'USB Charging'],
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=300'
  }
]

const transferForm = ref({
  type: 'pickup',
  vehicle: 'sedan',
  date: '',
  time: '',
  flight: ''
})

const bookTransfer = () => {
  alert('Airport transfer booking confirmed! You will receive details via email.')
}
</script>
