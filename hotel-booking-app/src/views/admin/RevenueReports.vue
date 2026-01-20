<template>
  <div class="min-h-screen bg-gray-50 flex">
    <aside class="w-64 bg-white border-r p-4"><h2 class="font-bold text-xl">Admin</h2></aside>
    <div class="flex-1 p-8">
      <h1 class="text-2xl font-bold mb-8">Revenue Reports</h1>
      
      <div class="bg-white rounded-xl p-6 border mb-6">
        <div class="flex gap-4 mb-6">
          <select v-model="selectedPeriod" class="px-4 py-2 border rounded-lg">
            <option>Last 7 Days</option>
            <option>Last 30 Days</option>
            <option>Last 3 Months</option>
            <option>This Year</option>
          </select>
          <button class="px-4 py-2 bg-primary text-white rounded-lg">Generate Report</button>
        </div>

        <div class="h-64 border-2 border-dashed rounded-lg flex items-center justify-center text-gray-400">
          <div class="text-center">
            <span class="material-symbols-outlined text-6xl mb-2">show_chart</span>
            <p>Revenue Chart Placeholder</p>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="bg-white rounded-xl p-6 border">
          <h3 class="font-bold mb-4">Top Performing Hotels</h3>
          <div class="space-y-3">
            <div v-for="hotel in topHotels" :key="hotel.id" class="flex justify-between items-center">
              <span>{{ hotel.name }}</span>
              <span class="font-bold text-green-600">${{ hotel.revenue }}</span>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-xl p-6 border">
          <h3 class="font-bold mb-4">Booking Sources</h3>
          <div class="space-y-3">
            <div v-for="source in sources" :key="source.name" class="flex justify-between items-center">
              <span>{{ source.name }}</span>
              <span class="font-bold">{{ source.percentage }}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const selectedPeriod = ref('Last 30 Days')
const topHotels = ref([
  { id: 1, name: 'Metropole Hanoi', revenue: 45000 },
  { id: 2, name: 'Vinpearl Phu Quoc', revenue: 38000 }
])
const sources = ref([
  { name: 'Direct', percentage: 45 },
  { name: 'Booking.com', percentage: 30 },
  { name: 'Agoda', percentage: 25 }
])
</script>