<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center p-4">
    <div class="max-w-md w-full bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
      <div class="text-center mb-8">
        <div class="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
          <span class="material-symbols-outlined text-3xl text-primary">qr_code_2</span>
        </div>
        <h1 class="text-2xl font-bold text-gray-900 dark:text-white mb-2">QR Code Payment</h1>
        <p class="text-gray-600 dark:text-gray-400">Scan to pay ${{ totalAmount }}</p>
      </div>

      <div class="bg-white p-6 rounded-xl mb-6">
        <div class="w-64 h-64 bg-gray-100 mx-auto flex items-center justify-center rounded-lg">
          <span class="material-symbols-outlined text-9xl text-gray-400">qr_code_scanner</span>
        </div>
        <p class="text-center text-sm text-gray-600 mt-4">Scan with VNPay, MoMo, or ZaloPay</p>
      </div>

      <div class="space-y-3 text-sm text-gray-600 dark:text-gray-400">
        <div class="flex items-center gap-2">
          <span class="material-symbols-outlined text-green-500">check_circle</span>
          <span>Instant confirmation</span>
        </div>
        <div class="flex items-center gap-2">
          <span class="material-symbols-outlined text-green-500">check_circle</span>
          <span>Secure payment</span>
        </div>
      </div>

      <button @click="goBack" class="w-full mt-6 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-bold py-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
        Use Different Method
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const totalAmount = ref(route.query.amount || '0')

const goBack = () => {
  router.back()
}
</script>
