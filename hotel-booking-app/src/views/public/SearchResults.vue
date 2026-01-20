<template>
  <div class="bg-background-light dark:bg-background-dark text-main-text font-display antialiased min-h-screen flex flex-col">
    <!-- Header -->
    <header class="sticky top-0 z-50 bg-white/90 backdrop-blur-md dark:bg-background-dark/90 border-b border-primary/10 dark:border-gray-800 px-6 py-4 transition-colors duration-200">
      <div class="max-w-7xl mx-auto flex items-center justify-between gap-6">
        <div class="flex items-center gap-8">
          <router-link to="/" class="flex items-center gap-3 text-primary hover:opacity-80 transition-opacity">
            <div class="size-10 bg-primary text-white rounded-lg flex items-center justify-center shadow-lg shadow-primary/20">
              <span class="material-symbols-outlined text-2xl">local_florist</span>
            </div>
            <h2 class="text-main-text dark:text-white text-2xl font-bold tracking-tight">RoseStay</h2>
          </router-link>
          
          <!-- Simplified Search Bar -->
          <div class="hidden md:flex items-center h-12 bg-background-light dark:bg-gray-800 rounded-xl px-4 w-[360px] shadow-sm border border-primary/5">
            <span class="material-symbols-outlined text-secondary-text mr-2">search</span>
            <input v-model="searchQuery" @keyup.enter="handleSearch" class="bg-transparent border-none p-0 text-sm font-medium w-full focus:ring-0 text-main-text dark:text-white placeholder-secondary-text" type="text" placeholder="Search destination..."/>
            <button @click="handleSearch" class="ml-2 bg-primary text-white px-4 py-1.5 rounded-lg hover:bg-primary-hover transition-colors text-sm font-medium">
              Search
            </button>
          </div>
        </div>
        
        <div class="flex items-center gap-4">
          <router-link to="/" class="hidden sm:flex items-center gap-2 text-sm font-medium text-main-text dark:text-white hover:text-primary transition-colors">
            <span class="material-symbols-outlined text-lg">home</span>
            Home
          </router-link>
          <router-link v-if="authStore.isAuthenticated" to="/profile" class="hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg bg-background-light dark:bg-gray-800 text-sm font-medium text-main-text dark:text-white hover:bg-primary/10 transition-colors">
            <span class="material-symbols-outlined text-lg">person</span>
            My Account
          </router-link>
          <router-link v-else to="/login" class="hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg bg-background-light dark:bg-gray-800 text-sm font-medium text-main-text dark:text-white hover:bg-primary/10 transition-colors">
            Sign In
          </router-link>
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <main class="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 py-6 lg:py-10">

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <!-- Filters Sidebar -->
        <aside class="lg:col-span-3 lg:sticky lg:top-24 space-y-6">
          <!-- Map View -->
          <div class="bg-white dark:bg-gray-800 rounded-xl p-1 shadow-sm border border-primary/10 dark:border-gray-700 overflow-hidden group cursor-pointer relative">
            <div class="h-24 w-full bg-gray-200 relative overflow-hidden rounded-lg">
              <div class="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              <div class="absolute bottom-3 left-3 flex items-center gap-2 text-white">
                <span class="material-symbols-outlined text-lg">map</span>
                <span class="font-bold text-sm">View on map</span>
              </div>
            </div>
          </div>

          <!-- Price Range Filter -->
          <div class="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm border border-primary/10 dark:border-gray-700">
            <div class="flex justify-between items-center mb-4">
              <h3 class="font-bold text-main-text dark:text-white">Price Range</h3>
              <span class="text-xs font-medium text-secondary-text">per night</span>
            </div>
            <div class="text-sm text-secondary-text">
              ${{ priceRange.min }} - ${{ priceRange.max }}
            </div>
          </div>

          <!-- Star Rating Filter -->
          <div class="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm border border-primary/10 dark:border-gray-700">
            <h3 class="font-bold text-main-text dark:text-white mb-4">Star Rating</h3>
            <div class="flex flex-col gap-2">
              <label v-for="rating in starRatings" :key="rating.stars" class="flex items-center gap-3 cursor-pointer group">
                <div class="relative flex items-center">
                  <input v-model="selectedRatings" :value="rating.stars" class="peer appearance-none size-5 border-2 border-primary/30 rounded checked:bg-primary checked:border-primary transition-colors" type="checkbox"/>
                  <span class="material-symbols-outlined absolute inset-0 text-white opacity-0 peer-checked:opacity-100 text-base leading-none pt-0.5 pl-0.5">check</span>
                </div>
                <div class="flex text-yellow-500">
                  <span v-for="n in rating.stars" :key="n" class="material-symbols-outlined filled text-lg">star</span>
                </div>
                <span class="text-sm text-secondary-text ml-auto">{{ rating.count }}</span>
              </label>
            </div>
          </div>

          <!-- Amenities Filter -->
          <div class="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm border border-primary/10 dark:border-gray-700">
            <h3 class="font-bold text-main-text dark:text-white mb-4">Amenities</h3>
            <div class="space-y-3">
              <label v-for="amenity in amenities" :key="amenity.name" class="flex items-center gap-3 cursor-pointer">
                <input v-model="selectedAmenities" :value="amenity.name" class="rounded border-primary/30 text-primary focus:ring-primary/20 size-4" type="checkbox"/>
                <span class="text-sm text-main-text dark:text-gray-300">{{ amenity.name }}</span>
              </label>
              <button class="text-primary text-sm font-bold pt-1 hover:underline">Show all 14</button>
            </div>
          </div>
        </aside>

        <!-- Hotels List -->
        <section class="lg:col-span-9 flex flex-col gap-6">
          <div class="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 pb-2">
            <div>
              <h1 class="font-serif text-3xl sm:text-4xl font-black text-main-text dark:text-white tracking-tight mb-2">Stays in {{ destination }}</h1>
              <p class="text-secondary-text">{{ hotels.length }} properties found • <span class="text-primary font-medium cursor-pointer">Show on map</span></p>
            </div>
            <div class="flex items-center gap-3">
              <span class="text-sm font-medium text-secondary-text hidden sm:inline">Sort by:</span>
              <div class="relative group">
                <button class="flex items-center justify-between gap-2 px-4 py-2 bg-white dark:bg-gray-800 border border-primary/20 dark:border-gray-700 rounded-xl text-sm font-bold text-main-text dark:text-white hover:border-primary transition-colors min-w-[160px]">
                  <span>{{ sortBy }}</span>
                  <span class="material-symbols-outlined text-lg">expand_more</span>
                </button>
              </div>
            </div>
          </div>

          <!-- Hotel Cards -->
          <article
            v-for="hotel in hotels"
            :key="hotel.id"
            @click="viewHotel(hotel.id)"
            class="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-sm hover:shadow-xl hover:bg-blush transition-all duration-300 border border-primary/10 dark:border-gray-700 flex flex-col md:flex-row h-auto md:h-72 group cursor-pointer"
          >
            <div class="md:w-[320px] lg:w-[380px] relative h-64 md:h-full shrink-0 overflow-hidden">
              <img :src="hotel.image" :alt="hotel.alt" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"/>
              <div v-if="hotel.featured" class="absolute top-3 left-3 bg-white/90 dark:bg-black/80 backdrop-blur text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded text-main-text dark:text-white shadow-sm">
                Featured
              </div>
              <button class="absolute top-3 right-3 p-2 bg-black/20 hover:bg-black/40 backdrop-blur rounded-full text-white transition-colors">
                <span class="material-symbols-outlined text-lg block">{{ hotel.favorite ? 'favorite' : 'favorite_border' }}</span>
              </button>
            </div>
            
            <div class="flex-1 p-5 md:p-6 flex flex-col justify-between">
              <div>
                <div class="flex justify-between items-start">
                  <div>
                    <div class="flex items-center gap-1 text-yellow-500 text-sm mb-1">
                      <span v-for="n in Math.floor(hotel.rating)" :key="n" class="material-symbols-outlined filled text-base">star</span>
                      <span class="text-secondary-text ml-1 text-xs font-medium">({{ hotel.reviews }} reviews)</span>
                    </div>
                    <h3 class="font-serif text-2xl font-bold text-main-text dark:text-white mb-1 group-hover:text-primary transition-colors">{{ hotel.name }}</h3>
                    <div class="flex items-center gap-1 text-secondary-text text-sm">
                      <span class="material-symbols-outlined text-base">location_on</span>
                      <span>{{ hotel.location }}</span>
                      <span class="mx-1">•</span>
                      <span>{{ hotel.distance }}</span>
                    </div>
                  </div>
                  <div class="bg-primary/10 text-primary text-xs font-bold px-2 py-1 rounded hidden md:block">
                    {{ hotel.score }} {{ hotel.scoreLabel }}
                  </div>
                </div>
                
                <div class="mt-4 flex flex-wrap gap-2">
                  <span v-for="amenity in hotel.amenitiesList" :key="amenity.name" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-blush dark:bg-gray-700 text-xs font-medium text-secondary-text dark:text-gray-300 border border-primary/10 dark:border-gray-600">
                    <span class="material-symbols-outlined text-sm">{{ amenity.icon }}</span> {{ amenity.name }}
                  </span>
                </div>
              </div>
              
              <div class="flex items-end justify-between mt-6 md:mt-0 pt-4 border-t md:border-t-0 border-primary/10 dark:border-gray-700">
                <div class="flex flex-col">
                  <span v-if="hotel.discount" class="text-xs bg-primary/15 text-primary dark:bg-red-900/30 dark:text-red-300 px-1.5 py-0.5 rounded w-fit font-bold mb-1">{{ hotel.discount }}% Today</span>
                  <div v-if="hotel.originalPrice" class="text-secondary-text text-xs line-through">${{ hotel.originalPrice }}</div>
                  <div class="flex items-baseline gap-1">
                    <span class="text-2xl font-black text-main-text dark:text-white">${{ hotel.price }}</span>
                    <span class="text-xs text-secondary-text font-medium">/ night</span>
                  </div>
                  <div class="text-[10px] text-secondary-text mt-0.5">{{ hotel.priceNote }}</div>
                </div>
                <button class="bg-primary hover:bg-primary-hover text-white font-bold py-2.5 px-6 rounded-xl shadow-lg shadow-primary/20 transition-all flex items-center gap-2 group-hover:translate-x-1">
                  View Deal
                  <span class="material-symbols-outlined text-lg">arrow_forward</span>
                </button>
              </div>
            </div>
          </article>

          <!-- Load More -->
          <div class="flex justify-center pt-8">
            <button class="flex items-center gap-2 px-6 py-3 bg-white dark:bg-gray-800 border border-primary/20 dark:border-gray-700 rounded-xl text-sm font-bold hover:bg-blush dark:hover:bg-gray-700 transition-colors shadow-sm">
              <span class="material-symbols-outlined text-primary">cached</span>
              Show more results
            </button>
          </div>
        </section>
      </div>
    </main>

    <!-- Multi-Language Switcher -->
    <MultiLanguage />
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useHotelStore } from '../../stores/hotel'
import { useAuthStore } from '../../stores/auth'
import MultiLanguage from '../../components/MultiLanguage.vue'

const router = useRouter()
const route = useRoute()
const hotelStore = useHotelStore()
const authStore = useAuthStore()

const searchQuery = ref('')
const destination = ref('Hà Nội')
const priceRange = ref({ min: 0, max: 10000 }) // Wide range to show all hotels initially
const selectedRatings = ref([])
const selectedAmenities = ref([]) // Empty by default
const sortBy = ref('Recommended')

// Guest filters
const guestFilters = ref({
  adults: 2,
  children: 0,
  rooms: 1
})

// Date filters
const dateFilters = ref({
  checkin: null,
  checkout: null
})

const starRatings = [
  { stars: 5, count: 142 },
  { stars: 4, count: 84 },
  { stars: 3, count: 32 }
]

const amenities = [
  { name: 'Free WiFi' },
  { name: 'Swimming Pool' },
  { name: 'Spa & Wellness' },
  { name: 'Pet Friendly' }
]

// Use hotels from store
const hotels = ref([])
const loading = ref(false)

// Fetch hotels on mount
onMounted(async () => {
  // Read query parameters from URL
  if (route.query.destination) {
    searchQuery.value = route.query.destination
    destination.value = route.query.destination
  }
  
  // Read date parameters
  if (route.query.checkin) {
    dateFilters.value.checkin = route.query.checkin
  }
  if (route.query.checkout) {
    dateFilters.value.checkout = route.query.checkout
  }
  
  // Read guest parameters
  if (route.query.adults) {
    guestFilters.value.adults = parseInt(route.query.adults)
  }
  if (route.query.children) {
    guestFilters.value.children = parseInt(route.query.children)
  }
  if (route.query.rooms) {
    guestFilters.value.rooms = parseInt(route.query.rooms)
  }
  
  await fetchHotels()
})

// Watch for filter changes
watch([priceRange, selectedRatings, selectedAmenities], () => {
  fetchHotels()
}, { deep: true })

async function fetchHotels() {
  loading.value = true
  try {
    const params = {}
    
    // Only add search query if it's not empty
    if (searchQuery.value && searchQuery.value.trim()) {
      params.city = searchQuery.value.trim()
    }
    
    // Only add price filters if they're different from defaults
    if (priceRange.value.min > 0) {
      params.minPrice = priceRange.value.min
    }
    
    if (priceRange.value.max < 10000) {
      params.maxPrice = priceRange.value.max
    }
    
    // Only add amenities if user selected some
    if (selectedAmenities.value.length > 0) {
      params.amenities = selectedAmenities.value.join(',')
    }
    
    // Only add rating filter if user selected  ratings
    if (selectedRatings.value.length > 0) {
      params.rating = Math.min(...selectedRatings.value)
    }
    
    const results = await hotelStore.fetchHotels(params)
    hotels.value = results.map(hotel => ({
      id: hotel._id,
      name: hotel.name,
      location: hotel.location?.city || hotel.location?.address || 'Vietnam',
      distance: hotel.location?.distance || '1 km from center',
      rating: hotel.rating || 5,
      reviews: hotel.reviewCount || 0,
      score: hotel.rating || 4.8,
      scoreLabel: hotel.rating >= 4.8 ? 'Exceptional' : hotel.rating >= 4.5 ? 'Superb' : 'Excellent',
      price: hotel.pricePerNight || hotel.price?.min || 200,
      originalPrice: hotel.price?.max || null,
      discount: hotel.discount || null,
      featured: hotel.featured || false,
      favorite: false,
      priceNote: 'Includes taxes & fees',
      image: hotel.images?.[0] || 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800',
      alt: hotel.name,
      amenitiesList: (hotel.amenities || []).slice(0, 3).map(a => ({
        name: a,
        icon: getAmenityIcon(a)
      }))
    }))
  } catch (error) {
    console.error('Error fetching hotels:', error)
    // Fallback to empty array
    hotels.value = []
  } finally {
    loading.value = false
  }
}

function getAmenityIcon(amenity) {
  const iconMap = {
    'Spa': 'spa',
    'Pool': 'pool',
    'Infinity Pool': 'pool',
    'AC': 'ac_unit',
    'Air Conditioning': 'ac_unit',
    'Beach': 'beach_access',
    'Breakfast': 'local_cafe',
    'Free WiFi': 'wifi',
    'Free Wifi': 'wifi',
    'Cultural Tours': 'explore',
    'Restaurant': 'restaurant'
  }
  return iconMap[amenity] || 'check_circle'
}

const handleSearch = async () => {
  await fetchHotels()
}

const viewHotel = (id) => {
  router.push(`/hotels/${id}`)
}
</script>

