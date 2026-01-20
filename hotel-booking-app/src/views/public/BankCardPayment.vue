<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center p-4">
    <div class="max-w-md w-full bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
      <div class="text-center mb-8">
        <div class="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
          <span class="material-symbols-outlined text-3xl text-primary">credit_card</span>
        </div>
        <h1 class="text-2xl font-bold text-gray-900 dark:text-white mb-2">Card Payment</h1>
        <p class="text-gray-600 dark:text-gray-400">Total: ${{ totalAmount }}</p>
      </div>

      <form @submit.prevent="processPayment" class="space-y-6">
        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Card Number</label>
          <input v-model="cardNumber" type="text" placeholder="1234 5678 9012 3456" maxlength="19" class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary dark:bg-gray-700" required />
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Expiry Date</label>
            <input v-model="expiryDate" type="text" placeholder="MM/YY" maxlength="5" class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary dark:bg-gray-700" required />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">CVV</label>
            <input v-model="cvv" type="text" placeholder="123" maxlength="4" class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary dark:bg-gray-700" required />
          </div>
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Cardholder Name</label>
          <input v-model="cardholderName" type="text" placeholder="NGUYEN VAN A" class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary dark:bg-gray-700" required />
        </div>

        <button type="submit" :disabled="processing" class="w-full bg-primary hover:bg-primary-hover text-white font-bold py-4 rounded-lg transition-colors disabled:opacity-50">
          {{ processing ? 'Processing...' : `Pay $${totalAmount}` }}
        </button>
      </form>

      <div class="mt-6 flex items-center justify-center gap-2 text-sm text-gray-500">
        <span class="material-symbols-outlined text-lg">lock</span>
        <span>Secured by SSL encryption</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const totalAmount = ref(route.query.amount || '0')
const cardNumber = ref('')
const expiryDate = ref('')
const cvv = ref('')
const cardholderName = ref('')
const processing = ref(false)

const processPayment = async () => {
  processing.value = true
  // Simulate payment processing
  setTimeout(() => {
    router.push('/booking/confirmation')
  }, 2000)
}
</script>
