<template>
  <div class="flex h-screen w-full bg-background-light dark:bg-background-dark">
    <!-- Sidebar -->
    <aside class="w-64 h-full hidden lg:flex flex-col bg-surface-light dark:bg-surface-dark border-r border-pink-100 dark:border-slate-800 z-20">
      <div class="p-6 flex items-center gap-3">
        <div class="bg-primary aspect-square rounded-lg size-10 flex items-center justify-center text-white shadow-md shadow-primary/20">
          <span class="material-symbols-outlined">hotel</span>
        </div>
        <div>
          <h1 class="font-serif text-lg font-bold text-gray-800 dark:text-white leading-none">Grand Luxe</h1>
          <p class="text-xs text-gray-500 font-medium tracking-wide uppercase mt-1">Admin Panel</p>
        </div>
      </div>
      <nav class="flex-1 px-4 py-2 flex flex-col gap-1 overflow-y-auto">
        <div class="text-xs font-semibold text-gray-400 uppercase tracking-wider px-3 mb-2 mt-2">Main Menu</div>
        <router-link to="/admin/dashboard" class="flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-pink-50 dark:hover:bg-slate-800 group transition-colors">
          <span class="material-symbols-outlined text-gray-400 group-hover:text-primary">grid_view</span>
          <span class="text-sm font-medium text-gray-600 dark:text-slate-300 group-hover:text-primary dark:group-hover:text-primary-light">Dashboard</span>
        </router-link>
        <router-link to="/admin/bookings" class="flex items-center gap-3 px-3 py-3 rounded-xl bg-primary/10 dark:bg-primary/20">
          <span class="material-symbols-outlined filled text-primary dark:text-primary-light">calendar_month</span>
          <span class="text-sm font-medium text-primary dark:text-primary-light">Bookings</span>
        </router-link>
        <router-link to="/admin/rooms" class="flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-pink-50 dark:hover:bg-slate-800 group transition-colors">
          <span class="material-symbols-outlined text-gray-400 group-hover:text-primary">meeting_room</span>
          <span class="text-sm font-medium text-gray-600 dark:text-slate-300 group-hover:text-primary dark:group-hover:text-primary-light">Rooms</span>
        </router-link>
      </nav>
    </aside>

    <!-- Main Content -->
    <main class="flex-1 flex flex-col h-full overflow-hidden relative">
      <div class="flex-1 overflow-y-auto p-6 md:p-10 scroll-smooth">
        <div class="max-w-[1200px] mx-auto space-y-8">
          <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2 class="font-serif text-3xl md:text-4xl font-bold text-gray-800 dark:text-white tracking-tight">Booking Management</h2>
              <p class="mt-2 text-gray-500 dark:text-slate-400 text-base max-w-lg">Manage reservations, track occupancy, and handle guest requests from a single dashboard.</p>
            </div>
            <div class="flex gap-3">
              <button class="flex items-center gap-2 px-5 py-2.5 bg-white dark:bg-surface-dark border border-pink-200 dark:border-slate-600 rounded-xl text-gray-700 dark:text-slate-200 font-medium hover:bg-pink-50 dark:hover:bg-slate-700 transition shadow-sm">
                <span class="material-symbols-outlined text-[20px] text-rose-gold">file_download</span>
                Export
              </button>
              <button class="flex items-center gap-2 px-5 py-2.5 bg-rose-gold hover:bg-rose-gold-hover text-white rounded-xl font-medium transition shadow-lg shadow-rose-gold/30">
                <span class="material-symbols-outlined text-[20px]">add</span>
                New Booking
              </button>
            </div>
          </div>

          <!-- Stats Cards -->
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div class="bg-surface-light dark:bg-surface-dark p-6 rounded-2xl border border-pink-100 dark:border-slate-700 shadow-soft flex flex-col justify-between h-32 relative overflow-hidden group">
              <div class="flex justify-between items-start z-10">
                <div>
                  <p class="text-gray-500 dark:text-slate-400 font-medium text-sm">Upcoming Arrivals</p>
                  <h3 class="text-3xl font-bold text-gray-800 dark:text-white mt-1">12</h3>
                </div>
                <span class="flex items-center justify-center size-10 rounded-full bg-primary-light text-primary">
                  <span class="material-symbols-outlined">flight_land</span>
                </span>
              </div>
              <div class="flex items-center gap-1 text-xs font-medium text-primary bg-pink-50 w-fit px-2 py-1 rounded-lg z-10">
                <span class="material-symbols-outlined text-[14px]">trending_up</span>
                +24% vs last week
              </div>
            </div>
            
            <div class="bg-surface-light dark:bg-surface-dark p-6 rounded-2xl border border-pink-100 dark:border-slate-700 shadow-soft flex flex-col justify-between h-32 relative overflow-hidden group">
              <div class="flex justify-between items-start z-10">
                <div>
                  <p class="text-gray-500 dark:text-slate-400 font-medium text-sm">Pending Requests</p>
                  <h3 class="text-3xl font-bold text-gray-800 dark:text-white mt-1">5</h3>
                </div>
                <span class="flex items-center justify-center size-10 rounded-full bg-peach/20 text-peach-dark">
                  <span class="material-symbols-outlined">hourglass_empty</span>
                </span>
              </div>
              <div class="flex items-center gap-1 text-xs font-medium text-peach-dark bg-orange-50 w-fit px-2 py-1 rounded-lg z-10">
                Requires attention
              </div>
            </div>

            <div class="bg-surface-light dark:bg-surface-dark p-6 rounded-2xl border border-pink-100 dark:border-slate-700 shadow-soft flex flex-col justify-between h-32 relative overflow-hidden group">
              <div class="flex justify-between items-start z-10">
                <div>
                  <p class="text-gray-500 dark:text-slate-400 font-medium text-sm">Occupancy Rate</p>
                  <h3 class="text-3xl font-bold text-gray-800 dark:text-white mt-1">85%</h3>
                </div>
                <span class="flex items-center justify-center size-10 rounded-full bg-gray-100 dark:bg-slate-700 text-gray-500 dark:text-slate-300">
                  <span class="material-symbols-outlined">analytics</span>
                </span>
              </div>
              <div class="w-full bg-gray-100 dark:bg-slate-700 h-1.5 rounded-full mt-auto z-10">
                <div class="bg-primary h-1.5 rounded-full" style="width: 85%"></div>
              </div>
            </div>
          </div>

          <!-- Bookings Table -->
          <div class="bg-surface-light dark:bg-surface-dark rounded-2xl border border-pink-100 dark:border-slate-700 shadow-soft overflow-hidden">
            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse">
                <thead>
                  <tr class="border-b border-pink-200 dark:border-slate-700/50 bg-pink-100 dark:bg-surface-dark">
                    <th class="py-4 px-6 text-xs font-semibold uppercase tracking-wider text-primary-hover dark:text-slate-400">Booking ID</th>
                    <th class="py-4 px-6 text-xs font-semibold uppercase tracking-wider text-primary-hover dark:text-slate-400">Guest</th>
                    <th class="py-4 px-6 text-xs font-semibold uppercase tracking-wider text-primary-hover dark:text-slate-400">Room Type</th>
                    <th class="py-4 px-6 text-xs font-semibold uppercase tracking-wider text-primary-hover dark:text-slate-400">Dates</th>
                    <th class="py-4 px-6 text-xs font-semibold uppercase tracking-wider text-primary-hover dark:text-slate-400">Price</th>
                    <th class="py-4 px-6 text-xs font-semibold uppercase tracking-wider text-primary-hover dark:text-slate-400">Status</th>
                    <th class="py-4 px-6 text-xs font-semibold uppercase tracking-wider text-primary-hover dark:text-slate-400 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-pink-50 dark:divide-slate-800">
                  <tr v-for="booking in bookings" :key="booking.id" class="group hover:bg-pink-50/60 transition-colors cursor-pointer">
                    <td class="py-4 px-6">
                      <span class="font-mono text-sm text-gray-500">{{ booking.id }}</span>
                    </td>
                    <td class="py-4 px-6">
                      <div class="flex items-center gap-3">
                        <div class="size-9 rounded-full bg-pink-100 flex items-center justify-center text-primary font-bold text-xs">
                          {{ booking.guestInitials }}
                        </div>
                        <div class="flex flex-col">
                          <span class="text-sm font-semibold text-gray-800 dark:text-white group-hover:text-primary transition-colors">{{ booking.guestName }}</span>
                          <span class="text-xs text-gray-500">{{ booking.guestEmail }}</span>
                        </div>
                      </div>
                    </td>
                    <td class="py-4 px-6">
                      <span class="text-sm font-medium text-gray-700 dark:text-slate-300">{{ booking.roomType }}</span>
                    </td>
                    <td class="py-4 px-6">
                      <div class="flex flex-col text-sm text-gray-600 dark:text-slate-400">
                        <span>{{ booking.dates }}</span>
                        <span class="text-xs text-gray-400">{{ booking.nights }} Nights</span>
                      </div>
                    </td>
                    <td class="py-4 px-6">
                      <span class="text-sm font-bold text-gray-800 dark:text-white">{{ booking.price }}</span>
                    </td>
                    <td class="py-4 px-6">
                      <span :class="booking.statusClass">
                        <span class="size-1.5 rounded-full" :class="booking.statusDotClass"></span>
                        {{ booking.status }}
                      </span>
                    </td>
                    <td class="py-4 px-6 text-right">
                      <button class="p-2 text-rose-gold hover:text-white hover:bg-rose-gold rounded-full transition-colors">
                        <span class="material-symbols-outlined text-[20px]">more_vert</span>
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div class="flex flex-col sm:flex-row items-center justify-between p-4 border-t border-pink-100 dark:border-slate-700 bg-pink-50/30 dark:bg-surface-dark">
              <span class="text-xs text-gray-500 mb-4 sm:mb-0">Showing <span class="font-bold text-gray-800 dark:text-white">1-5</span> of <span class="font-bold text-gray-800 dark:text-white">128</span> bookings</span>
              <div class="flex items-center gap-2">
                <button class="p-2 text-gray-400 hover:text-primary disabled:opacity-50">
                  <span class="material-symbols-outlined text-[20px]">chevron_left</span>
                </button>
                <button class="size-8 rounded-lg flex items-center justify-center text-sm font-medium bg-primary text-white shadow-sm">1</button>
                <button class="size-8 rounded-lg flex items-center justify-center text-sm font-medium text-gray-600 hover:bg-pink-100 dark:hover:bg-slate-700 transition">2</button>
                <button class="size-8 rounded-lg flex items-center justify-center text-sm font-medium text-gray-600 hover:bg-pink-100 dark:hover:bg-slate-700 transition">3</button>
                <span class="text-gray-400 text-sm">...</span>
                <button class="size-8 rounded-lg flex items-center justify-center text-sm font-medium text-gray-600 hover:bg-pink-100 dark:hover:bg-slate-700 transition">12</button>
                <button class="p-2 text-gray-600 hover:text-primary">
                  <span class="material-symbols-outlined text-[20px]">chevron_right</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const bookings = ref([
  {
    id: '#BK-2023-001',
    guestName: 'James Carter',
    guestEmail: 'james.c@example.com',
    guestInitials: 'JC',
    roomType: 'Ocean View Suite',
    dates: 'Oct 24 - Oct 28',
    nights: '4',
    price: '$2,450.00',
    status: 'Confirmed',
    statusClass: 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-pink-100 text-primary-hover border border-pink-200',
    statusDotClass: 'bg-primary-hover'
  },
  {
    id: '#BK-2023-002',
    guestName: 'Sarah Al-Fayed',
    guestEmail: 'sarah.f@example.com',
    guestInitials: 'SA',
    roomType: 'Deluxe King',
    dates: 'Nov 02 - Nov 05',
    nights: '3',
    price: '$1,250.00',
    status: 'Pending',
    statusClass: 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-peach/30 text-peach-dark border border-peach/40',
    statusDotClass: 'bg-peach-dark'
  },
  {
    id: '#BK-2023-003',
    guestName: 'Michael Chen',
    guestEmail: 'm.chen@tech.co',
    guestInitials: 'MC',
    roomType: 'Penthouse Suite',
    dates: 'Dec 20 - Dec 27',
    nights: '7',
    price: '$15,400.00',
    status: 'Confirmed',
    statusClass: 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-pink-100 text-primary-hover border border-pink-200',
    statusDotClass: 'bg-primary-hover'
  }
])
</script>
