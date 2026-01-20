import { defineStore } from 'pinia'
import { ref } from 'vue'
import api from '../services/api'

export const useHotelStore = defineStore('hotel', () => {
    const hotels = ref([])
    const selectedHotel = ref(null)
    const rooms = ref([])
    const reviews = ref([])
    const loading = ref(false)
    const error = ref(null)
    const searchFilters = ref({
        destination: '',
        dates: {
            checkin: null,
            checkout: null
        },
        guests: {
            adults: 2,
            children: 0,
            rooms: 1
        },
        priceRange: { min: 0, max: 10000 },
        selectedRatings: [],
        selectedAmenities: []
    })

    async function fetchHotels(params = {}) {
        loading.value = true
        error.value = null
        try {
            const response = await api.get('/hotels', { params })
            hotels.value = response.data
            return response.data
        } catch (err) {
            error.value = err.message
            console.error('Error fetching hotels:', err)
            return []
        } finally {
            loading.value = false
        }
    }

    async function searchHotels(searchParams = {}) {
        loading.value = true
        error.value = null
        try {
            const response = await api.get('/hotels/search', { params: searchParams })
            hotels.value = response.data
            return response.data
        } catch (err) {
            error.value = err.message
            console.error('Error searching hotels:', err)
            return []
        } finally {
            loading.value = false
        }
    }

    async function fetchHotelById(id) {
        loading.value = true
        error.value = null
        try {
            const response = await api.get(`/hotels/${id}`)
            selectedHotel.value = response.data
            return response.data
        } catch (err) {
            error.value = err.message
            console.error('Error fetching hotel:', err)
            return null
        } finally {
            loading.value = false
        }
    }

    function setHotels(hotelsList) {
        hotels.value = hotelsList
    }

    function setSelectedHotel(hotel) {
        selectedHotel.value = hotel
    }

    function updateSearchFilters(filters) {
        searchFilters.value = { ...searchFilters.value, ...filters }
    }

    function clearError() {
        error.value = null
    }

    return {
        hotels,
        selectedHotel,
        searchFilters,
        loading,
        error,
        fetchHotels,
        searchHotels,
        fetchHotelById,
        setHotels,
        setSelectedHotel,
        updateSearchFilters,
        clearError
    }
})
