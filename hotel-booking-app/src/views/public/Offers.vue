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
      <!-- Hero Section -->
      <section class="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background-light to-blush/10 dark:from-primary/20 dark:via-background-dark dark:to-blush/20 py-20">
        <div class="max-w-7xl mx-auto px-4 text-center">
          <span class="material-symbols-outlined text-7xl text-primary mb-4 block">local_offer</span>
          <h1 class="text-6xl font-display font-bold mb-6">Exclusive Offers</h1>
          <p class="text-xl text-secondary-text dark:text-gray-400 max-w-2xl mx-auto">
            Discover amazing deals and packages crafted just for you
          </p>
        </div>
      </section>

      <!-- Featured Deal -->
      <section class="max-w-7xl mx-auto px-4 -mt-12">
        <div class="bg-gradient-to-r from-primary to-blush rounded-3xl overflow-hidden shadow-2xl">
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 p-12">
            <div class="text-white">
              <span class="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-bold inline-block mb-4">
                🔥 HOT DEAL
              </span>
              <h2 class="text-4xl font-display font-bold mb-4">Early Bird Special</h2>
              <p class="text-xl mb-6 text-white/90">Book 30 days in advance and save up to 40%</p>
              <ul class="space-y-3 mb-8">
                <li class="flex items-center gap-3">
                  <span class="material-symbols-outlined">check_circle</span>
                  Free room upgrade (subject to availability)
                </li>
                <li class="flex items-center gap-3">
                  <span class="material-symbols-outlined">check_circle</span>
                  Complimentary breakfast for 2
                </li>
                <li class="flex items-center gap-3">
                  <span class="material-symbols-outlined">check_circle</span>
                  Late check-out until 2PM
                </li>
              </ul>
              <router-link to="/search" class="inline-flex items-center gap-2 bg-white text-primary px-8 py-4 rounded-full font-bold text-lg hover:bg-white/90 transition-colors shadow-lg">
                Book Now
                <span class="material-symbols-outlined">arrow_forward</span>
              </router-link>
            </div>
            <div class="flex items-center justify-center">
              <div class="text-center bg-white/10 backdrop-blur-sm rounded-2xl p-8">
                <div class="text-6xl font-bold text-white mb-2">40%</div>
                <div class="text-2xl text-white/90">OFF</div>
                <div class="mt-4 text-sm text-white/80">Valid until Dec 31, 2026</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Deals Grid -->
      <section class="max-w-7xl mx-auto px-4 py-20">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div v-for="offer in offers" :key="offer.id" class="bg-surface-light dark:bg-surface-dark rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all group">
            <div class="aspect-[4/3] bg-cover bg-center relative" :style="`background-image: url('${offer.image}');`">
              <div class="absolute top-4 right-4 bg-primary text-white px-4 py-2 rounded-full font-bold text-sm">
                {{ offer.discount }}
              </div>
              <div v-if="offer.badge" class="absolute top-4 left-4 bg-white/90 dark:bg-black/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold">
                {{ offer.badge }}
              </div>
            </div>
            <div class="p-6">
              <h3 class="text-2xl font-bold mb-2">{{ offer.title }}</h3>
              <p class="text-secondary-text dark:text-gray-400 mb-4">{{ offer.description }}</p>
              <div class="flex justify-between items-center mb-4">
                <div>
                  <span class="text-2xl font-bold text-primary">${{ offer.price }}</span>
                  <span class="text-sm text-secondary-text line-through ml-2">${{ offer.originalPrice }}</span>
                </div>
                <span class="text-xs text-secondary-text">per night</span>
              </div>
              <router-link to="/search" class="w-full bg-primary text-white py-3 rounded-xl font-bold hover:bg-primary-dark transition-colors flex items-center justify-center gap-2">
                View Details
                <span class="material-symbols-outlined text-sm">arrow_forward</span>
              </router-link>
            </div>
          </div>
        </div>
      </section>

      <!-- Packages Section -->
      <section class="bg-surface-accent/30 dark:bg-surface-dark/30 py-20">
        <div class="max-w-7xl mx-auto px-4">
          <div class="text-center mb-12">
            <h2 class="text-4xl font-display font-bold mb-4">Special Packages</h2>
            <p class="text-xl text-secondary-text dark:text-gray-400">Curated experiences for every occasion</p>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div v-for="pkg in packages" :key="pkg.id" class="bg-surface-light dark:bg-surface-dark rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all">
              <div class="flex items-start gap-4 mb-6">
                <div :class="`flex items-center justify-center h-16 w-16 rounded-full ${pkg.iconBg} ${pkg.iconColor}`">
                  <span class="material-symbols-outlined text-3xl">{{ pkg.icon }}</span>
                </div>
                <div>
                  <h3 class="text-2xl font-bold mb-2">{{ pkg.title }}</h3>
                  <p class="text-secondary-text dark:text-gray-400">{{ pkg.subtitle }}</p>
                </div>
              </div>
              <ul class="space-y-3 mb-6">
                <li v-for="(feature, index) in pkg.features" :key="index" class="flex items-start gap-2">
                  <span class="material-symbols-outlined text-primary text-sm mt-1">check_circle</span>
                  <span class="text-sm">{{ feature }}</span>
                </li>
              </ul>
              <div class="flex justify-between items-center">
                <div>
                  <span class="text-2xl font-bold text-primary">${{ pkg.price }}</span>
                  <span class="text-sm text-secondary-text ml-2">{{ pkg.duration }}</span>
                </div>
                <button class="bg-primary text-white px-6 py-2 rounded-full font-bold hover:bg-primary-dark transition-colors">
                  Book Package
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const offers = ref([
  {
    id: 1,
    title: 'Weekend Getaway',
    description: 'Perfect for a short escape from the city',
    discount: '-25%',
    price: 120,
    originalPrice: 160,
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800',
    badge: 'Popular'
  },
  {
    id: 2,
    title: 'Last Minute Deal',
    description: 'Book today for tomorrow and save big',
    discount: '-35%',
    price: 95,
    originalPrice: 146,
    image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800'
  },
  {
    id: 3,
    title: 'Extended Stay',
    description: 'Stay 7 nights or more with exclusive discount',
    discount: '-30%',
    price: 105,
    originalPrice: 150,
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800',
    badge: 'Best Value'
  }
])

const packages = ref([
  {
    id: 1,
    title: 'Romantic Escape',
    subtitle: 'Perfect for couples',
    icon: 'favorite',
    iconBg: 'bg-rose-50 dark:bg-rose-900/20',
    iconColor: 'text-rose-500',
    price: 299,
    duration: '2 nights',
    features: [
      'Champagne & chocolate on arrival',
      'Couples spa treatment',
      'Candlelit dinner for two',
      'Late check-out',
      'Rose petal turndown service'
    ]
  },
  {
    id: 2,
    title: 'Family Fun',
    subtitle: 'Great for families',
    icon: 'family_restroom',
    iconBg: 'bg-blue-50 dark:bg-blue-900/20',
    iconColor: 'text-blue-500',
    price: 399,
    duration: '3 nights',
    features: [
      'Connecting rooms available',
      'Kids eat free at restaurant',
      'Water park access',
      'Babysitting service',
      'Welcome gift for kids'
    ]
  },
  {
    id: 3,
    title: 'Business Traveler',
    subtitle: 'Designed for professionals',
    icon: 'business_center',
    iconBg: 'bg-gray-50 dark:bg-gray-800',
    iconColor: 'text-gray-600',
    price: 199,
    duration: 'per night',
    features: [
      'Executive lounge access',
      'High-speed WiFi',
      'Meeting room hours included',
      'Express laundry service',
      'Airport transfer'
    ]
  },
  {
    id: 4,
    title: 'Wellness Retreat',
    subtitle: 'Rejuvenate mind & body',
    icon: 'spa',
    iconBg: 'bg-green-50 dark:bg-green-900/20',
    iconColor: 'text-green-500',
    price: 449,
    duration: '4 nights',
    features: [
      'Daily yoga sessions',
      'Spa treatments package',
      'Healthy meal plan',
      'Meditation classes',
      'Wellness consultation'
    ]
  }
])
</script>
