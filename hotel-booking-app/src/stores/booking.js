import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useBookingStore = defineStore('booking', () => {
    const currentBooking = ref(null)
    const bookingHistory = ref([])

    function setCurrentBooking(booking) {
        currentBooking.value = booking
    }

    function addToHistory(booking) {
        bookingHistory.value.push(booking)
    }

    function clearCurrentBooking() {
        currentBooking.value = null
    }

    return {
        currentBooking,
        bookingHistory,
        setCurrentBooking,
        addToHistory,
        clearCurrentBooking
    }
})
