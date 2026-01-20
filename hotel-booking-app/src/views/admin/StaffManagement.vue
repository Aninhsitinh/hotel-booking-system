<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900 flex">
    <aside class="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700">
      <div class="p-6">
        <h2 class="text-xl font-bold">Admin Panel</h2>
      </div>
    </aside>

    <div class="flex-1 overflow-auto">
      <header class="bg-white dark:bg-gray-800 border-b px-8 py-6">
        <h1 class="text-2xl font-bold">Staff Management</h1>
      </header>

      <main class="p-8">
        <div class="flex justify-between items-center mb-6">
          <input type="search" placeholder="Search staff..." class="w-64 px-4 py-2 border rounded-lg" />
          <button class="px-4 py-2 bg-primary text-white rounded-lg">Add Staff</button>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div v-for="staff in staffList" :key="staff.id" class="bg-white dark:bg-gray-800 rounded-xl p-6 border">
            <div class="flex items-center gap-4 mb-4">
              <div class="w-16 h-16 rounded-full bg-gray-200"></div>
              <div>
                <h3 class="font-bold">{{ staff.name }}</h3>
                <p class="text-sm text-gray-600">{{ staff.role }}</p>
              </div>
            </div>
            <div class="text-sm text-gray-600 space-y-2">
              <p>{{ staff.email }}</p>
              <p>{{ staff.phone }}</p>
            </div>
            <div class="flex gap-2 mt-4">
              <button class="flex-1 px-3 py-2 border rounded-lg text-sm hover:bg-gray-50">Edit</button>
              <button class="flex-1 px-3 py-2 border border-red-200 text-red-600 rounded-lg text-sm hover:bg-red-50">Remove</button>
            </div>
          </div>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const staffList = ref([
  { id: 1, name: 'Nguyen Van A', role: 'Manager', email: 'nguyenvana@hotel.vn', phone: '+84 901 234 567' },
  { id: 2, name: 'Tran Thi B', role: 'Receptionist', email: 'tranthib@hotel.vn', phone: '+84 902 345 678' }
])
</script>