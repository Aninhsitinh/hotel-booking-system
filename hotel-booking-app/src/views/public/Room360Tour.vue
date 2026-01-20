<template>
  <div class="min-h-screen bg-background-light dark:bg-background-dark text-text-main dark:text-text-light">
    <!-- Header -->
    <header class="sticky top-0 z-50 w-full border-b border-primary/10 dark:border-white/10 bg-surface-light/90 dark:bg-surface-dark/90 backdrop-blur-md">
      <div class="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <router-link to="/" class="flex items-center gap-3">
          <div class="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <span class="material-symbols-outlined text-3xl">local_florist</span>
          </div>
          <span class="text-2xl font-display font-bold tracking-tight">RoseStay</span>
        </router-link>
        <router-link to="/search" class="flex h-10 items-center justify-center rounded-full bg-primary px-6 text-sm font-bold text-white hover:bg-primary-dark transition-colors">
          Back to Search
        </router-link>
      </div>
    </header>

    <!-- Main Content -->
    <main class="max-w-7xl mx-auto px-4 py-12">
      <div class="text-center mb-12">
        <h1 class="text-5xl font-display font-bold mb-4">360° Virtual Room Tour</h1>
        <p class="text-xl text-secondary-text dark:text-gray-400">Explore our rooms in stunning 360° view</p>
      </div>

      <!-- Room Tour Viewer -->
      <div class="bg-surface-light dark:bg-surface-dark rounded-3xl overflow-hidden shadow-2xl mb-12">
        <div class="aspect-video bg-gradient-to-br from-primary/20 to-blush/20 flex items-center justify-center relative">
          <span class="material-symbols-outlined text-9xl text-primary/30">panorama_photosphere</span>
          <div class="absolute inset-0 flex items-center justify-center bg-black/10 backdrop-blur-sm">
            <div class="text-center text-white">
              <span class="material-symbols-outlined text-6xl mb-4 block">360</span>
              <h3 class="text-2xl font-bold mb-2">Interactive 360° View</h3>
              <p class="text-sm opacity-80">Drag to explore the room</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Room Selection Grid -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div v-for="room in rooms" :key="room.id" 
          class="bg-surface-light dark:bg-surface-dark rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all cursor-pointer group">
          <div class="aspect-video bg-cover bg-center relative" :style="`background-image: url('${room.image}');`">
            <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
              <div class="text-white">
                <h3 class="text-xl font-bold mb-1">{{ room.name }}</h3>
                <p class="text-sm opacity-90">{{ room.size }}</p>
              </div>
            </div>
            <div class="absolute top-4 right-4 bg-white/90 dark:bg-black/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold">
              360° Available
            </div>
          </div>
          <div class="p-6">
            <button class="w-full bg-primary text-white py-3 rounded-xl font-bold hover:bg-primary-dark transition-colors flex items-center justify-center gap-2">
              <span class="material-symbols-outlined">play_circle</span>
              View 360° Tour
            </button>
          </div>
        </div>
      </div>

      <!-- Features -->
      <div class="bg-surface-light dark:bg-surface-dark rounded-3xl p-8">
        <h2 class="text-3xl font-bold mb-6">Tour Features</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="flex items-start gap-4">
            <div class="bg-primary/10 p-3 rounded-xl">
              <span class="material-symbols-outlined text-2xl text-primary">4k</span>
            </div>
            <div>
              <h3 class="font-bold mb-1">Ultra High Definition</h3>
              <p class="text-sm text-secondary-text">Experience rooms in stunning 4K resolution</p>
            </div>
          </div>
          <div class="flex items-start gap-4">
            <div class="bg-primary/10 p-3 rounded-xl">
              <span class="material-symbols-outlined text-2xl text-primary">touch_app</span>
            </div>
            <div>
              <h3 class="font-bold mb-1">Interactive Hotspots</h3>
              <p class="text-sm text-secondary-text">Click on features to learn more details</p>
            </div>
          </div>
          <div class="flex items-start gap-4">
            <div class="bg-primary/10 p-3 rounded-xl">
              <span class="material-symbols-outlined text-2xl text-primary">tablet_mac</span>
            </div>
            <div>
              <h3 class="font-bold mb-1">All Devices Supported</h3>
              <p class="text-sm text-secondary-text">Works on desktop, tablet, and mobile</p>
            </div>
          </div>
          <div class="flex items-start gap-4">
            <div class="bg-primary/10 p-3 rounded-xl">
              <span class="material-symbols-outlined text-2xl text-primary">headset</span>
            </div>
            <div>
              <h3 class="font-bold mb-1">VR Compatible</h3>
              <p class="text-sm text-secondary-text">Experience in virtual reality with VR headset</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const rooms = ref([
  {
    id: 1,
    name: 'Deluxe King Room',
    size: '42m² | King Bed',
    image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800'
  },
  {
    id: 2,
    name: 'Executive Suite',
    size: '68m² | Living Area',
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800'
  },
  {
    id: 3,
    name: 'Presidential Suite',
    size: '120m² | Private Terrace',
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800'
  }
])
</script>
