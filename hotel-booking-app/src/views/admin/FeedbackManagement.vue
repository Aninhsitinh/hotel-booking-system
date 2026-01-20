<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900 flex">
    <aside class="w-64 bg-white dark:bg-gray-800 border-r">
      <div class="p-6"><h2 class="text-xl font-bold">Admin</h2></div>
    </aside>
    <div class="flex-1 p-8">
      <h1 class="text-2xl font-bold mb-6">Customer Feedback</h1>
      <div class="space-y-4">
        <div v-for="feedback in feedbacks" :key="feedback.id" class="bg-white dark:bg-gray-800 rounded-xl p-6 border">
          <div class="flex justify-between items-start mb-3">
            <div>
              <h3 class="font-bold">{{ feedback.guest }}</h3>
              <p class="text-sm text-gray-600">{{ feedback.hotel }}</p>
            </div>
            <div class="flex text-yellow-500">
              <span v-for="n in feedback.rating" :key="n" class="material-symbols-outlined filled text-sm">star</span>
            </div>
          </div>
          <p class="text-gray-700 dark:text-gray-300 mb-3">{{ feedback.comment }}</p>
          <div class="flex gap-2">
            <button class="px-3 py-1 bg-green-100 text-green-700 rounded text-sm">Approve</button>
            <button class="px-3 py-1 bg-red-100 text-red-700 rounded text-sm">Reject</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const feedbacks = ref([
  { id: 1, guest: 'Nguyen Van C', hotel: 'Metropole Hanoi', rating: 5, comment: 'Excellent service and beautiful rooms!' }
])
</script>