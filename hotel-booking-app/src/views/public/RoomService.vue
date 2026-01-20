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
    <main class="max-w-6xl mx-auto px-4 py-12">
      <div class="text-center mb-12">
        <span class="material-symbols-outlined text-6xl text-primary mb-4 block">room_service</span>
        <h1 class="text-5xl font-display font-bold mb-4">Room Service Menu</h1>
        <p class="text-xl text-secondary-text dark:text-gray-400">Order delicious meals to your room, 24/7</p>
      </div>

      <!-- Category Tabs -->
      <div class="flex flex-wrap gap-3 mb-8 justify-center">
        <button v-for="cat in categories" :key="cat.id" 
          @click="selectedCategory = cat.id"
          :class="[
            'px-6 py-3 rounded-full font-bold transition-all',
            selectedCategory === cat.id 
              ? 'bg-primary text-white shadow-lg shadow-primary/20' 
              : 'bg-surface-accent dark:bg-white/5 hover:bg-primary/10'
          ]">
          {{ cat.name }}
        </button>
      </div>

      <!-- Menu Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        <div v-for="item in filteredMenu" :key="item.id" 
          class="bg-surface-light dark:bg-surface-dark rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all group">
          <div class="flex gap-4 p-4">
            <div class="w-32 h-32 rounded-xl bg-cover bg-center flex-shrink-0" :style="`background-image: url('${item.image}');`"></div>
            <div class="flex-1">
              <div class="flex justify-between items-start mb-2">
                <h3 class="text-lg font-bold">{{ item.name }}</h3>
                <div class="text-right">
                  <p class="text-xl font-bold text-primary">${{ item.price }}</p>
                  <p class="text-xs text-secondary-text">{{ item.time }}</p>
                </div>
              </div>
              <p class="text-sm text-secondary-text mb-3">{{ item.description }}</p>
              <div class="flex gap-2">
                <span v-if="item.popular" class="bg-primary/10 text-primary text-xs px-3 py-1 rounded-full font-bold">Popular</span>
                <span v-if="item.spicy" class="bg-red-100 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-xs px-3 py-1 rounded-full font-bold">🌶️ Spicy</span>
                <span v-if="item.vegetarian" class="bg-green-100 dark:bg-green-900/20 text-green-600 dark:text-green-400 text-xs px-3 py-1 rounded-full font-bold">🌱 Vegetarian</span>
              </div>
            </div>
          </div>
          <div class="px-4 pb-4">
            <button @click="addToCart(item)" class="w-full bg-primary text-white py-2.5 rounded-xl font-bold hover:bg-primary-dark transition-colors flex items-center justify-center gap-2">
              <span class="material-symbols-outlined">add_shopping_cart</span>
              Add to Order
            </button>
          </div>
        </div>
      </div>

      <!-- Cart Summary (if items) -->
      <div v-if="cart.length > 0" class="fixed bottom-6 right-6 bg-surface-light dark:bg-surface-dark rounded-2xl shadow-2xl p-6 max-w-sm">
        <h3 class="text-xl font-bold mb-4 flex items-center gap-2">
          <span class="material-symbols-outlined text-primary">shopping_cart</span>
          Your Order
        </h3>
        <div class="space-y-2 mb-4">
          <div v-for="(cartItem, index) in cart" :key="index" class="flex justify-between items-center text-sm">
            <span>{{ cartItem.name }}</span>
            <span class="font-bold">${{ cartItem.price }}</span>
          </div>
        </div>
        <div class="border-t border-gray-200 dark:border-gray-700 pt-3 mb-4">
          <div class="flex justify-between text-lg font-bold">
            <span>Total</span>
            <span class="text-primary">${{ cartTotal }}</span>
          </div>
        </div>
        <button @click="placeOrder" class="w-full bg-primary text-white py-3 rounded-xl font-bold hover:bg-primary-dark transition-colors shadow-lg shadow-primary/20">
          Place Order
        </button>
      </div>

      <!-- Features -->
      <div class="bg-surface-light dark:bg-surface-dark rounded-3xl p-8">
        <h2 class="text-2xl font-bold mb-6">Service Features</h2>
        <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div class="text-center">
            <div class="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
              <span class="material-symbols-outlined text-2xl text-primary">schedule</span>
            </div>
            <h4 class="font-bold mb-1">24/7 Available</h4>
            <p class="text-xs text-secondary-text">Order anytime</p>
          </div>
          <div class="text-center">
            <div class="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
              <span class="material-symbols-outlined text-2xl text-primary">timer</span>
            </div>
            <h4 class="font-bold mb-1">Fast Delivery</h4>
            <p class="text-xs text-secondary-text">30min average</p>
          </div>
          <div class="text-center">
            <div class="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
              <span class="material-symbols-outlined text-2xl text-primary">restaurant</span>
            </div>
            <h4 class="font-bold mb-1">Chef Prepared</h4>
            <p class="text-xs text-secondary-text">Fresh & quality</p>
          </div>
          <div class="text-center">
            <div class="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
              <span class="material-symbols-outlined text-2xl text-primary">credit_card</span>
            </div>
            <h4 class="font-bold mb-1">Bill to Room</h4>
            <p class="text-xs text-secondary-text">Easy payment</p>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const selectedCategory = ref('breakfast')
const cart = ref([])

const categories = [
  { id: 'breakfast', name: 'Breakfast' },
  { id: 'lunch', name: 'Lunch & Dinner' },
  { id: 'drinks', name: 'Beverages' },
  { id: 'dessert', name: 'Desserts' }
]

const menu = [
  // Breakfast
  {
    id: 1,
    category: 'breakfast',
    name: 'Continental Breakfast',
    description: 'Fresh pastries, fruits, yogurt, coffee & juice',
    price: 28,
    time: '15-20 min',
    popular: true,
    image: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=300'
  },
  {
    id: 2,
    category: 'breakfast',
    name: 'American Breakfast',
    description: 'Eggs, bacon, sausage, hash browns, toast',
    price: 32,
    time: '20-25 min',
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=300'
  },
  {
    id: 9,
    category: 'breakfast',
    name: 'Phở Bò (Vietnamese Beef Noodle Soup)',
    description: 'Traditional rice noodles in aromatic beef broth with herbs',
    price: 12,
    time: '15-20 min',
    popular: true,
    image: 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=300'
  },
  {
    id: 10,
    category: 'breakfast',
    name: 'Bánh Mì (Vietnamese Baguette)',
    description: 'Crispy baguette with pâté, pickled vegetables, cilantro',
    price: 8,
    time: '10-15 min',
    image: 'https://images.unsplash.com/photo-1560161791-7f419f6eff-bd?w=300'
  },
  {
    id: 11,
    category: 'breakfast',
    name: 'Cà Phê Sữa Đá (Vietnamese Iced Coffee)',
    description: 'Strong dark roast coffee with sweet condensed milk',
    price: 5,
    time: '5 min',
    popular: true,
    image: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=300'
  },
  // Lunch & Dinner
  {
    id: 3,
    category: 'lunch',
    name: 'Grilled Salmon',
    description: 'Atlantic salmon with vegetables & lemon butter',
    price: 42,
    time: '25-30 min',
    popular: true,
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=300'
  },
  {
    id: 4,
    category: 'lunch',
    name: 'Wagyu Burger',
    description: 'Premium beef, cheese, lettuce, tomato, fries',
    price: 38,
    time: '20-25 min',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300'
  },
  {
    id: 5,
    category: 'lunch',
    name: 'Pad Thai',
    description: 'Traditional Thai noodles with shrimp',
    price: 28,
    time: '15-20 min',
    spicy: true,
    image: 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=300'
  },
  {
    id: 12,
    category: 'lunch',
    name: 'Bún Chả Hà Nội',
    description: 'Grilled pork with vermicelli noodles, herbs & fish sauce',
    price: 15,
    time: '20-25 min',
    popular: true,
    image: 'https://images.unsplash.com/photo-1599020792689-9fde458e7e17?w=300'
  },
  {
    id: 13,
    category: 'lunch',
    name: 'Cơm Tấm Sài Gòn (Broken Rice)',
    description: 'Grilled pork chop, egg meatloaf, pickled vegetables',
    price: 14,
    time: '20-25 min',
    image: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?w=300'
  },
  {
    id: 14,
    category: 'lunch',
    name: 'Cao Lầu Hội An',
    description: 'Hoi An specialty noodles with pork & herbs',
    price: 16,
    time: '15-20 min',
    image: 'https://images.unsplash.com/photo-1617093727343-374698b1b08d?w=300'
  },
  // Drinks & Beverages
  {
    id: 6,
    category: 'drinks',
    name: 'Fresh Fruit Smoothie',
    description: 'Mixed tropical fruits, yogurt, honey',
    price: 12,
    time: '5 min',
    vegetarian: true,
    image: 'https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=300'
  },
  {
    id: 7,
    category: 'drinks',
    name: 'Espresso Martini',
    description: 'Vodka, coffee liqueur, fresh espresso',
    price: 18,
    time: '5 min',
    popular: true,
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=300'
  },
  {
    id: 15,
    category: 'drinks',
    name: 'Trà Đá (Vietnamese Iced Tea)',
    description: 'Refreshing jasmine tea served over ice',
    price: 3,
    time: '5 min',
    vegetarian: true,
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=300'
  },
  {
    id: 16,
    category: 'drinks',
    name: 'Nước Mía (Sugarcane Juice)',
    description: 'Fresh-pressed sugarcane juice with lime',
    price: 4,
    time: '5 min',
    vegetarian: true,
    popular: true,
    image: 'https://images.unsplash.com/photo-1600894826-43c23e8fdae7?w=300'
  },
  {
    id: 17,
    category: 'drinks',
    name: 'Sinh Tố Bơ (Avocado Smoothie)',
    description: 'Creamy avocado blended with condensed milk & ice',
    price: 6,
    time: '5 min',
    vegetarian: true,
    image: 'https://images.unsplash.com/photo-1638176066666-ffb2f013c7dd?w=300'
  },
  // Desserts
  {
    id: 8,
    category: 'dessert',
    name: 'Chocolate Lava Cake',
    description: 'Warm chocolate cake with vanilla ice cream',
    price: 15,
    time: '10 min',
    popular: true,
    image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=300'
  },
  {
    id: 18,
    category: 'dessert',
    name: 'Chè Ba Màu (Three Color Dessert)',
    description: 'Layers of beans, jelly, coconut milk & crushed ice',
    price: 6,
    time: '10 min',
    popular: true,
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=300'
  },
  {
    id: 19,
    category: 'dessert',
    name: 'Bánh Flan (Caramel Custard)',
    description: 'Silky smooth Vietnamese-style crème caramel',
    price: 5,
    time: '5 min',
    image: 'https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?w=300'
  },
  {
    id: 20,
    category: 'dessert',
    name: 'Kem Xôi (Sticky Rice Ice Cream)',
    description: 'Coconut ice cream with sweet sticky rice & peanuts',
    price: 7,
    time: '10 min',
    image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=300'
  }
]

const filteredMenu = computed(() => {
  return menu.filter(item => item.category === selectedCategory.value)
})

const cartTotal = computed(() => {
  return cart.value.reduce((sum, item) => sum + item.price, 0)
})

const addToCart = (item) => {
  cart.value.push(item)
}

const placeOrder = () => {
  alert(`Order placed! Total: $${cartTotal.value}. Delivery to your room in approximately 30 minutes.`)
  cart.value = []
}
</script>
