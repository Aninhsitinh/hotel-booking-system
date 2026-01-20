<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900 flex">
    <aside class="w-64 bg-white dark:bg-gray-800 border-r p-4">
      <h2 class="text-xl font-bold mb-4">Admin</h2>
      <nav class="space-y-1">
        <router-link to="/admin/revenue" class="flex items-center gap-3 px-4 py-3 rounded-lg bg-primary/10 text-primary font-medium">
          <span class="material-symbols-outlined">attach_money</span>
          Revenue
        </router-link>
      </nav>
    </aside>

    <div class="flex-1 p-8">
      <h1 class="text-2xl font-bold mb-8">Revenue & Pricing</h1>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div class="bg-white dark:bg-gray-800 rounded-xl p-6 border">
          <h3 class="text-gray-600 mb-2">Today's Revenue</h3>
          <p class="text-3xl font-bold text-green-600">$12,450</p>
        </div>
        <div class="bg-white dark:bg-gray-800 rounded-xl p-6 border">
          <h3 class="text-gray-600 mb-2">This Month</h3>
          <p class="text-3xl font-bold">$284,500</p>
        </div>
        <div class="bg-white dark:bg-gray-800 rounded-xl p-6 border">
          <h3 class="text-gray-600 mb-2">Average Rate</h3>
          <p class="text-3xl font-bold text-blue-600">$225</p>
        </div>
      </div>

      <div class="bg-white dark:bg-gray-800 rounded-xl p-6 border">
        <h2 class="font-bold text-xl mb-4">Dynamic Pricing</h2>
        <div class="space-y-4">
          <div v-for="room in pricingData" :key="room.id" class="flex justify-between items-center p-4 border rounded-lg">
            <div>
              <h3 class="font-bold">{{ room.type }}</h3>
              <p class="text-sm text-gray-600">Base: ${{ room.basePrice }}</p>
            </div>
            <div class="flex items-center gap-4">
              <input v-model="room.currentPrice" type="number" class="w-24 px-3 py-2 border rounded" />
              <button class="px-4 py-2 bg-primary text-white rounded hover:bg-primary-hover">Update</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const pricingData = ref([
  { id: 1, type: 'Deluxe Room', basePrice: 200, currentPrice: 220 },
  { id: 2, type: 'Suite', basePrice: 350, currentPrice: 380 }
])
</script>