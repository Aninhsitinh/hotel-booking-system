<template>
  <div class="fixed bottom-4 right-4 z-50">
    <div v-if="showPanel" class="bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 p-6 w-80 mb-4">
      <div class="flex justify-between items-center mb-4">
        <h3 class="font-bold text-lg text-gray-900 dark:text-white">
          {{ t.languageCurrency.language }} & {{ t.languageCurrency.currency }}
        </h3>
        <button type="button" @click="showPanel = false" class="text-gray-500 hover:text-gray-700">
          <span class="material-symbols-outlined">close</span>
        </button>
      </div>

      <div class="space-y-4">
        <!-- Language Selection -->
        <div>
          <label class="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
            {{ t.languageCurrency.language }}
          </label>
          <select v-model="selectedLanguage" @change="changeLanguage" class="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white">
            <option v-for="lang in languages" :key="lang.code" :value="lang.code">
              {{ lang.flag }} {{ lang.name }}
            </option>
          </select>
        </div>

        <!-- Currency Selection -->
        <div>
          <label class="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
            {{ t.languageCurrency.currency }}
          </label>
          <select v-model="selectedCurrency" @change="changeCurrency" class="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white">
            <option v-for="curr in currencies" :key="curr.code" :value="curr.code">
              {{ curr.symbol }} {{ curr.code }} - {{ curr.name }}
            </option>
          </select>
        </div>

        <!-- Exchange Rate Info -->
        <div class="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-3">
          <p class="text-sm text-blue-800 dark:text-blue-300">
            1 USD = {{ exchangeRates[selectedCurrency] }} {{ selectedCurrency }}
          </p>
          <p class="text-xs text-blue-600 dark:text-blue-400 mt-1">
            {{ t.languageCurrency.updated }}: {{ lastUpdate }}
          </p>
        </div>

        <button type="button" @click="savePreferences" class="w-full bg-primary text-white font-bold py-3 rounded-lg hover:bg-primary-hover transition-colors">
          {{ t.languageCurrency.savePreferences }}
        </button>
      </div>
    </div>

    <!-- Toggle Button -->
    <button @click="showPanel = !showPanel" class="bg-primary text-white p-4 rounded-full shadow-lg hover:bg-primary-hover transition-all">
      <span class="material-symbols-outlined">language</span>
    </button>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useLanguageStore } from '@/stores/language'

const languageStore = useLanguageStore()
const showPanel = ref(false)

// Use store's reactive state
const selectedLanguage = ref(languageStore.currentLanguage)
const selectedCurrency = ref(languageStore.currentCurrency)
const lastUpdate = ref('Just now')

// Get data from store
const languages = computed(() => languageStore.languages)
const currencies = computed(() => languageStore.currencies)
const exchangeRates = computed(() => languageStore.exchangeRates)
const t = computed(() => languageStore.t)

// Load initial values from store
onMounted(() => {
  selectedLanguage.value = languageStore.currentLanguage
  selectedCurrency.value = languageStore.currentCurrency
})

const changeLanguage = () => {
  languageStore.setLanguage(selectedLanguage.value)
}

const changeCurrency = () => {
  languageStore.setCurrency(selectedCurrency.value)
}

const savePreferences = () => {
  languageStore.setLanguage(selectedLanguage.value)
  languageStore.setCurrency(selectedCurrency.value)
  showPanel.value = false
  
  // Show success message in current language
  const message = selectedLanguage.value === 'vi' ? 'Đã lưu tùy chọn!' : 'Preferences saved!'
  alert(message)
}
</script>
