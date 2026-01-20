<template>
  <div class="bg-background-light dark:bg-background-dark font-display text-slate-dark antialiased min-h-screen flex flex-col">
    <!-- Header with Progress -->
    <header class="sticky top-0 z-50 flex items-center justify-between border-b border-rose-100 bg-white/90 backdrop-blur-md px-6 py-4 lg:px-12 shadow-sm">
      <div class="flex items-center gap-3 text-primary">
        <span class="material-symbols-outlined text-3xl">local_florist</span>
        <span class="font-serif text-xl font-bold tracking-tight text-slate-800">RoseSuites</span>
      </div>
      
      <!-- Progress Steps -->
      <div class="hidden items-center gap-4 text-sm font-medium lg:flex">
        <div class="flex items-center gap-2 text-slate-400">
          <span class="flex h-6 w-6 items-center justify-center rounded-full bg-rose-50 text-xs text-rose-300">1</span>
          <span class="text-rose-300">Search</span>
        </div>
        <div class="h-px w-8 bg-rose-100"></div>
        <div class="flex items-center gap-2 text-slate-400">
          <span class="flex h-6 w-6 items-center justify-center rounded-full bg-rose-50 text-xs text-rose-300">2</span>
          <span class="text-rose-300">Select</span>
        </div>
        <div class="h-px w-8 bg-rose-100"></div>
        <div class="flex items-center gap-2 text-primary">
          <span class="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs text-white shadow-md">3</span>
          <span>Checkout</span>
        </div>
        <div class="h-px w-8 bg-rose-100"></div>
        <div class="flex items-center gap-2 text-slate-400">
          <span class="flex h-6 w-6 items-center justify-center rounded-full bg-rose-50 text-xs text-rose-300">4</span>
          <span class="text-rose-300">Done</span>
        </div>
      </div>
      
      <div class="flex items-center gap-4">
        <button @click="goBack" class="flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-primary transition-colors">
          <span class="material-symbols-outlined text-[20px]">arrow_back</span>
          <span class="hidden sm:inline">Back to Hotel</span>
        </button>
      </div>
    </header>

    <!-- Main Checkout Content -->
    <main class="flex-grow px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <div class="mx-auto max-w-7xl">
        <div class="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <!-- Left Column - Forms -->
          <div class="lg:col-span-7 xl:col-span-8 flex flex-col gap-10">
            <div class="space-y-2">
              <h1 class="font-serif text-3xl font-bold text-slate-800 md:text-4xl">Secure Checkout</h1>
              <p class="text-slate-500">Complete your reservation details below.</p>
            </div>

            <!-- Guest Information -->
            <section class="rounded-xl bg-white p-6 shadow-soft border border-rose-50 md:p-8">
              <div class="mb-6 flex items-center gap-3 border-b border-rose-100 pb-4">
                <div class="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary font-bold">1</div>
                <h2 class="font-serif text-xl font-bold text-slate-800">Guest Information</h2>
              </div>
              
              <div class="grid gap-6 md:grid-cols-2">
                <label class="block">
                  <span class="mb-2 block text-sm font-semibold text-slate-600">First Name</span>
                  <input v-model="guestInfo.firstName" class="form-input w-full rounded-lg border-rose-100 bg-rose-50/50 px-4 py-3 text-slate-800 focus:border-primary focus:bg-white focus:ring-primary/20" placeholder="First name" type="text" required />
                </label>
                
                <label class="block">
                  <span class="mb-2 block text-sm font-semibold text-slate-600">Last Name</span>
                  <input v-model="guestInfo.lastName" class="form-input w-full rounded-lg border-rose-100 bg-rose-50/50 px-4 py-3 text-slate-800 focus:border-primary focus:bg-white focus:ring-primary/20" placeholder="Last name" type="text" required />
                </label>
                
                <label class="block">
                  <span class="mb-2 block text-sm font-semibold text-slate-600">Email Address</span>
                  <div class="relative">
                    <span class="material-symbols-outlined absolute left-3 top-3.5 text-rose-300 text-[20px]">mail</span>
                    <input v-model="guestInfo.email" class="form-input w-full rounded-lg border-rose-100 bg-rose-50/50 pl-10 pr-4 py-3 text-slate-800 focus:border-primary focus:bg-white focus:ring-primary/20" placeholder="email@example.com" type="email" required />
                  </div>
                </label>
                
                <label class="block">
                  <span class="mb-2 block text-sm font-semibold text-slate-600">Phone Number</span>
                  <div class="relative">
                    <span class="material-symbols-outlined absolute left-3 top-3.5 text-rose-300 text-[20px]">call</span>
                    <input v-model="guestInfo.phone" class="form-input w-full rounded-lg border-rose-100 bg-rose-50/50 pl-10 pr-4 py-3 text-slate-800 focus:border-primary focus:bg-white focus:ring-primary/20" placeholder="+84 (555) 000-0000" type="tel" required />
                  </div>
                </label>
                
                <label class="block md:col-span-2">
                  <span class="mb-2 block text-sm font-semibold text-slate-600">Special Requests (Optional)</span>
                  <textarea v-model="guestInfo.specialRequests" class="form-textarea w-full rounded-lg border-rose-100 bg-rose-50/50 px-4 py-3 text-slate-800 focus:border-primary focus:bg-white focus:ring-primary/20" placeholder="Dietary restrictions, early check-in, etc." rows="3"></textarea>
                </label>
              </div>
            </section>

            <!-- Payment Details -->
            <section class="rounded-xl bg-white p-6 shadow-soft border border-rose-50 md:p-8">
              <div class="mb-6 flex items-center justify-between border-b border-rose-100 pb-4">
                <div class="flex items-center gap-3">
                  <div class="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary font-bold">2</div>
                  <h2 class="font-serif text-xl font-bold text-slate-800">Payment Details</h2>
                </div>
                <div class="flex items-center gap-1 text-xs text-primary font-medium bg-rose-50 px-2 py-1 rounded border border-rose-100">
                  <span class="material-symbols-outlined text-[16px]">lock</span>
                  Secure SSL
                </div>
              </div>
              
              <!-- Payment Method Selection -->
              <div class="mb-8 grid grid-cols-3 gap-4">
                <label class="cursor-pointer relative">
                  <input v-model="paymentMethod" value="card" class="peer sr-only" type="radio" />
                  <div class="flex flex-col items-center justify-center rounded-lg border-2 border-rose-50 bg-rose-50/30 p-4 transition-all peer-checked:border-primary peer-checked:bg-rose-50/50 peer-checked:shadow-sm hover:bg-rose-50/50">
                    <span class="material-symbols-outlined mb-2 text-3xl text-slate-400">credit_card</span>
                    <span class="text-sm font-bold text-slate-600">Credit Card</span>
                  </div>
                  <div class="absolute top-2 right-2 hidden peer-checked:block text-primary">
                    <span class="material-symbols-outlined text-[20px]">check_circle</span>
                  </div>
                </label>
                
                <label class="cursor-pointer relative">
                  <input v-model="paymentMethod" value="paypal" class="peer sr-only" type="radio" />
                  <div class="flex flex-col items-center justify-center rounded-lg border-2 border-rose-50 bg-rose-50/30 p-4 transition-all peer-checked:border-primary peer-checked:bg-rose-50/50 hover:bg-rose-50/50">
                    <span class="material-symbols-outlined mb-2 text-3xl text-slate-400">account_balance_wallet</span>
                    <span class="text-sm font-bold text-slate-600">PayPal</span>
                  </div>
                </label>
                
                <label class="cursor-pointer relative">
                  <input v-model="paymentMethod" value="property" class="peer sr-only" type="radio" />
                  <div class="flex flex-col items-center justify-center rounded-lg border-2 border-rose-50 bg-rose-50/30 p-4 transition-all peer-checked:border-primary peer-checked:bg-rose-50/50 hover:bg-rose-50/50">
                    <span class="material-symbols-outlined mb-2 text-3xl text-slate-400">storefront</span>
                    <span class="text-sm font-bold text-slate-600">At Property</span>
                  </div>
                </label>
              </div>
              
              <!-- Card Details (shown if card selected) -->
              <div v-if="paymentMethod === 'card'" class="grid gap-6">
                <label class="block">
                  <span class="mb-2 block text-sm font-semibold text-slate-600">Cardholder Name</span>
                  <input v-model="cardInfo.name" class="form-input w-full rounded-lg border-rose-100 bg-rose-50/50 px-4 py-3 text-slate-800 focus:border-primary focus:bg-white focus:ring-primary/20" placeholder="Name on card" type="text" />
                </label>
                
                <label class="block">
                  <span class="mb-2 block text-sm font-semibold text-slate-600">Card Number</span>
                  <div class="relative">
                    <span class="material-symbols-outlined absolute left-3 top-3.5 text-rose-300 text-[20px]">credit_card</span>
                    <input v-model="cardInfo.number" class="form-input w-full rounded-lg border-rose-100 bg-rose-50/50 pl-10 pr-4 py-3 text-slate-800 focus:border-primary focus:bg-white focus:ring-primary/20" placeholder="1234 5678 9012 3456" type="text" maxlength="19" />
                  </div>
                </label>
                
                <div class="grid grid-cols-2 gap-6">
                  <label class="block">
                    <span class="mb-2 block text-sm font-semibold text-slate-600">Expiration</span>
                    <input v-model="cardInfo.expiry" class="form-input w-full rounded-lg border-rose-100 bg-rose-50/50 px-4 py-3 text-slate-800 focus:border-primary focus:bg-white focus:ring-primary/20" placeholder="MM / YY" type="text" />
                  </label>
                  
                  <label class="block">
                    <span class="mb-2 block text-sm font-semibold text-slate-600">CVC</span>
                    <input v-model="cardInfo.cvc" class="form-input w-full rounded-lg border-rose-100 bg-rose-50/50 px-4 py-3 text-slate-800 focus:border-primary focus:bg-white focus:ring-primary/20" placeholder="123" type="text" maxlength="4" />
                  </label>
                </div>
              </div>
            </section>

            <!-- Terms & Submit -->
            <div class="flex flex-col gap-6 pt-4">
              <label class="flex items-start gap-3 rounded-lg border border-transparent p-4 hover:bg-white transition-colors">
                <input v-model="agreedToTerms" class="mt-1 h-5 w-5 rounded border-rose-300 text-primary focus:ring-primary/20" type="checkbox" />
                <span class="text-sm text-slate-500">
                  I agree to the <a href="#" class="font-semibold text-primary underline">Terms of Service</a> and <a href="#" class="font-semibold text-primary underline">Cancellation Policy</a>.
                </span>
              </label>
              
              <button @click="confirmBooking" :disabled="!canSubmit || isSubmitting" class="group flex w-full items-center justify-center gap-3 rounded-lg bg-primary px-8 py-5 text-lg font-bold text-white shadow-lg shadow-primary/30 transition-all hover:bg-primary-hover disabled:opacity-50 disabled:cursor-not-allowed">
                <span v-if="!isSubmitting">Confirm & Pay ${{ totalPrice }}</span>
                <span v-else>Processing...</span>
                <span v-if="!isSubmitting" class="material-symbols-outlined transition-transform group-hover:translate-x-1">arrow_forward</span>
              </button>
              
              <div class="flex justify-center items-center gap-2 text-slate-400 text-sm">
                <span class="material-symbols-outlined text-[18px]">verified_user</span>
                Your booking is 100% secure
              </div>
            </div>
          </div>

          <!-- Right Column - Booking Summary -->
          <div class="lg:col-span-5 xl:col-span-4">
            <div v-if="bookingData" class="sticky top-28 space-y-6">
              <div class="overflow-hidden rounded-xl bg-white shadow-soft border border-rose-50">
                <div v-if="bookingData.hotel?.images?.[0]" class="relative h-48 w-full">
                  <img :src="bookingData.hotel.images[0]" :alt="bookingData.hotel.name" class="h-full w-full object-cover" />
                  <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div class="absolute bottom-4 left-4 text-white">
                    <h3 class="font-serif text-xl font-bold">{{ bookingData.hotel.name }}</h3>
                    <div class="mt-1 flex items-center gap-1 text-sm">
                      <span class="material-symbols-outlined text-[16px]">location_on</span>
                      {{ bookingData.hotel.location?.city }}
                    </div>
                  </div>
                </div>
                
                <div class="p-6">
                  <div class="mb-6 space-y-4 border-b border-rose-100 pb-6">
                    <div class="flex items-start gap-4">
                      <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-rose-50 text-primary">
                        <span class="material-symbols-outlined">king_bed</span>
                      </div>
                      <div>
                        <p class="text-sm font-medium text-slate-500">Room Type</p>
                        <p class="font-bold text-slate-800">{{ bookingData.room?.type }}</p>
                        <p class="text-xs text-slate-400">{{ bookingData.room?.size }}m² • Max {{ bookingData.room?.maxGuests }} guests</p>
                      </div>
                    </div>
                    
                    <div class="flex items-start gap-4">
                      <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-rose-50 text-primary">
                        <span class="material-symbols-outlined">calendar_month</span>
                      </div>
                      <div>
                        <p class="text-sm font-medium text-slate-500">Dates</p>
                        <p class="font-bold text-slate-800">{{ formatDateRange(bookingData.checkIn, bookingData.checkOut) }}</p>
                        <p class="text-xs text-slate-400">{{ nights }} Nights • {{ bookingData.guests }} Guests</p>
                      </div>
                    </div>
                  </div>
                  
                  <div class="space-y-3 text-sm">
                    <div class="flex justify-between text-slate-600">
                      <span>${{ bookingData.room?.price }} × {{ nights }} nights</span>
                      <span>${{ roomTotal }}</span>
                    </div>
                    <div class="flex justify-between text-slate-600">
                      <span>Service fee</span>
                      <span>${{ serviceFee }}</span>
                    </div>
                    <div class="flex justify-between text-slate-600">
                      <span>Taxes</span>
                      <span>${{ taxes }}</span>
                    </div>
                    <div class="my-4 h-px border-t border-dashed border-rose-200"></div>
                    <div class="flex items-end justify-between">
                      <div>
                        <span class="block text-xs font-medium text-slate-500">Total (USD)</span>
                        <span class="font-serif text-2xl font-bold text-primary">${{ totalPrice }}</span>
                      </div>
                      <div class="text-xs text-slate-400">Includes taxes & fees</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>

    <footer class="border-t border-rose-100 bg-white py-8 text-center text-sm text-slate-400">
      <p>© 2024 RoseSuites Inc. All rights reserved.</p>
    </footer>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import api from '../../services/api'

const route = useRoute()
const router = useRouter()

const guestInfo = ref({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  specialRequests: ''
})

const paymentMethod = ref('card')
const cardInfo = ref({
  name: '',
  number: '',
  expiry: '',
  cvc: ''
})

const agreedToTerms = ref(false)
const isSubmitting = ref(false)
const bookingData = ref(null)

const nights = computed(() => {
  if (!bookingData.value) return 0
  const checkIn = new Date(bookingData.value.checkIn)
  const checkOut = new Date(bookingData.value.checkOut)
  return Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24))
})

const roomTotal = computed(() => {
  return bookingData.value?.room?.price * nights.value || 0
})

const serviceFee = computed(() => Math.round(roomTotal.value * 0.05))
const taxes = computed(() => Math.round(roomTotal.value * 0.10))
const totalPrice = computed(() => roomTotal.value + serviceFee.value + taxes.value)

const canSubmit = computed(() => {
  return agreedToTerms.value && 
         guestInfo.value.firstName && 
         guestInfo.value.lastName && 
         guestInfo.value.email && 
         guestInfo.value.phone &&
         (paymentMethod.value !== 'card' || (cardInfo.value.name && cardInfo.value.number && cardInfo.value.expiry && cardInfo.value.cvc))
})

const fetchBookingData = async () => {
  try {
    const [hotelRes, roomRes] = await Promise.all([
      api.get(`/hotels/${route.query.hotelId}`),
      api.get(`/rooms/${route.query.roomId}`)
    ])
    
    bookingData.value = {
      hotel: hotelRes.data,
      room: roomRes.data,
      checkIn: route.query.checkIn || new Date().toISOString(),
      checkOut: route.query.checkOut || new Date(Date.now() + 86400000 * 2).toISOString(),
      guests: parseInt(route.query.guests) || 2
    }
  } catch (error) {
    console.error('Error fetching booking data:', error)
  }
}

const confirmBooking = async () => {
  if (!canSubmit.value) return
  
  isSubmitting.value = true
  try {
    const response = await api.post('/bookings', {
      hotelId: route.query.hotelId,
      roomId: route.query.roomId,
      checkIn: bookingData.value.checkIn,
      checkOut: bookingData.value.checkOut,
      guests: bookingData.value.guests,
      guestInfo: guestInfo.value,
      paymentMethod: paymentMethod.value,
      totalPrice: totalPrice.value
    })
    
    router.push(`/booking/${response.data._id}/confirmation`)
  } catch (error) {
    console.error('Error creating booking:', error)
    alert('Booking failed. Please try again.')
  } finally {
    isSubmitting.value = false
  }
}

const goBack = () => {
  router.back()
}

const formatDateRange = (checkIn, checkOut) => {
  if (!checkIn || !checkOut) return ''
  const options = { month: 'short', day: 'numeric', year: 'numeric' }
  const start = new Date(checkIn).toLocaleDateString('en-US', options)
  const end = new Date(checkOut).toLocaleDateString('en-US', options)
  return `${start} - ${end}`
}

onMounted(() => {
  if (!route.query.hotelId || !route.query.roomId) {
    router.push('/search')
    return
  }
  fetchBookingData()
})
</script>
