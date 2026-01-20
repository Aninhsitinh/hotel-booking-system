<template>
  <div class="min-h-screen bg-gray-50 flex">
    <aside class="w-64 bg-white border-r p-4">
      <h2 class="font-bold text-xl mb-4">Admin</h2>
    </aside>
    <div class="flex-1 p-8">
      <h1 class="text-2xl font-bold mb-8">Marketing Campaigns</h1>
      <div class="flex justify-between items-center mb-6">
        <input type="search" placeholder="Search campaigns..." class="w-64 px-4 py-2 border rounded-lg" />
        <button class="px-4 py-2 bg-primary text-white rounded-lg">Create Campaign</button>
      </div>

      <div class="space-y-4">
        <div v-for="campaign in campaigns" :key="campaign.id" class="bg-white rounded-xl p-6 border hover:shadow-lg transition">
          <div class="flex justify-between items-start mb-4">
            <div>
              <h3 class="font-bold text-lg">{{ campaign.name }}</h3>
              <p class="text-sm text-gray-600">{{ campaign.type }}</p>
            </div>
            <span :class="campaign.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'" class="px-3 py-1 rounded-full text-xs font-bold">
              {{ campaign.status }}
            </span>
          </div>
          <div class="grid grid-cols-3 gap-4 text-sm">
            <div><span class="text-gray-600">Sent:</span> <span class="font-bold">{{ campaign.sent }}</span></div>
            <div><span class="text-gray-600">Opens:</span> <span class="font-bold">{{ campaign.opens }}%</span></div>
            <div><span class="text-gray-600">Conversions:</span> <span class="font-bold">{{ campaign.conversions }}%</span></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const campaigns = ref([
  { id: 1, name: 'Summer Sale 2024', type: 'Email Campaign', status: 'Active', sent: 2450, opens: 45, conversions: 12 },
  { id: 2, name: 'New Year Promo', type: 'SMS Campaign', status: 'Ended', sent: 1200, opens: 38, conversions: 8 }
])
</script>