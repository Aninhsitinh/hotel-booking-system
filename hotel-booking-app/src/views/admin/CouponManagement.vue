<template>
  <div class="min-h-screen bg-gray-50 flex">
    <aside class="w-64 bg-white border-r p-4"><h2 class="font-bold text-xl">Admin</h2></aside>
    <div class="flex-1 p-8">
      <h1 class="text-2xl font-bold mb-8">Coupon Management</h1>
      <button class="mb-6 px-4 py-2 bg-primary text-white rounded-lg">Create Coupon</button>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div v-for="coupon in coupons" :key="coupon.id" class="bg-white rounded-xl p-6 border-2 border-dashed">
          <div class="flex justify-between items-start mb-4">
            <div>
              <h3 class="font-bold text-xl text-primary">{{ coupon.code }}</h3>
              <p class="text-sm text-gray-600">{{ coupon.description }}</p>
            </div>
            <span class="text-2xl font-bold text-primary">{{ coupon.discount }}%</span>
          </div>
          <div class="text-sm text-gray-600 space-y-2">
            <p>Valid until: {{ coupon.expires }}</p>
            <p>Used: {{ coupon.used }}/{{ coupon.limit }}</p>
          </div>
          <div class="flex gap-2 mt-4">
            <button class="flex-1 px-3 py-2 border rounded text-sm">Edit</button>
            <button class="flex-1 px-3 py-2 bg-red-50 text-red-600 border border-red-200 rounded text-sm">Disable</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const coupons = ref([
  { id: 1, code: 'SUMMER2024', discount: 20, description: 'Summer discount', expires: 'Dec 31, 2024', used: 145, limit: 500 }
])
</script>