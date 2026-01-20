<template>
  <div class="min-h-screen bg-background-light dark:bg-background-dark text-text-main dark:text-text-light">
    <header class="sticky top-0 z-50 w-full border-b border-primary/10 dark:border-white/10 bg-surface-light/90 dark:bg-surface-dark/90 backdrop-blur-md">
      <div class="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <router-link to="/" class="flex items-center gap-3">
          <div class="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <span class="material-symbols-outlined text-3xl">local_florist</span>
          </div>
          <span class="text-2xl font-display font-bold tracking-tight">RoseStay</span>
        </router-link>
        <router-link to="/" class="flex h-10 items-center justify-center rounded-full bg-primary px-6 text-sm font-bold text-white hover:bg-primary-dark transition-colors">
          Back to Home
        </router-link>
      </div>
    </header>

    <main class="max-w-7xl mx-auto px-4 py-12">
      <!-- Header -->
      <div class="text-center mb-12">
        <span class="material-symbols-outlined text-7xl text-primary mb-4 block">loyalty</span>
        <h1 class="text-6xl font-display font-bold mb-6">Loyalty Rewards</h1>
        <p class="text-xl text-secondary-text dark:text-gray-400">Earn points on every stay and unlock exclusive benefits</p>
      </div>

      <!-- Points Balance Card -->
      <div class="bg-gradient-to-r from-primary to-blush rounded-3xl p-12 text-white mb-16 shadow-2xl">
        <div class="flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <p class="text-sm font-semibold mb-2 opacity-90">Your Points Balance</p>
            <h2 class="text-6xl font-bold mb-4">{{ userPoints.toLocaleString() }}</h2>
            <p class="text-lg opacity-90">{{ currentTier.name }} Member</p>
          </div>
          <div class="text-center">
            <p class="text-sm mb-2 opacity-90">Next Tier</p>
            <h3 class="text-3xl font-bold mb-2">{{ nextTier.name }}</h3>
            <p class="text-sm opacity-90">{{ pointsToNextTier.toLocaleString() }} points to go</p>
            <div class="bg-white/20 rounded-full h-3 w-64 mt-4">
              <div class="bg-white rounded-full h-3 transition-all" :style="`width: ${tierProgress}%`"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Membership Tiers -->
      <section class="mb-16">
        <h2 class="text-4xl font-bold mb-8 text-center">Membership Tiers</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div v-for="tier in tiers" :key="tier.id" 
            :class="[
              'rounded-2xl p-8 shadow-lg transition-all',
              tier.id === currentTier.id ? 'bg-gradient-to-br from-primary/20 to-blush/20 ring-2 ring-primary' : 'bg-surface-light dark:bg-surface-dark'
            ]">
            <div :class="`text-5xl mb-4 ${tier.id === currentTier.id ? 'opacity-100' : 'opacity-50'}`">{{ tier.icon }}</div>
            <h3 class="text-2xl font-bold mb-2">{{ tier.name }}</h3>
            <p class="text-secondary-text mb-4">{{ tier.requirement }}</p>
            <ul class="space-y-2">
              <li v-for="(benefit, index) in tier.benefits" :key="index" class="flex items-start gap-2 text-sm">
                <span class="material-symbols-outlined text-primary text-sm mt-0.5">check_circle</span>
                <span>{{ benefit }}</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <!-- Rewards Catalog -->
      <section>
        <h2 class="text-4xl font-bold mb-8 text-center">Redeem Your Points</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div v-for="reward in rewards" :key="reward.id" class="bg-surface-light dark:bg-surface-dark rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all group">
            <div class="aspect-square bg-cover bg-center" :style="`background-image: url('${reward.image}');`"></div>
            <div class="p-6">
              <h3 class="font-bold mb-2">{{ reward.title }}</h3>
              <p class="text-sm text-secondary-text mb-4">{{ reward.description }}</p>
              <div class="flex justify-between items-center">
                <span class="text-2xl font-bold text-primary">{{ reward.points }} pts</span>
                <button 
                  @click="redeemReward(reward)"
                  :disabled="userPoints < reward.points"
                  :class="[
                    'px-4 py-2 rounded-full font-bold text-sm transition-colors',
                    userPoints >= reward.points 
                      ? 'bg-primary text-white hover:bg-primary-dark' 
                      : 'bg-gray-200 dark:bg-gray-700 text-gray-400 cursor-not-allowed'
                  ]">
                  {{ userPoints >= reward.points ? 'Redeem' : 'Not Enough' }}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const userPoints = ref(8500)

const tiers = ref([
  {
    id: 1,
    name: 'Silver',
    icon: '🥈',
    requirement: '0-5,000 points',
    benefits: ['5% discount on bookings', 'Free WiFi', 'Early check-in']
  },
  {
    id: 2,
    name: 'Gold',
    icon: '🥇',
    requirement: '5,001-15,000 points',
    benefits: ['10% discount on bookings', 'Free breakfast', 'Room upgrade', 'Late check-out', 'Priority support']
  },
  {
    id: 3,
    name: 'Platinum',
    icon: '💎',
    requirement: '15,001+ points',
    benefits: ['15% discount on bookings', 'Free airport transfer', 'Suite upgrades', 'Spa credits', 'Concierge service', 'Free minibar']
  }
])

const currentTier = computed(() => {
  if (userPoints.value >= 15001) return tiers.value[2]
  if (userPoints.value >= 5001) return tiers.value[1]
  return tiers.value[0]
})

const nextTier = computed(() => {
  const currentIndex = tiers.value.findIndex(t => t.id === currentTier.value.id)
  return currentIndex < tiers.value.length - 1 ? tiers.value[currentIndex + 1] : currentTier.value
})

const pointsToNextTier = computed(() => {
  if (currentTier.value.id === 1) return 5001 - userPoints.value
  if (currentTier.value.id === 2) return 15001 - userPoints.value
  return 0
})

const tierProgress = computed(() => {
  if (currentTier.value.id === 1) return (userPoints.value / 5000) * 100
  if (currentTier.value.id === 2) return ((userPoints.value - 5001) / 10000) * 100
  return 100
})

const rewards = ref([
  {
    id: 1,
    title: 'Free Night Stay',
    description: 'One complimentary night at any RoseStay property',
    points: 5000,
    image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=400'
  },
  {
    id: 2,
    title: 'Spa Treatment',
    description: '60-minute massage or facial',
    points: 2000,
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=400'
  },
  {
    id: 3,
    title: 'Dinner for Two',
    description: 'Fine dining experience at hotel restaurant',
    points: 3000,
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400'
  },
  {
    id: 4,
    title: 'Room Upgrade',
    description: 'Upgrade to next room category',
    points: 1500,
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400'
  }
])

const redeemReward = (reward) => {
  if (userPoints.value >= reward.points) {
    userPoints.value -= reward.points
    alert(`✅ ${reward.title} redeemed! Check your email for details.`)
  }
}
</script>
