<template>
  <div class="bg-background-light dark:bg-background-dark text-text-main dark:text-text-light font-body antialiased transition-colors duration-300">
      <div class="relative flex min-h-screen w-full flex-col overflow-x-hidden">
      <!-- Header -->
      <header class="sticky top-0 z-50 w-full border-b border-primary/10 dark:border-white/10 bg-surface-light/80 dark:bg-surface-dark/90 backdrop-blur-md transition-all">
        <div class="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div class="flex items-center gap-3">
            <div class="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary dark:text-primary-light">
              <span class="material-symbols-outlined text-3xl">local_florist</span>
            </div>
            <router-link to="/" class="text-2xl font-display font-bold tracking-tight text-text-main dark:text-white">RoseStay</router-link>
          </div>
          <nav class="hidden md:flex items-center gap-8">
            <router-link to="/search" class="text-sm font-semibold text-secondary hover:text-primary dark:text-gray-300 dark:hover:text-white transition-colors">Destinations</router-link>
            <router-link to="/offers" class="text-sm font-semibold text-secondary hover:text-primary dark:text-gray-300 dark:hover:text-white transition-colors">Offers</router-link>
            <router-link to="/concierge" class="text-sm font-semibold text-secondary hover:text-primary dark:text-gray-300 dark:hover:text-white transition-colors">Concierge</router-link>
          </nav>
          <div class="flex items-center gap-3">
            <!-- Language Switcher -->
            <div class="relative hidden sm:flex items-center gap-1 bg-surface-accent/50 dark:bg-white/5 rounded-full p-1 border border-primary/10 dark:border-white/10">
              <button 
                @click="switchLanguage('vi')"
                :class="[
                  'px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300',
                  currentLanguage === 'vi' 
                    ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                    : 'text-secondary dark:text-gray-400 hover:text-primary hover:bg-primary/5'
                ]"
              >
                🇻🇳 Tiếng Việt
              </button>
              <button 
                @click="switchLanguage('en')"
                :class="[
                  'px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300',
                  currentLanguage === 'en' 
                    ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                    : 'text-secondary dark:text-gray-400 hover:text-primary hover:bg-primary/5'
                ]"
              >
                🇬🇧 English
              </button>
            </div>
            
            <router-link v-if="!authStore.isAuthenticated" to="/login" class="hidden sm:flex h-10 items-center justify-center rounded-full bg-surface-accent px-5 text-sm font-bold text-primary transition-colors hover:bg-primary/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10">
              Log In
            </router-link>
            <router-link v-else to="/profile" class="hidden sm:flex h-10 items-center justify-center rounded-full bg-surface-accent px-5 text-sm font-bold text-primary transition-colors hover:bg-primary/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10">
              Profile
            </router-link>
            <router-link to="/search" class="flex h-10 items-center justify-center rounded-full bg-primary px-6 text-sm font-bold text-white shadow-lg shadow-primary/20 transition-all hover:bg-primary-dark hover:shadow-primary/30 active:scale-95">
              Book Now
            </router-link>
          </div>
        </div>
      </header>

      <!-- Main Content -->
      <main class="flex-grow">
        <!-- Hero Section -->
        <section class="relative mx-auto mt-6 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div class="relative overflow-hidden rounded-3xl bg-gray-900 shadow-xl shadow-primary/5">
            <div class="absolute inset-0">
              <img 
                alt="Soft pink sunset over a calm ocean with a luxurious balcony view" 
                class="h-full w-full object-cover opacity-90" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB9NINjIsz4NaaSEpEC5C--jSbu2hrsS4iWCjPLFDsAAne5YxwhyXgdD7kvutno9jw-1WnrqjZn54MZVT4cj0aWMXuNUO-zNZjbmr2dYJEGY4ilM-qjuJlo4mdVPvRBSLTxSH_D_WeUszSPzzcv6Q4vjt2G8Sri8SFoUOu342elJdvdih8YN1UOusaeu_FU5UgIZKT3rUMSAfw4iQ9tRInejwoswO1ELrnn564CoNbhnBq_lmmzr932d-go0uhHa777fbVIvt6oEnTN"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-[#2d1b1e]/60 via-transparent to-transparent"></div>
            </div>
            <div class="relative z-10 flex min-h-[600px] flex-col items-center justify-center px-4 py-20 text-center">
              <span class="mb-6 inline-flex items-center rounded-full bg-surface-light/30 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-white backdrop-blur-md border border-white/20">
                <span class="mr-2 material-symbols-outlined text-sm">favorite</span> Romance & Relaxation
              </span>
              <h1 class="mb-6 max-w-4xl font-display text-5xl font-medium tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl drop-shadow-sm">
               Find your <span class="italic text-primary-light">serenity.</span>
              </h1>
              <p class="mb-12 max-w-xl text-lg font-light text-white/90 sm:text-xl">
                Curated boutique hotels and resorts designed for comfort, elegance, and unforgettable moments.
              </p>
              
              <!-- Search Form -->
              <div class="w-full max-w-5xl rounded-3xl bg-surface-light/95 dark:bg-surface-dark/95 p-3 shadow-2xl shadow-primary/10 ring-1 ring-white/50 backdrop-blur-md">
                <form @submit.prevent="handleSearch" class="grid grid-cols-1 md:grid-cols-11 gap-3 items-end">
                  <!-- Destination -->
                  <div class="md:col-span-3 flex items-center gap-4 rounded-2xl bg-surface-accent/50 dark:bg-white/5 px-6 py-4 transition-colors hover:bg-surface-accent">
                    <span class="material-symbols-outlined text-primary text-2xl">location_on</span>
                    <div class="flex flex-col w-full">
                      <label class="text-xs font-bold text-secondary dark:text-gray-400 uppercase tracking-wide">DESTINATION</label>
                      <input v-model="searchForm.destination" class="w-full border-none bg-transparent p-0 text-text-main dark:text-white placeholder-secondary/50 focus:ring-0 sm:text-base font-medium font-display" placeholder="Where do you want to go?" type="text"/>
                    </div>
                  </div>

                  <!-- Date Picker -->
                  <div class="md:col-span-4">
                    <DatePicker v-model="searchForm.dates" />
                  </div>

                  <!-- Guest Selector -->
                  <div class="md:col-span-2">
                    <GuestSelector v-model="searchForm.guests" />
                  </div>

                  <!-- Search Button -->
                  <div class="md:col-span-2">
                    <button class="w-full rounded-2xl bg-primary px-6 py-5 text-lg font-bold text-white shadow-xl shadow-primary/20 transition-all hover:bg-primary-dark hover:shadow-primary/40 md:py-[1.875rem]" type="submit">
                      <span class="material-symbols-outlined md:hidden">search</span>
                      <span class="hidden md:inline">Search</span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>

        <!-- Browse by Mood -->
        <section class="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div class="flex items-end justify-between mb-10">
            <div>
              <span class="block text-sm font-bold uppercase tracking-widest text-primary mb-2">Curated Collections</span>
              <h2 class="font-display text-3xl font-medium text-text-main dark:text-white sm:text-4xl">Browse by Mood</h2>
            </div>
            <a href="#" class="hidden sm:flex items-center gap-2 text-sm font-bold text-primary hover:text-primary-dark transition-colors">
              View all <span class="material-symbols-outlined text-sm">arrow_forward</span>
            </a>
          </div>
          <div class="flex gap-6 overflow-x-auto pb-8 hide-scrollbar snap-x">
            <router-link v-for="mood in moods" :key="mood.name" to="/search" class="group snap-center flex min-w-[180px] flex-col items-center justify-center gap-4 rounded-[2rem] bg-white border border-primary/5 p-8 text-center shadow-lg shadow-primary/5 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10 hover:border-primary/20 dark:bg-surface-dark dark:border-white/5">
              <div :class="`flex size-16 items-center justify-center rounded-full ${mood.bgColor} ${mood.textColor} group-hover:scale-110 transition-transform duration-300`">
                <span class="material-symbols-outlined text-3xl">{{ mood.icon }}</span>
              </div>
              <span class="font-display text-lg font-medium text-text-main dark:text-white">{{ mood.name }}</span>
            </router-link>
          </div>
        </section>

        <!-- Trending Destinations -->
        <section class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div class="mb-10 text-center">
            <span class="text-sm font-bold uppercase tracking-widest text-primary">Popular Choices</span>
            <h2 class="mt-2 font-display text-3xl font-medium text-text-main dark:text-white sm:text-4xl">Trending This Season</h2>
            <p class="mt-4 mx-auto max-w-2xl text-secondary dark:text-gray-400">Hand-picked destinations that are capturing hearts worldwide.</p>
          </div>
          <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <router-link v-for="destination in trendingDestinations" :key="destination.name" :to="'/hotels/' + destination.id" :class="destination.gridClass">
              <div class="absolute inset-0">
                <img :alt="destination.alt" class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" :src="destination.image"/>
                <div class="absolute inset-0 bg-gradient-to-t from-[#5c4044]/80 via-transparent to-transparent"></div>
              </div>
              <div v-if="destination.badge" class="absolute top-6 left-6 z-20">
                <span :class="destination.badgeClass">{{ destination.badge }}</span>
              </div>
              <div class="absolute bottom-0 left-0 p-10 w-full">
                <div class="flex justify-between items-end">
                  <div>
                    <h3 :class="destination.titleClass">{{ destination.name }}</h3>
                    <p :class="destination.priceClass">{{ destination.description }}</p>
                  </div>
                  <div v-if="destination.showArrow" class="hidden sm:block">
                    <div class="flex h-14 w-14 items-center justify-center rounded-full bg-white text-primary shadow-lg transition-all duration-300 group-hover:bg-primary group-hover:text-white">
                      <span class="material-symbols-outlined">arrow_outward</span>
                    </div>
                  </div>
                </div>
              </div>
            </router-link>
          </div>
        </section>

        <!-- Guest Services Section -->
        <section class="bg-surface-accent/30 dark:bg-surface-dark py-20">
          <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div class="mb-12 text-center">
              <span class="text-sm font-bold uppercase tracking-widest text-primary">Premium Services</span>
              <h2 class="mt-2 font-display text-4xl font-medium text-text-main dark:text-white">Enhance Your Stay</h2>
              <p class="mt-4 mx-auto max-w-2xl text-secondary dark:text-gray-400">
                Discover our exclusive services designed to make your experience unforgettable
              </p>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <!-- Room Service -->
              <router-link to="/room-service" class="group bg-white dark:bg-surface-dark rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 border border-primary/5 hover:border-primary/20">
                <div class="flex items-center justify-center h-16 w-16 rounded-full bg-amber-50 dark:bg-amber-900/20 text-amber-500 mb-4 group-hover:scale-110 transition-transform">
                  <span class="material-symbols-outlined text-3xl">restaurant_menu</span>
                </div>
                <h3 class="font-display text-xl font-bold text-text-main dark:text-white mb-2">Room Service</h3>
                <p class="text-sm text-secondary dark:text-gray-400">Order delicious meals and refreshments to your room 24/7</p>
              </router-link>

              <!-- Online Check-in -->
              <router-link to="/online-checkin" class="group bg-white dark:bg-surface-dark rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 border border-primary/5 hover:border-primary/20">
                <div class="flex items-center justify-center h-16 w-16 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-500 mb-4 group-hover:scale-110 transition-transform">
                  <span class="material-symbols-outlined text-3xl">fact_check</span>
                </div>
                <h3 class="font-display text-xl font-bold text-text-main dark:text-white mb-2">Online Check-in</h3>
                <p class="text-sm text-secondary dark:text-gray-400">Skip the queue with our easy online check-in process</p>
              </router-link>

              <!-- 360 Room Tour -->
              <router-link to="/room-360-tour" class="group bg-white dark:bg-surface-dark rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 border border-primary/5 hover:border-primary/20">
                <div class="flex items-center justify-center h-16 w-16 rounded-full bg-purple-50 dark:bg-purple-900/20 text-purple-500 mb-4 group-hover:scale-110 transition-transform">
                  <span class="material-symbols-outlined text-3xl">360</span>
                </div>
                <h3 class="font-display text-xl font-bold text-text-main dark:text-white mb-2">360° Virtual Tour</h3>
                <p class="text-sm text-secondary dark:text-gray-400">Explore our rooms with immersive virtual reality</p>
              </router-link>

              <!-- Transport & Tours -->
              <router-link to="/transport-tours" class="group bg-white dark:bg-surface-dark rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 border border-primary/5 hover:border-primary/20">
                <div class="flex items-center justify-center h-16 w-16 rounded-full bg-green-50 dark:bg-green-900/20 text-green-500 mb-4 group-hover:scale-110 transition-transform">
                  <span class="material-symbols-outlined text-3xl">tour</span>
                </div>
                <h3 class="font-display text-xl font-bold text-text-main dark:text-white mb-2">Tours & Transport</h3>
                <p class="text-sm text-secondary dark:text-gray-400">Book airport transfers and local tours seamlessly</p>
              </router-link>
            </div>
          </div>
        </section>

        <!-- Guest Features -->
        <section class="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div class="mb-12 text-center">
            <span class="text-sm font-bold uppercase tracking-widest text-primary">Member Benefits</span>
            <h2 class="mt-2 font-display text-4xl font-medium text-text-main dark:text-white">Exclusive Features</h2>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <!-- Loyalty Program -->
            <router-link to="/loyalty-rewards" class="group relative overflow-hidden bg-gradient-to-br from-primary/10 to-primary/5 dark:from-primary/20 dark:to-primary/5 rounded-3xl p-8 hover:shadow-2xl transition-all">
              <div class="absolute top-0 right-0 -mt-4 -mr-4 h-24 w-24 rounded-full bg-primary/10"></div>
              <div class="relative">
                <span class="material-symbols-outlined text-5xl text-primary mb-4">loyalty</span>
                <h3 class="font-display text-2xl font-bold text-text-main dark:text-white mb-3">Loyalty Rewards</h3>
                <p class="text-secondary dark:text-gray-400 mb-4">Earn points on every stay and unlock exclusive perks</p>
                <span class="inline-flex items-center gap-2 text-sm font-bold text-primary group-hover:gap-3 transition-all">
                  Learn more <span class="material-symbols-outlined text-sm">arrow_forward</span>
                </span>
              </div>
            </router-link>

            <!-- Reviews -->
            <router-link to="/reviews" class="group relative overflow-hidden bg-gradient-to-br from-amber-50 to-amber-100/50 dark:from-amber-900/20 dark:to-amber-900/5 rounded-3xl p-8 hover:shadow-2xl transition-all">
              <div class="absolute top-0 right-0 -mt-4 -mr-4 h-24 w-24 rounded-full bg-amber-100/50"></div>
              <div class="relative">
                <span class="material-symbols-outlined text-5xl text-amber-500 mb-4">rate_review</span>
                <h3 class="font-display text-2xl font-bold text-text-main dark:text-white mb-3">Guest Reviews</h3>
                <p class="text-secondary dark:text-gray-400 mb-4">Share your experience and read authentic guest stories</p>
                <span class="inline-flex items-center gap-2 text-sm font-bold text-amber-600 group-hover:gap-3 transition-all">
                  View reviews <span class="material-symbols-outlined text-sm">arrow_forward</span>
                </span>
              </div>
            </router-link>

            <!-- Digital Invoice -->
            <router-link to="/digital-invoice" class="group relative overflow-hidden bg-gradient-to-br from-blue-50 to-blue-100/50 dark:from-blue-900/20 dark:to-blue-900/5 rounded-3xl p-8 hover:shadow-2xl transition-all">
              <div class="absolute top-0 right-0 -mt-4 -mr-4 h-24 w-24 rounded-full bg-blue-100/50"></div>
              <div class="relative">
                <span class="material-symbols-outlined text-5xl text-blue-500 mb-4">receipt_long</span>
                <h3 class="font-display text-2xl font-bold text-text-main dark:text-white mb-3">Digital Receipts</h3>
                <p class="text-secondary dark:text-gray-400 mb-4">Access and download your invoices anytime, anywhere</p>
                <span class="inline-flex items-center gap-2 text-sm font-bold text-blue-600 group-hover:gap-3 transition-all">
                  Manage invoices <span class="material-symbols-outlined text-sm">arrow_forward</span>
                </span>
              </div>
            </router-link>
          </div>
        </section>

        <!-- Quick Access Bar -->
        <section class="bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 dark:from-primary/20 dark:via-primary/10 dark:to-primary/20 py-12">
          <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div class="flex flex-wrap items-center justify-between gap-6">
              <div class="flex items-center gap-4">
                <span class="material-symbols-outlined text-4xl text-primary">support_agent</span>
                <div>
                  <h3 class="font-display text-xl font-bold text-text-main dark:text-white">Need Assistance?</h3>
                  <p class="text-sm text-secondary dark:text-gray-400">Our support team is available 24/7</p>
                </div>
              </div>
              <div class="flex flex-wrap gap-4">
                <router-link to="/help" class="px-6 py-3 bg-white dark:bg-surface-dark rounded-xl text-sm font-bold text-text-main dark:text-white hover:bg-primary hover:text-white transition-all shadow-md">
                  Help Center
                </router-link>
                <router-link to="/special-requests" class="px-6 py-3 bg-primary rounded-xl text-sm font-bold text-white hover:bg-primary-dark transition-all shadow-md">
                  Special Requests
                </router-link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <!-- Footer -->
      <footer class="border-t border-primary/10 bg-white dark:border-white/5 dark:bg-background-dark">
        <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div class="grid grid-cols-2 gap-10 md:grid-cols-4 lg:grid-cols-5">
            <div class="col-span-2 lg:col-span-2 pr-8">
              <div class="flex items-center gap-2 text-primary dark:text-primary-light mb-6">
                <span class="material-symbols-outlined text-3xl">local_florist</span>
                <span class="text-2xl font-display font-bold text-text-main dark:text-white">RoseStay</span>
              </div>
              <p class="text-base leading-relaxed text-secondary dark:text-gray-400">
                Making luxury travel accessible, one extraordinary stay at a time. Verified reviews, best price guarantee, and 24/7 support for your peace of mind.
              </p>
            </div>
            <div>
              <h3 class="text-sm font-bold uppercase tracking-wider text-text-main dark:text-white">Company</h3>
              <ul class="mt-6 space-y-4">
                <li><a href="#" class="text-sm text-secondary hover:text-primary dark:text-gray-400 dark:hover:text-white transition-colors">Our Story</a></li>
                <li><a href="#" class="text-sm text-secondary hover:text-primary dark:text-gray-400 dark:hover:text-white transition-colors">Careers</a></li>
              </ul>
            </div>
            <div>
              <h3 class="text-sm font-bold uppercase tracking-wider text-text-main dark:text-white">Support</h3>
              <ul class="mt-6 space-y-4">
                <li><a href="#" class="text-sm text-secondary hover:text-primary dark:text-gray-400 dark:hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" class="text-sm text-secondary hover:text-primary dark:text-gray-400 dark:hover:text-white transition-colors">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          <div class="mt-16 border-t border-primary/10 pt-8 dark:border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
            <p class="text-center text-sm text-secondary/60 dark:text-gray-500">© 2024 RoseStay Inc. All rights reserved.</p>
            <router-link v-if="authStore.isAdmin" to="/admin/dashboard" class="flex items-center gap-2 px-4 py-2 bg-primary/10 hover:bg-primary/20 text-primary rounded-lg text-sm font-bold transition-colors">
              <span class="material-symbols-outlined text-lg">dashboard</span>
              Admin Dashboard
            </router-link>
          </div>
        </div>
      </footer>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../../stores/auth'
import { useHotelStore } from '../../stores/hotel'
import { useLanguageStore } from '../../stores/language'
import DatePicker from '../../components/DatePicker.vue'
import GuestSelector from '../../components/GuestSelector.vue'

const router = useRouter()
const authStore = useAuthStore()
const hotelStore = useHotelStore()
const languageStore = useLanguageStore()

// Language switcher
const currentLanguage = ref(languageStore.currentLanguage)

const switchLanguage = (lang) => {
  if (currentLanguage.value !== lang) {
    currentLanguage.value = lang
    languageStore.setLanguage(lang)
    // Refresh page to apply language changes
    window.location.reload()
  }
}

// Initialize language on mount
onMounted(() => {
  currentLanguage.value = languageStore.currentLanguage
})

const searchForm = ref({
  destination: '',
  dates: {
    checkin: null,
    checkout: null
  },
  guests: {
    adults: 2,
    children: 0,
    rooms: 1
  }
})

const moods = [
  { name: 'Beach Resort', icon: 'beach_access', bgColor: 'bg-blue-50', textColor: 'text-blue-400 dark:bg-blue-900/20' },
  { name: 'Mountain', icon: 'landscape', bgColor: 'bg-emerald-50', textColor: 'text-emerald-500 dark:bg-emerald-900/20' },
  { name: 'Old Town', icon: 'temple_buddhist', bgColor: 'bg-amber-50', textColor: 'text-amber-400 dark:bg-amber-900/20' },
  { name: 'City Center', icon: 'location_city', bgColor: 'bg-gray-50', textColor: 'text-gray-500 dark:bg-gray-800' },
  { name: 'Island', icon: 'sailing', bgColor: 'bg-cyan-50', textColor: 'text-cyan-500 dark:bg-cyan-900/20' },
  { name: 'Heritage', icon: 'account_balance', bgColor: 'bg-rose-50', textColor: 'text-primary dark:bg-rose-900/20' }
]

const trendingDestinations = [
  {
    id: '1',
    name: 'Hạ Long Bay',
    description: 'Luxury cruise experiences from 180$/night',
    image: 'https://images.unsplash.com/photo-1528127269322-539801943592?w=1200',
    alt: 'Limestone karsts and emerald waters of Halong Bay, Vietnam',
    badge: 'UNESCO Heritage',
    badgeClass: 'rounded-full bg-white/90 px-4 py-2 text-xs font-bold uppercase tracking-wide text-text-main backdrop-blur-md shadow-sm',
    gridClass: 'group relative col-span-1 overflow-hidden rounded-[2rem] sm:col-span-2 lg:col-span-2 aspect-[16/10] lg:aspect-auto lg:h-[450px]',
    titleClass: 'font-display text-4xl font-medium text-white',
    priceClass: 'mt-2 text-primary-light font-light text-lg',
    showArrow: true
  },
  {
    id: '2',
    name: 'Phú Quốc Island',
    description: 'Beach resorts from 150$/night',
    image: 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=800',
    alt: 'Pristine beaches of Phu Quoc Island with turquoise water',
    gridClass: 'group relative overflow-hidden rounded-[2rem] aspect-[4/5] lg:h-[450px]',
    titleClass: 'font-display text-2xl font-medium text-white',
    priceClass: 'mt-1 text-sm text-primary-light',
    showArrow: false
  },
  {
    id: '3',
    name: 'Sa Pa Highlands',
    description: 'Mountain retreats from 100$/night',
    image: 'https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=800',
    alt: 'Terraced rice fields in Sapa mountains with morning mist',
    gridClass: 'group relative overflow-hidden rounded-[2rem] aspect-[4/5] lg:h-[450px]',
    titleClass: 'font-display text-2xl font-medium text-white',
    priceClass: 'mt-1 text-sm text-primary-light',
    showArrow: false
  },
  {
    id: '4',
    name: 'Hội An Ancient Town',
    description: 'Heritage hotels from 120$/night',
    image: 'https://images.unsplash.com/photo-1583416750470-965b2707b355?w=1200',
    alt: 'Lantern-lit streets of Hoi An ancient town at evening',
    badge: "Cultural Gem",
    badgeClass: 'rounded-full bg-accent px-4 py-2 text-xs font-bold uppercase tracking-wide text-text-main shadow-sm',
    gridClass: 'group relative col-span-1 overflow-hidden rounded-[2rem] sm:col-span-2 lg:col-span-2 aspect-[16/10] lg:aspect-auto lg:h-[450px]',
    titleClass: 'font-display text-4xl font-medium text-white',
    priceClass: 'mt-2 text-primary-light font-light text-lg',
    showArrow: true
  }
]

const handleSearch = () => {
  // Validate destination
  if (!searchForm.value.destination || searchForm.value.destination.trim() === '') {
    alert('Vui lòng nhập điểm đến')
    return
  }

  // Prepare query parameters
  const queryParams = {
    destination: searchForm.value.destination.trim()
  }
  
  // Add dates if selected
  if (searchForm.value.dates.checkin) {
    queryParams.checkin = searchForm.value.dates.checkin
  }
  if (searchForm.value.dates.checkout) {
    queryParams.checkout = searchForm.value.dates.checkout
  }
  
  // Add guest information
  if (searchForm.value.guests.adults) {
    queryParams.adults = searchForm.value.guests.adults
  }
  if (searchForm.value.guests.children) {
    queryParams.children = searchForm.value.guests.children
  }
  if (searchForm.value.guests.rooms) {
    queryParams.rooms = searchForm.value.guests.rooms
  }
  
  // Update store with search filters
  hotelStore.updateSearchFilters({
    destination: searchForm.value.destination,
    dates: searchForm.value.dates,
    guests: searchForm.value.guests
  })
  
  // Navigate to search page with query params
  router.push({
    path: '/search',
    query: queryParams
  })
}
</script>
