<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900 flex">
    <!-- Sidebar (reuse from other admin pages) -->
    <aside class="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700">
      <div class="p-6">
        <h2 class="text-xl font-bold text-gray-900 dark:text-white">Admin Panel</h2>
      </div>
      <nav class="p-4 space-y-1">
        <router-link to="/admin/dashboard" class="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-primary/10">
          <span class="material-symbols-outlined">dashboard</span>
          Dashboard
        </router-link>
        <router-link to="/admin/content" class="flex items-center gap-3 px-4 py-3 rounded-lg bg-primary/10 text-primary font-medium">
          <span class="material-symbols-outlined">edit_note</span>
          Content
        </router-link>
      </nav>
    </aside>

    <!-- Main Content -->
    <div class="flex-1 overflow-auto">
      <header class="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-8 py-6">
        <h1 class="text-2xl font-bold text-gray-900 dark:text-white">Content Management</h1>
      </header>

      <main class="p-8">
        <div class="bg-white dark:bg-gray-800 rounded-xl p-6 mb-6">
          <div class="flex justify-between items-center mb-6">
            <h2 class="text-xl font-bold text-gray-900 dark:text-white">Hotel Content</h2>
            <button class="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-hover">Add New</button>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full">
              <thead class="bg-gray-50 dark:bg-gray-700">
                <tr>
                  <th class="px-4 py-3 text-left text-sm font-medium text-gray-700 dark:text-gray-300">Hotel</th>
                  <th class="px-4 py-3 text-left text-sm font-medium text-gray-700 dark:text-gray-300">Status</th>
                  <th class="px-4 py-3 text-left text-sm font-medium text-gray-700 dark:text-gray-300">Last Updated</th>
                  <th class="px-4 py-3 text-left text-sm font-medium text-gray-700 dark:text-gray-300">Actions</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-200 dark:divide-gray-700">
                <tr v-for="item in content" :key="item.id" class="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td class="px-4 py-4 text-gray-900 dark:text-white">{{ item.name }}</td>
                  <td class="px-4 py-4">
                    <span :class="item.status === 'Published' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'" class="px-2 py-1 rounded-full text-xs font-bold">
                      {{ item.status }}
                    </span>
                  </td>
                  <td class="px-4 py-4 text-gray-600 dark:text-gray-400">{{ item.updated }}</td>
                  <td class="px-4 py-4">
                    <button class="text-primary hover:underline mr-3">Edit</button>
                    <button class="text-red-600 hover:underline">Delete</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const content = ref([
  { id: 1, name: 'Metropole Hà Nội', status: 'Published', updated: '2 hours ago' },
  { id: 2, name: 'Vinpearl Phú Quốc', status: 'Draft', updated: '1 day ago' }
])
</script>