import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import vi from '@/i18n/vi'
import en from '@/i18n/en'

export const useLanguageStore = defineStore('language', () => {
    // State
    const currentLanguage = ref(localStorage.getItem('language') || 'vi')
    const currentCurrency = ref(localStorage.getItem('currency') || 'VND')

    // Available languages
    const languages = ref([
        { code: 'en', name: 'English', flag: '🇬🇧' },
        { code: 'vi', name: 'Tiếng Việt', flag: '🇻🇳' },
        { code: 'ja', name: '日本語', flag: '🇯🇵' },
        { code: 'ko', name: '한국어', flag: '🇰🇷' },
        { code: 'zh', name: '中文', flag: '🇨🇳' }
    ])

    // Available currencies
    const currencies = ref([
        { code: 'USD', name: 'US Dollar', symbol: '$' },
        { code: 'VND', name: 'Vietnamese Dong', symbol: '₫' },
        { code: 'EUR', name: 'Euro', symbol: '€' },
        { code: 'GBP', name: 'British Pound', symbol: '£' },
        { code: 'JPY', name: 'Japanese Yen', symbol: '¥' }
    ])

    // Exchange rates (would be fetched from API in production)
    const exchangeRates = ref({
        USD: 1,
        VND: 24500,
        EUR: 0.92,
        GBP: 0.79,
        JPY: 148
    })

    // Translation dictionary
    const translations = {
        vi,
        en
    }

    // Computed: Get current translations
    const t = computed(() => {
        return translations[currentLanguage.value] || translations.vi
    })

    // Computed: Get current currency info
    const currency = computed(() => {
        return currencies.value.find(c => c.code === currentCurrency.value) || currencies.value[1]
    })

    // Actions
    function setLanguage(langCode) {
        currentLanguage.value = langCode
        localStorage.setItem('language', langCode)
        // Update HTML lang attribute
        document.documentElement.lang = langCode
    }

    function setCurrency(currCode) {
        currentCurrency.value = currCode
        localStorage.setItem('currency', currCode)
    }

    // Format price with current currency
    function formatPrice(amount) {
        const curr = currency.value
        const convertedAmount = amount * exchangeRates.value[curr.code]

        if (curr.code === 'VND') {
            return `${Math.round(convertedAmount).toLocaleString('vi-VN')}₫`
        }

        return `${curr.symbol}${convertedAmount.toLocaleString('en-US', {
            minimumFractionDigits: 0,
            maximumFractionDigits: 2
        })}`
    }

    return {
        currentLanguage,
        currentCurrency,
        languages,
        currencies,
        exchangeRates,
        t,
        currency,
        setLanguage,
        setCurrency,
        formatPrice
    }
})
