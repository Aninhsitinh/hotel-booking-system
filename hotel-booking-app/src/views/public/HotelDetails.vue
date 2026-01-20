<template>
  <div class="bg-background-light dark:bg-background-dark font-display text-gray-900 dark:text-gray-100 min-h-screen flex flex-col">
    <!-- Header -->
    <header class="sticky top-0 z-50 bg-surface-light dark:bg-surface-dark border-b border-gray-200 dark:border-gray-700 w-full">
      <div class="flex items-center justify-between px-6 lg:px-10 py-4 max-w-[1440px] mx-auto w-full">
        <div class="flex items-center gap-8">
          <router-link to="/" class="flex items-center gap-3 text-primary dark:text-white group">
            <span class="material-symbols-outlined text-3xl transition-transform group-hover:scale-110">local_florist</span>
            <h2 class="text-xl font-bold tracking-tight">RoseStay</h2>
          </router-link>
          <nav class="hidden md:flex items-center gap-8 pl-4">
            <router-link to="/search" class="text-sm font-medium hover:text-primary transition-colors">Hotels</router-link>
            <a href="#" class="text-sm font-medium hover:text-primary transition-colors">Experiences</a>
            <a href="#" class="text-sm font-medium hover:text-primary transition-colors">Offers</a>
          </nav>
        </div>
        <div class="flex items-center gap-6">
          <div class="hidden md:flex relative group">
            <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <span class="material-symbols-outlined text-gray-400 text-[20px]">search</span>
            </div>
            <input class="bg-background-light dark:bg-background-dark border-none rounded-full py-2 pl-10 pr-4 text-sm w-64 focus:ring-2 focus:ring-primary/20 placeholder:text-gray-400" placeholder="Search destinations..." type="text"/>
          </div>
          <div class="flex items-center gap-3">
            <router-link to="/profile" class="text-sm font-medium hover:text-primary hidden sm:block">My Account</router-link>
          </div>
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <main v-if="hotel" class="flex-grow w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 py-8">
      <!-- Breadcrumb -->
      <nav class="flex flex-wrap gap-2 items-center text-sm mb-6 text-gray-500 dark:text-gray-400">
        <router-link to="/" class="hover:text-primary transition-colors">Home</router-link>
        <span class="material-symbols-outlined text-[16px]">chevron_right</span>
        <a href="#" class="hover:text-primary transition-colors">{{ hotel.location?.city || 'City' }}</a>
        <span class="material-symbols-outlined text-[16px]">chevron_right</span>
        <span class="font-semibold text-primary dark:text-white">{{ hotel.name }}</span>
      </nav>

      <!-- Hotel Header -->
      <div class="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-8">
        <div>
          <h1 class="font-serif text-4xl md:text-5xl font-medium text-gray-900 dark:text-white mb-2 tracking-tight">{{ hotel.name }}</h1>
          <div class="flex items-center gap-2 text-gray-600 dark:text-gray-300">
            <span class="material-symbols-outlined text-[20px] text-primary">location_on</span>
            <span class="text-base">{{ hotel.location?.address }}</span>
            <span class="mx-2 text-gray-300">|</span>
            <div class="flex items-center gap-1">
              <span class="material-symbols-outlined text-[18px] text-primary fill-current">star</span>
              <span class="font-bold text-gray-900 dark:text-white">{{ hotel.rating }}</span>
              <span class="text-sm underline cursor-pointer hover:text-primary">({{ hotel.reviewCount  }} reviews)</span>
            </div>
          </div>
        </div>
        <div class="flex gap-3">
          <button class="flex items-center gap-2 px-4 py-2 rounded-full border border-gray-200 dark:border-gray-700 bg-surface-light dark:bg-surface-dark hover:bg-background-light dark:hover:bg-gray-800 transition-colors">
            <span class="material-symbols-outlined text-[20px]">share</span>
            <span class="text-sm font-medium">Share</span>
          </button>
          <button @click="toggleFavorite" class="flex items-center gap-2 px-4 py-2 rounded-full border border-gray-200 dark:border-gray-700 bg-surface-light dark:bg-surface-dark hover:bg-background-light dark:hover:bg-gray-800 transition-colors">
            <span class="material-symbols-outlined text-[20px]">{{ isFavorite ? 'favorite' : 'favorite_border' }}</span>
            <span class="text-sm font-medium">Save</span>
          </button>
        </div>
      </div>

      <!-- Image Gallery -->
      <div v-if="hotel.images && hotel.images.length > 0" class="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-3 h-[400px] md:h-[500px] mb-12 rounded-2xl overflow-hidden shadow-sm">
        <div @click="openLightbox(0)" class="md:col-span-2 md:row-span-2 relative group cursor-pointer overflow-hidden">
          <div class="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" :style="`background-image: url('${hotel.images[0]}');`"></div>
          <div class="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
            <span class="material-symbols-outlined text-white text-5xl opacity-0 group-hover:opacity-100 transition-opacity">zoom_in</span>
          </div>
        </div>
        <div v-for="(image, index) in hotel.images.slice(1, 5)" :key="index" @click="openLightbox(index + 1)" class="relative group cursor-pointer overflow-hidden">
          <div class="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" :style="`background-image: url('${image}');`"></div>
          <div class="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
            <span class="material-symbols-outlined text-white text-3xl opacity-0 group-hover:opacity-100 transition-opacity">zoom_in</span>
          </div>
          <div v-if="index === 3" class="absolute inset-0 bg-black/40 flex items-center justify-center">
            <span class="text-white font-medium border border-white px-4 py-2 rounded-full backdrop-blur-sm">View all {{ hotel.images.length }} photos</span>
          </div>
        </div>
      </div>

      <div class="flex flex-col lg:flex-row gap-12 items-start">
        <!-- Main Content Column -->
        <div class="w-full lg:w-2/3 flex flex-col gap-12">
          <!-- About Section -->
          <section>
            <h2 class="font-serif text-2xl font-bold mb-4 text-gray-900 dark:text-white">About this stay</h2>
            <p class="text-base leading-relaxed text-gray-600 dark:text-gray-300 mb-6">{{ hotel.description }}</p>
            
            <h3 class="text-lg font-bold mb-4 text-gray-900 dark:text-white">Popular Amenities</h3>
            <div v-if="hotel.amenities" class="grid grid-cols-2 md:grid-cols-4 gap-y-4 gap-x-2">
              <div v-for="amenity in hotel.amenities.slice(0, 8)" :key="amenity" class="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                <span class="material-symbols-outlined text-rose-gold">{{ getAmenityIcon(amenity) }}</span>
                <span class="text-sm">{{ amenity }}</span>
              </div>
            </div>
            <button v-if="hotel.amenities && hotel.amenities.length > 8" class="mt-6 text-primary font-bold text-sm border border-primary/30 px-4 py-2 rounded-lg hover:bg-primary/5 transition-colors">
              Show all {{ hotel.amenities.length }} amenities
            </button>
          </section>

          <hr class="border-gray-200 dark:border-gray-700"/>

          <!-- Available Rooms Section -->
          <section id="rooms">
            <div class="flex items-center justify-between mb-6">
              <h2 class="font-serif text-2xl font-bold text-gray-900 dark:text-white">Available Rooms</h2>
            </div>
            
            <div v-if="rooms && rooms.length > 0" class="flex flex-col gap-6">
              <div v-for="room in rooms" :key="room._id" class="group flex flex-col md:flex-row bg-surface-light dark:bg-surface-dark rounded-xl p-4 gap-6 border border-transparent shadow-sm hover:shadow-md hover:border-primary/20 transition-all">
                <div v-if="room.images && room.images[0]" class="w-full md:w-64 h-48 bg-cover bg-center rounded-lg relative overflow-hidden" :style="`background-image: url('${room.images[0]}');`">
                  <div v-if="room.featured" class="absolute top-2 left-2 bg-white/90 dark:bg-black/80 backdrop-blur-sm px-2 py-1 rounded text-xs font-bold uppercase tracking-wider text-gray-800 dark:text-white">Best Seller</div>
                </div>
                
                <div class="flex-1 flex flex-col justify-between">
                  <div>
                    <div class="flex justify-between items-start">
                      <h3 class="text-xl font-bold text-gray-900 dark:text-white group-hover:text-primary transition-colors">{{ room.type }}</h3>
                      <span class="material-symbols-outlined text-gray-300 cursor-pointer hover:text-primary">info</span>
                    </div>
                    <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">
                      {{ room.bedType }} • {{ room.size }}m² • {{ room.view }} • Sleeps {{ room.maxGuests }}
                    </p>
                    <div v-if="room.amenities" class="flex gap-4 mt-3 text-gray-600 dark:text-gray-400 text-sm">
                      <div v-for="amenity in room.amenities.slice(0, 3)" :key="amenity" class="flex items-center gap-1">
                        <span class="material-symbols-outlined text-[16px]">{{ getRoomAmenityIcon(amenity) }}</span> {{ amenity }}
                      </div>
                    </div>
                    <div v-if="room.cancellation" class="mt-3 flex items-center gap-2 text-xs text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 w-fit px-2 py-1 rounded">
                      <span class="material-symbols-outlined text-[14px]">check_circle</span> {{ room.cancellation }}
                    </div>
                  </div>
                  
                  <div class="mt-6 flex items-end justify-between border-t border-dashed border-gray-200 dark:border-gray-700 pt-4">
                    <div>
                      <div class="flex items-baseline gap-1">
                        <span class="text-2xl font-bold text-gray-900 dark:text-white">${{ room.price }}</span>
                        <span class="text-sm text-gray-500">/ night</span>
                      </div>
                      <p class="text-xs text-gray-400">${{ room.price * 2 }} total (2 nights)</p>
                    </div>
                    <button @click="bookRoom(room)" class="bg-primary hover:bg-primary/90 text-white px-6 py-2.5 rounded-lg font-bold transition-transform active:scale-95 shadow-lg shadow-primary/20">
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            </div>
            
            <div v-else class="text-center text-gray-500 py-8">
              Loading rooms...
            </div>
          </section>

          <hr class="border-gray-200 dark:border-gray-700"/>

          <!-- Reviews Section -->
          <section>
            <div class="flex flex-col md:flex-row gap-8">
              <div class="md:w-1/3">
                <h2 class="font-serif text-2xl font-bold mb-2 text-gray-900 dark:text-white">Guest Reviews</h2>
                <div class="flex items-center gap-2 mb-2">
                  <span class="text-5xl font-black tracking-tighter text-gray-900 dark:text-white">{{ hotel.rating }}</span>
                  <div class="flex flex-col">
                    <div class="flex text-primary text-sm">
                      <span v-for="n in 5" :key="n" class="material-symbols-outlined text-[18px] fill-current">star</span>
                    </div>
                    <span class="text-xs text-gray-500">Based on {{ hotel.reviewCount }} reviews</span>
                  </div>
                </div>
              </div>
              
              <div v-if="reviews && reviews.length > 0" class="md:w-2/3 flex gap-4 overflow-x-auto hide-scrollbar pb-2">
                <div v-for="review in reviews" :key="review._id" class="min-w-[280px] bg-surface-light dark:bg-surface-dark p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 flex flex-col gap-3">
                  <div class="flex items-center gap-3">
                    <div class="w-10 h-10 rounded-full bg-gray-200"></div>
                    <div>
                      <p class="text-sm font-bold">{{ review.userName }}</p>
                      <p class="text-xs text-gray-500">{{ formatDate(review.createdAt) }}</p>
                    </div>
                  </div>
                  <p class="text-sm text-gray-600 dark:text-gray-300">"{{ review.comment }}"</p>
                </div>
              </div>
            </div>
          </section>
        </div>

        <!-- Sidebar Column -->
        <aside class="w-full lg:w-1/3 lg:sticky lg:top-24 h-fit flex flex-col gap-6">
          <!-- Location Map -->
          <div class="bg-surface-light dark:bg-surface-dark rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
            <div class="h-48 w-full bg-gray-200 relative group cursor-pointer">
              <div class="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors"></div>
              <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-white p-2 rounded-full shadow-lg">
                <span class="material-symbols-outlined text-[24px]">location_on</span>
              </div>
              <div class="absolute bottom-3 left-3 bg-white/90 dark:bg-black/90 px-3 py-1 rounded-md text-xs font-bold shadow-sm backdrop-blur-sm">View on map</div>
            </div>
            
            <div class="p-5">
              <h3 class="font-bold text-lg mb-2">Location Highlights</h3>
              <ul v-if="hotel.nearbyPlaces" class="space-y-3">
                <li v-for="place in hotel.nearbyPlaces" :key="place" class="flex items-start gap-3 text-sm text-gray-600 dark:text-gray-300">
                  <span class="material-symbols-outlined text-[18px] text-primary mt-0.5">directions_walk</span>
                  <span>{{ place }}</span>
                </li>
              </ul>
            </div>
          </div>

          <!-- Good to Know -->
          <div class="bg-primary/5 rounded-xl p-5 border border-primary/10">
            <h3 class="font-bold text-lg mb-4 text-primary">Good to know</h3>
            <div class="space-y-4">
              <div class="flex justify-between items-center text-sm">
                <span class="text-gray-600 dark:text-gray-400">Check-in</span>
                <span class="font-bold text-gray-900 dark:text-white">{{ hotel.checkIn || 'After 3:00 PM' }}</span>
              </div>
              <div class="flex justify-between items-center text-sm">
                <span class="text-gray-600 dark:text-gray-400">Check-out</span>
                <span class="font-bold text-gray-900 dark:text-white">{{ hotel.checkOut || 'Before 12:00 PM' }}</span>
              </div>
            </div>
          </div>

          <!-- Mobile Bottom Bar -->
          <div class="lg:hidden fixed bottom-4 left-4 right-4 z-50">
            <button @click="scrollToRooms" class="w-full bg-primary text-white py-3 rounded-xl shadow-xl font-bold text-lg flex justify-between px-6 items-center">
              <span class="text-sm font-normal opacity-90">From ${{ minPrice }}/night</span>
              <span>Select Room</span>
            </button>
          </div>
        </aside>
      </div>
    </main>

    <!-- Loading State -->
    <div v-else class="flex-grow flex items-center justify-center">
      <div class="text-center">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
        <p class="text-gray-500">Loading hotel details...</p>
      </div>
    </div>

    <!-- Image Lightbox Modal -->
    <Teleport to="body">
      <div v-if="showLightbox" @click="closeLightbox" class="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 animate-fade-in">
        <!-- Close Button -->
        <button @click="closeLightbox" class="absolute top-6 right-6 z-50 p-3 bg-white/10 hover:bg-white/20 rounded-full backdrop-blur-sm transition-all">
          <span class="material-symbols-outlined text-white text-2xl">close</span>
        </button>

        <!-- Image Counter -->
        <div class="absolute top-6 left-6 z-50 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full">
          <span class="text-white font-medium">{{ currentImageIndex + 1 }} / {{ hotel.images.length }}</span>
        </div>

        <!-- Previous Button -->
        <button @click.stop="previousImage" class="absolute left-6 top-1/2 -translate-y-1/2 z-50 p-4 bg-white/10 hover:bg-white/20 rounded-full backdrop-blur-sm transition-all">
          <span class="material-symbols-outlined text-white text-3xl">chevron_left</span>
        </button>

        <!-- Current Image -->
        <div @click.stop class="relative max-w-7xl max-h-[90vh] w-full">
          <img :src="hotel.images[currentImageIndex]" alt="Hotel image" class="w-full h-full object-contain rounded-lg" />
        </div>

        <!-- Next Button -->
        <button @click.stop="nextImage" class="absolute right-6 top-1/2 -translate-y-1/2 z-50 p-4 bg-white/10 hover:bg-white/20 rounded-full backdrop-blur-sm transition-all">
          <span class="material-symbols-outlined text-white text-3xl">chevron_right</span>
        </button>

        <!-- Thumbnail Strip -->
        <div class="absolute bottom-6 left-1/2 -translate-x-1/2 z-50 flex gap-2 overflow-x-auto max-w-[90vw] hide-scrollbar px-4">
          <div v-for="(image, index) in hotel.images" :key="index" 
               @click.stop="currentImageIndex = index"
               :class="['w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden cursor-pointer transition-all border-2', 
                        currentImageIndex === index ? 'border-white scale-110' : 'border-transparent opacity-50 hover:opacity-100']">
            <img :src="image" alt="Thumbnail" class="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </Teleport>

    <!-- Footer -->
    <footer class="bg-surface-light dark:bg-surface-dark border-t border-gray-200 dark:border-gray-800 py-12 px-6 lg:px-10 mt-12">
      <div class="max-w-[1280px] mx-auto text-center">
        <p class="text-sm text-gray-500">© 2024 RoseStay Inc. All rights reserved.</p>
      </div>
    </footer>

    <!-- Multi-Language Switcher -->
    <MultiLanguage />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import api from '../../services/api'
import MultiLanguage from '../../components/MultiLanguage.vue'

const route = useRoute()
const router = useRouter()

const hotel = ref(null)
const rooms = ref([])
const reviews = ref([])
const isFavorite = ref(false)
const showLightbox = ref(false)
const currentImageIndex = ref(0)

const minPrice = computed(() => {
  if (!rooms.value || rooms.value.length === 0) return 0
  return Math.min(...rooms.value.map(r => r.price))
})

const fetchHotelData = async () => {
  try {
    const [hotelRes, roomsRes, reviewsRes] = await Promise.all([
      api.get(`/hotels/${route.params.id}`),
      api.get(`/hotels/${route.params.id}/rooms`),
      api.get(`/hotels/${route.params.id}/reviews`)
    ])
    hotel.value = hotelRes.data
    rooms.value = roomsRes.data
    reviews.value = reviewsRes.data
  } catch (error) {
    console.error('Error fetching hotel data:', error)
    // Fallback - redirect to search if hotel not found
    router.push('/search')
  }
}

const toggleFavorite = () => {
  isFavorite.value = !isFavorite.value
  // TODO: Save to backend
}

const bookRoom = (room) => {
  router.push({
    path: '/checkout',
    query: {
      hotelId: route.params.id,
      roomId: room._id
    }
  })
}

const scrollToRooms = () => {
  document.getElementById('rooms')?.scrollIntoView({ behavior: 'smooth' })
}

const getAmenityIcon = (amenity) => {
  const icons = {
    'Free Wifi': 'wifi',
    'Infinity Pool': 'pool',
    'Luxury Spa': 'spa',
    'Fitness Center': 'fitness_center',
    'Restaurant': 'restaurant',
    'Air Conditioning': 'ac_unit',
    'Valet Parking': 'local_parking',
    'Pet Friendly': 'pets'
  }
  return icons[amenity] || 'check_circle'
}

const getRoomAmenityIcon = (amenity) => {
  const icons = {
    'Coffee': 'coffee_maker',
    'Bathtub': 'bathtub',
    'TV': 'tv',
    'Living Area': 'weekend',
    'Balcony': 'balcony',
    'Minibar': 'kitchen'
  }
  return icons[amenity] || 'check_circle'
}

const openLightbox = (index) => {
  currentImageIndex.value = index
  showLightbox.value = true
  document.body.style.overflow = 'hidden'
}

const closeLightbox = () => {
  showLightbox.value = false
  document.body.style.overflow = 'auto'
}

const nextImage = () => {
  if (hotel.value && hotel.value.images) {
    currentImageIndex.value = (currentImageIndex.value + 1) % hotel.value.images.length
  }
}

const previousImage = () => {
  if (hotel.value && hotel.value.images) {
    currentImageIndex.value = (currentImageIndex.value - 1 + hotel.value.images.length) % hotel.value.images.length
  }
}

const formatDate = (date) => {
  if (!date) return ''
  return new Date(date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
}

onMounted(() => {
  fetchHotelData()
})
</script>

<style scoped>
.hide-scrollbar::-webkit-scrollbar {
  display: none;
}
.hide-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

@keyframes fade-in {
  from { opacity: 0; }
  to { opacity: 1; }
}

.animate-fade-in {
  animation: fade-in 0.2s ease-out;
}
</style>
