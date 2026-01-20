import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'

// Auth pages
const Login = () => import('../views/auth/Login.vue')
const Register = () => import('../views/auth/Register.vue')

// Public pages
import Home from '../views/public/Home.vue'
import SearchResults from '../views/public/SearchResults.vue'
import HotelDetails from '../views/public/HotelDetails.vue'
import Checkout from '../views/public/Checkout.vue'
import BookingConfirmation from '../views/public/BookingConfirmation.vue'
import BookingSuccess from '../views/public/BookingSuccess.vue'
import UserProfile from '../views/public/UserProfile.vue'

// Feature pages
import RoomService from '../views/public/RoomService.vue'
import OnlineCheckin from '../views/public/OnlineCheckin.vue'
import Room360Tour from '../views/public/Room360Tour.vue'
import ToursTransport from '../views/public/ToursTransport.vue'
import LoyaltyRewards from '../views/public/LoyaltyRewards.vue'
import Reviews from '../views/public/Reviews.vue'
import DigitalInvoice from '../views/public/DigitalInvoice.vue'
import Offers from '../views/public/Offers.vue'
import Concierge from '../views/public/Concierge.vue'
import HelpCenter from '../views/public/HelpCenter.vue'
import SpecialRequests from '../views/public/SpecialRequests.vue'
import BankCardPayment from '../views/public/BankCardPayment.vue'
import QRCodePayment from '../views/public/QRCodePayment.vue'

// Admin pages
import AdminDashboard from '../views/admin/AdminDashboard.vue'
import AdminBookingManagement from '../views/admin/BookingManagement.vue'
import AdminRoomInventory from '../views/admin/RoomInventory.vue'
import AdminContentManagement from '../views/admin/ContentManagement.vue'
import AdminFeedbackManagement from '../views/admin/FeedbackManagement.vue'
import AdminStaffManagement from '../views/admin/StaffManagement.vue'
import AdminCouponManagement from '../views/admin/CouponManagement.vue'
import AdminRevenuePricing from '../views/admin/RevenuePricing.vue'
import AdminRevenueReports from '../views/admin/RevenueReports.vue'
import AdminMarketingCampaigns from '../views/admin/MarketingCampaigns.vue'
import AdminChannelManager from '../views/admin/ChannelManager.vue'
import AdminHousekeepingDashboard from '../views/admin/HousekeepingDashboard.vue'
import AdminLiveSupport from '../views/admin/LiveSupport.vue'

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        { path: '/', name: 'home', component: Home },
        { path: '/login', name: 'login', component: Login },
        { path: '/register', name: 'register', component: Register },
        { path: '/search', name: 'search', component: SearchResults },
        { path: '/hotels/:id', name: 'hotel-details', component: HotelDetails },
        { path: '/checkout', name: 'checkout', component: Checkout, meta: { requiresAuth: true } },
        { path: '/booking/:id/confirmation', name: 'booking-confirmation', component: BookingConfirmation },
        { path: '/booking-success/:id', name: 'booking-success', component: BookingSuccess },
        { path: '/profile', name: 'user-profile', component: UserProfile, meta: { requiresAuth: true } },

        // Feature pages
        { path: '/room-service', name: 'room-service', component: RoomService },
        { path: '/online-checkin', name: 'online-checkin', component: OnlineCheckin },
        { path: '/room-360-tour', name: 'room-360-tour', component: Room360Tour },
        { path: '/transport-tours', name: 'transport-tours', component: ToursTransport },
        { path: '/loyalty-rewards', name: 'loyalty-rewards', component: LoyaltyRewards },
        { path: '/reviews', name: 'reviews', component: Reviews },
        { path: '/digital-invoice', name: 'digital-invoice', component: DigitalInvoice },
        { path: '/offers', name: 'offers', component: Offers },
        { path: '/concierge', name: 'concierge', component: Concierge },
        { path: '/help', name: 'help', component: HelpCenter },
        { path: '/special-requests', name: 'special-requests', component: SpecialRequests },
        { path: '/payment/card', name: 'payment-card', component: BankCardPayment },
        { path: '/payment/qr', name: 'payment-qr', component: QRCodePayment },

        // Admin routes - protected
        {
            path: '/admin',
            meta: { requiresAuth: true, requiresAdmin: true },
            children: [
                { path: 'dashboard', name: 'admin-dashboard', component: AdminDashboard },
                { path: 'bookings', name: 'admin-bookings', component: AdminBookingManagement },
                { path: 'rooms', name: 'admin-rooms', component: AdminRoomInventory },
                { path: 'content', name: 'admin-content', component: AdminContentManagement },
                { path: 'feedback', name: 'admin-feedback', component: AdminFeedbackManagement },
                { path: 'staff', name: 'admin-staff', component: AdminStaffManagement },
                { path: 'coupons', name: 'admin-coupons', component: AdminCouponManagement },
                { path: 'pricing', name: 'admin-pricing', component: AdminRevenuePricing },
                { path: 'reports', name: 'admin-reports', component: AdminRevenueReports },
                { path: 'marketing', name: 'admin-marketing', component: AdminMarketingCampaigns },
                { path: 'channel-manager', name: 'admin-channel', component: AdminChannelManager },
                { path: 'housekeeping', name: 'admin-housekeeping', component: AdminHousekeepingDashboard },
                { path: 'support', name: 'admin-support', component: AdminLiveSupport }
            ]
        }
    ]
})

// Navigation Guard
router.beforeResolve(async (to) => {
    const authStore = useAuthStore()

    // Check if route requires authentication
    if (to.meta.requiresAuth && !authStore.isAuthenticated) {
        return { name: 'login', query: { redirect: to.fullPath } }
    }

    // Check if route requires admin
    if (to.meta.requiresAdmin) {
        // Ensure user data is loaded
        if (!authStore.user && authStore.token) {
            await authStore.fetchUser()
        }

        if (!authStore.isAdmin) {
            return { name: 'home' }
        }
    }
})

export default router
