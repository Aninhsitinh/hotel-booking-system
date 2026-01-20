<template>
  <div class="min-h-screen bg-gray-50 p-8">
    <div class="max-w-4xl mx-auto">
      <h1 class="text-3xl font-bold mb-8">Transport & Tours</h1>
      
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div class="bg-white rounded-xl p-6 border-2 border-primary">
          <span class="material-symbols-outlined text-4xl text-primary mb-4">local_taxi</span>
          <h3 class="font-bold text-xl mb-2">Airport Transfer</h3>
          <p class="text-gray-600 mb-4">Private car from/to airport</p>
          <p class="text-2xl font-bold text-primary mb-4">$25</p>
          <button class="w-full bg-primary text-white py-2 rounded-lg">Book Now</button>
        </div>

        <div class="bg-white rounded-xl p-6 border">
          <span class="material-symbols-outlined text-4xl text-blue-500 mb-4">tour</span>
          <h3 class="font-bold text-xl mb-2">City Tours</h3>
          <p class="text-gray-600 mb-4">Guided tours to attractions</p>
          <p class="text-2xl font-bold text-primary mb-4">$45</p>
          <button class="w-full bg-primary text-white py-2 rounded-lg">Book Now</button>
        </div>
      </div>

      <div class="bg-white rounded-xl p-6">
        <h2 class="font-bold text-xl mb-4">Popular Tours in Vietnam</h2>
        <div class="space-y-4">
          <div v-for="tour in tours" :key="tour.id" class="flex gap-4 p-4 border rounded-lg hover:bg-gray-50">
            <div class="w-24 h-24 bg-gray-200 rounded"></div>
            <div class="flex-1">
              <h3 class="font-bold">{{ tour.name }}</h3>
              <p class="text-sm text-gray-600">{{ tour.duration }}</p>
              <p class="font-bold text-primary mt-2">${{ tour.price }}</p>
            </div>
            <button class="px-4 py-2 border rounded-lg hover:bg-gray-50">Details</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const tours = ref([
  { id: 1, name: 'Hạ Long Bay Cruise', duration: 'Full day', price: 85 },
  { id: 2, name: 'Hội An Walking Tour', duration: 'Half day', price: 35 }
])
</script>
