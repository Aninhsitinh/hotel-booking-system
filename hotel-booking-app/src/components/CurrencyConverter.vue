<template>
  <div class="fixed bottom-24 right-4 z-40">
    <div v-if="showConverter" class="bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 p-6 w-80">
      <div class="flex justify-between items-center mb-4">
        <h3 class="font-bold text-lg text-gray-900 dark:text-white">Currency Converter</h3>
        <button @click="showConverter = false" class="text-gray-500 hover:text-gray-700">
          <span class="material-symbols-outlined">close</span>
        </button>
      </div>

      <div class="space-y-4">
        <!-- From Currency -->
        <div>
          <label class="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">From</label>
          <div class="flex gap-2">
            <input v-model.number="amount" type="number" step="0.01" class="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white" placeholder="Amount" />
            <select v-model="fromCurrency" class="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white">
              <option v-for="curr in currencies" :key="curr.code" :value="curr.code">{{ curr.code }}</option>
            </select>
          </div>
        </div>

        <!-- Swap Button -->
        <div class="flex justify-center">
          <button @click="swapCurrencies" class="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors">
            <span class="material-symbols-outlined text-primary">swap_vert</span>
          </button>
        </div>

        <!-- To Currency -->
        <div>
          <label class="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">To</label>
          <div class="flex gap-2">
            <input :value="convertedAmount" readonly class="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-600 dark:text-white" />
            <select v-model="toCurrency" class="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white">
              <option v-for="curr in currencies" :key="curr.code" :value="curr.code">{{ curr.code }}</option>
            </select>
          </div>
        </div>

        <!-- Exchange Rate Info -->
        <div class="bg-gray-50 dark:bg-gray-700 rounded-lg p-3 text-sm">
          <p class="text-gray-700 dark:text-gray-300">
            1 {{ fromCurrency }} = {{ getRate(fromCurrency, toCurrency).toFixed(4) }} {{ toCurrency }}
          </p>
          <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">Rates updated: {{ lastUpdate }}</p>
        </div>

        <!-- Quick Convert Buttons -->
        <div class="grid grid-cols-3 gap-2">
          <button v-for="quick in [100, 500, 1000]" :key="quick" @click="amount = quick" class="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded text-sm hover:bg-gray-50 dark:hover:bg-gray-700">
            {{ quick }}
          </button>
        </div>
      </div>
    </div>

    <!-- Toggle Button -->
    <button @click="showConverter = !showConverter" class="bg-green-600 text-white p-4 rounded-full shadow-lg hover:bg-green-700 transition-all">
      <span class="material-symbols-outlined">currency_exchange</span>
    </button>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const showConverter = ref(false)
const amount = ref(100)
const fromCurrency = ref('USD')
const toCurrency = ref('VND')
const lastUpdate = ref('Today, 10:00 AM')

const currencies = ref([
  { code: 'USD' },
  { code: 'VND' },
  { code: 'EUR' },
  { code: 'GBP' },
  { code: 'JPY' },
  { code: 'CNY' },
  { code: 'KRW' },
  { code: 'THB' }
])

// Exchange rates relative to USD
const rates = ref({
  USD: 1,
  VND: 24500,
  EUR: 0.92,
  GBP: 0.79,
  JPY: 148.50,
  CNY: 7.25,
  KRW: 1320,
  THB: 35.50
})

const getRate = (from, to) => {
  if (from === to) return 1
  return rates.value[to] / rates.value[from]
}

const convertedAmount = computed(() => {
  if (!amount.value) return 0
  const rate = getRate(fromCurrency.value, toCurrency.value)
  return (amount.value * rate).toFixed(2)
})

const swapCurrencies = () => {
  const temp = fromCurrency.value
  fromCurrency.value = toCurrency.value
  toCurrency.value = temp
}
</script>
