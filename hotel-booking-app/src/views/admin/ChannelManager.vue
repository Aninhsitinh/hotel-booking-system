<template>
  <div class="min-h-screen bg-gray-50 flex">
    <aside class="w-64 bg-white border-r p-4"><h2 class="font-bold text-xl">Admin</h2></aside>
    <div class="flex-1 p-8">
      <h1 class="text-2xl font-bold mb-8">Channel Manager</h1>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div v-for="channel in channels" :key="channel.id" class="bg-white rounded-xl p-6 border">
          <div class="flex justify-between items-start mb-4">
            <div>
              <h3 class="font-bold text-lg">{{ channel.name }}</h3>
              <p class="text-sm text-gray-600">{{ channel.type }}</p>
            </div>
            <label class="relative inline-flex items-center cursor-pointer">
              <input v-model="channel.enabled" type="checkbox" class="sr-only peer" />
              <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
            </label>
          </div>

          <div class="space-y-2 text-sm">
            <div class="flex justify-between">
              <span class="text-gray-600">Bookings:</span>
              <span class="font-bold">{{ channel.bookings }}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-gray-600">Last Sync:</span>
              <span>{{ channel.lastSync }}</span>
            </div>
          </div>

          <button class="w-full mt-4 px-4 py-2 border rounded-lg text-sm hover:bg-gray-50">Sync Now</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const channels = ref([
  { id: 1, name: 'Booking.com', type: 'OTA', enabled: true, bookings: 145, lastSync: '5 mins ago' },
  { id: 2, name: 'Agoda', type: 'OTA', enabled: true, bookings: 98, lastSync: '10 mins ago' },
  { id: 3, name: 'Expedia', type: 'OTA', enabled: false, bookings: 0, lastSync: 'Never' }
])
</script>