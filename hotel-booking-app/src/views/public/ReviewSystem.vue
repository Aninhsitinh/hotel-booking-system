<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900 p-8">
    <div class="max-w-4xl mx-auto">
      <h1 class="text-3xl font-bold mb-8 text-gray-900 dark:text-white">Write a Review</h1>

      <div class="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-sm border border-gray-200 dark:border-gray-700 mb-8">
        <div class="flex gap-4 mb-6">
          <div class="w-24 h-24 bg-gray-200 rounded-lg"></div>
          <div>
            <h2 class="font-bold text-xl text-gray-900 dark:text-white">{{ hotelName }}</h2>
            <p class="text-gray-600 dark:text-gray-400">{{ location }}</p>
            <p class="text-sm text-gray-500">Stayed: {{ stayDate }}</p>
          </div>
        </div>

        <form @submit.prevent="submitReview" class="space-y-6">
          <!-- Rating -->
          <div>
            <label class="block font-medium mb-3 text-gray-900 dark:text-white">Overall Rating</label>
            <div class="flex gap-2">
              <button v-for="star in 5" :key="star" @click="rating = star" type="button" :class="['text-4xl transition-colors', star <= rating ? 'text-yellow-500' : 'text-gray-300']">
                <span class="material-symbols-outlined filled">star</span>
              </button>
            </div>
          </div>

          <!-- Categories -->
          <div class="grid grid-cols-2 gap-4">
            <div v-for="category in categories" :key="category.name">
              <label class="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">{{ category.name }}</label>
              <div class="flex gap-1">
                <button v-for="n in 5" :key="n" @click="category.rating = n" type="button" :class="['material-symbols-outlined text-xl', n <= category.rating ? 'text-yellow-500' : 'text-gray-300']">
                  star
                </button>
              </div>
            </div>
          </div>

          <!-- Review Text -->
          <div>
            <label class="block font-medium mb-2 text-gray-900 dark:text-white">Your Review</label>
            <textarea v-model="reviewText" rows="6" class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary dark:bg-gray-700 dark:text-white" placeholder="Share your experience..." required></textarea>
          </div>

          <!-- Photos -->
          <div>
            <label class="block font-medium mb-2 text-gray-900 dark:text-white">Add Photos (Optional)</label>
            <div class="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-8 text-center hover:border-primary transition-colors cursor-pointer">
              <span class="material-symbols-outlined text-4xl text-gray-400 mb-2">add_photo_alternate</span>
              <p class="text-gray-600 dark:text-gray-400">Click to upload photos</p>
            </div>
          </div>

          <button type="submit" :disabled="rating === 0" class="w-full bg-primary hover:bg-primary-hover text-white font-bold py-4 rounded-lg transition-colors disabled:opacity-50">
            Submit Review
          </button>
        </form>
      </div>

      <!-- Recent Reviews -->
      <div class="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
        <h2 class="text-xl font-bold mb-4 text-gray-900 dark:text-white">Recent Reviews</h2>
        <div class="space-y-4">
          <div v-for="review in recentReviews" :key="review.id" class="border-b border-gray-200 dark:border-gray-700 pb-4 last:border-0">
            <div class="flex justify-between items-start mb-2">
              <div>
                <h3 class="font-bold text-gray-900 dark:text-white">{{ review.userName }}</h3>
                <div class="flex text-yellow-500 text-sm">
                  <span v-for="n in review.rating" :key="n" class="material-symbols-outlined filled text-base">star</span>
                </div>
              </div>
              <span class="text-sm text-gray-500">{{ review.date }}</span>
            </div>
            <p class="text-gray-700 dark:text-gray-300">{{ review.comment }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const hotelName = ref('Metropole Hà Nội')
const location = ref('Hoàn Kiếm, Hà Nội')
const stayDate = ref('Jan 10-13, 2024')

const rating = ref(0)
const reviewText = ref('')

const categories = ref([
  { name: 'Cleanliness', rating: 0 },
  { name: 'Service', rating: 0 },
  { name: 'Location', rating: 0 },
  { name: 'Value', rating: 0 }
])

const recentReviews = ref([
  { id: 1, userName: 'Nguyen Van A', rating: 5, date: '2 days ago', comment: 'Excellent stay! Beautiful colonial architecture and impeccable service.' },
  { id: 2, userName: 'Tran Thi B', rating: 4, date: '1 week ago', comment: 'Great location in the heart of Hanoi. Room was comfortable.' }
])

const submitReview = async () => {
  if (rating.value === 0) return
  
  // TODO: Submit to API
  alert('Review submitted successfully!')
  router.push('/profile')
}
</script>
