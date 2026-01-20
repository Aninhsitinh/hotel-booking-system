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

    <main class="max-w-6xl mx-auto px-4 py-12">
      <div class="text-center mb-12">
        <span class="material-symbols-outlined text-7xl text-amber-500 mb-4 block">rate_review</span>
        <h1 class="text-6xl font-display font-bold mb-6">Guest Reviews</h1>
        <p class="text-xl text-secondary-text dark:text-gray-400">Authentic experiences from our guests</p>
      </div>

      <!-- Submit Review Section -->
      <div class="bg-surface-light dark:bg-surface-dark rounded-3xl p-8 mb-12 shadow-lg">
        <h2 class="text-2xl font-bold mb-6">Share Your Experience</h2>
        <form @submit.prevent="submitReview" class="space-y-6">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label class="block text-sm font-bold mb-2">Hotel Name</label>
              <input v-model="reviewForm.hotelName" type="text" placeholder="Which property did you stay at?" 
                class="w-full bg-surface-accent dark:bg-white/5 border-2 border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 focus:border-primary focus:ring-0" />
            </div>
            <div>
              <label class="block text-sm font-bold mb-2">Your Name</label>
              <input v-model="reviewForm.name" type="text" placeholder="Your name" 
                class="w-full bg-surface-accent dark:bg-white/5 border-2 border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 focus:border-primary focus:ring-0" />
            </div>
          </div>
          <div>
            <label class="block text-sm font-bold mb-3">Rating</label>
            <div class="flex gap-2">
              <button v-for="star in 5" :key="star" type="button" @click="reviewForm.rating = star"
                :class="['text-4xl transition-colors', star <= reviewForm.rating ? 'text-amber-400' : 'text-gray-300 dark:text-gray-600']">
                ★
              </button>
            </div>
          </div>
          <div>
            <label class="block text-sm font-bold mb-2">Your Review</label>
            <textarea v-model="reviewForm.comment" rows="4" placeholder="Tell us about your experience..." 
              class="w-full bg-surface-accent dark:bg-white/5 border-2 border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 focus:border-primary focus:ring-0"></textarea>
          </div>
          <button type="submit" 
            class="w-full bg-primary text-white py-4 rounded-xl font-bold text-lg hover:bg-primary-dark transition-colors shadow-lg shadow-primary/20 flex items-center justify-center gap-2">
            <span class="material-symbols-outlined">send</span>
            Submit Review
          </button>
        </form>
      </div>

      <!-- Filters & Sort -->
      <div class="flex flex-wrap gap-4 mb-8">
        <button v-for="filter in filters" :key="filter.value" @click="selectedFilter = filter.value"
          :class="[
            'px-6 py-3 rounded-full font-bold transition-all',
            selectedFilter === filter.value ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-surface-accent dark:bg-white/5 hover:bg-primary/10'
          ]">
          {{ filter.label }}
        </button>
      </div>

      <!-- Reviews List -->
      <div class="space-y-6">
        <div v-for="review in filteredReviews" :key="review.id" class="bg-surface-light dark:bg-surface-dark rounded-2xl p-8 shadow-lg">
          <div class="flex justify-between items-start mb-4">
            <div>
              <div class="flex items-center gap-3 mb-2">
                <h3 class="font-bold text-lg">{{ review.name }}</h3>
                <span v-if="review.verified" class="bg-green-100 dark:bg-green-900/20 text-green-600 dark:text-green-400 text-xs px-3 py-1 rounded-full font-bold flex items-center gap-1">
                  <span class="material-symbols-outlined text-sm">verified</span>
                  Verified Guest
                </span>
              </div>
              <p class="text-sm text-secondary-text">{{ review.hotelName }} • {{ review.date }}</p>
            </div>
            <div class="flex">
              <span v-for="star in 5" :key="star" :class="['text-xl', star <= review.rating ? 'text-amber-400' : 'text-gray-300 dark:text-gray-600']">★</span>
            </div>
          </div>
          <p class="text-secondary-text dark:text-gray-300 mb-4">{{ review.comment }}</p>
          <div class="flex gap-4 text-sm">
            <button @click="likeReview(review.id)" class="flex items-center gap-2 text-secondary-text hover:text-primary transition-colors">
              <span class="material-symbols-outlined text-sm">thumb_up</span>
              Helpful ({{ review.likes }})
            </button>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const reviewForm = ref({
  hotelName: '',
  name: '',
  rating: 0,
  comment: ''
})

const selectedFilter = ref('all')

const filters = ref([
  { label: 'All Reviews', value: 'all' },
  { label: '5 Stars', value: 5 },
  { label: '4 Stars', value: 4 },
  { label: 'Verified Only', value: 'verified' }
])

const reviews = ref([
  {
    id: 1,
    name: 'Sarah Johnson',
    hotelName: 'RoseStay Hanoi',
    rating: 5,
    comment: 'Absolutely amazing stay! The staff was incredibly friendly and the room was spotless. The rooftop pool had stunning views of the city. Will definitely be back!',
    date: 'Jan 10, 2026',
    verified: true,
    likes: 24
  },
  {
    id: 2,
    name: 'Michael Chen',
    hotelName: 'RoseStay Da Nang',
    rating: 5,
    comment: 'Perfect beachfront location. The breakfast buffet was excellent with both Western and Vietnamese options. Highly recommend the spa services!',
    date: 'Jan 8, 2026',
    verified: true,
    likes: 18
  },
  {
    id: 3,
    name: 'Emma Davis',
    hotelName: 'RoseStay Hoi An',
    rating: 4,
    comment: 'Beautiful boutique hotel in the heart of the old town. The only minor issue was the WiFi speed, but everything else was fantastic.',
    date: 'Jan 5, 2026',
    verified: false,
    likes: 12
  },
  {
    id: 4,
    name: 'James Wilson',
    hotelName: 'RoseStay Saigon',
    rating: 5,
    comment: 'Outstanding service from check-in to check-out. The concierge helped us book amazing restaurant reservations. Room was modern and comfortable.',
    date: 'Jan 3, 2026',
    verified: true,
    likes: 31
  }
])

const filteredReviews = computed(() => {
  if (selectedFilter.value === 'all') return reviews.value
  if (selectedFilter.value === 'verified') return reviews.value.filter(r => r.verified)
  return reviews.value.filter(r => r.rating === selectedFilter.value)
})

const submitReview = () => {
  if (!reviewForm.value.hotelName || !reviewForm.value.name || !reviewForm.value.rating || !reviewForm.value.comment) {
    alert('Please fill in all fields')
    return
  }
  alert('Thank you for your review! It will be published after verification.')
  reviewForm.value = { hotelName: '', name: '', rating: 0, comment: '' }
}

const likeReview = (id) => {
  const review = reviews.value.find(r => r.id === id)
  if (review) review.likes++
}
</script>
