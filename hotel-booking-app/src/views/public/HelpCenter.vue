<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900 p-8">
    <div class="max-w-7xl mx-auto">
      <div class="flex items-center justify-between mb-8">
        <h1 class="text-3xl font-bold text-gray-900 dark:text-white">Help Center</h1>
        <input type="search" placeholder="Search for help..." class="w-64 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-800" />
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div v-for="category in categories" :key="category.title" class="bg-white dark:bg-gray-800 rounded-xl p-6 hover:shadow-lg transition-shadow cursor-pointer">
          <span class="material-symbols-outlined text-4xl text-primary mb-4">{{ category.icon }}</span>
          <h3 class="font-bold text-lg mb-2 text-gray-900 dark:text-white">{{ category.title }}</h3>
          <p class="text-gray-600 dark:text-gray-400 text-sm">{{ category.description }}</p>
        </div>
      </div>

      <div class="bg-white dark:bg-gray-800 rounded-xl p-8">
        <h2 class="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Frequently Asked Questions</h2>
        <div class="space-y-4">
          <div v-for="(faq, index) in faqs" :key="index" class="border-b border-gray-200 dark:border-gray-700 pb-4">
            <button @click="toggleFAQ(index)" class="w-full flex justify-between items-center text-left">
              <span class="font-medium text-gray-900 dark:text-white">{{ faq.question }}</span>
              <span class="material-symbols-outlined">{{ openFAQ === index ? 'expand_less' : 'expand_more' }}</span>
            </button>
            <p v-if="openFAQ === index" class="mt-2 text-gray-600 dark:text-gray-400">{{ faq.answer }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const openFAQ = ref(null)

const categories = [
  { icon: 'luggage', title: 'Booking Help', description: 'Manage your reservations' },
  { icon: 'payments', title: 'Payment Issues', description: 'Billing and refunds' },
  { icon: 'map', title: 'Travel Information', description: 'Destinations and guides' }
]

const faqs = [
  { question: 'How do I cancel my booking?', answer: 'Go to My Bookings and click Cancel. Check cancellation policy first.' },
  { question: 'What payment methods are accepted?', answer: 'We accept Visa, MasterCard, VNPay, MoMo, and ZaloPay.' },
  { question: 'Can I modify my booking dates?', answer: 'Yes, go to My Bookings and select Modify. Additional charges may apply.' }
]

const toggleFAQ = (index) => {
  openFAQ.value = openFAQ.value === index ? null : index
}
</script>
