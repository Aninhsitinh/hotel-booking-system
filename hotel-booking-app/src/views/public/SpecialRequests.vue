<template>
  <div class="min-h-screen bg-gray-50 p-8">
    <div class="max-w-2xl mx-auto bg-white rounded-xl p-8">
      <h1 class="text-3xl font-bold mb-6">Special Requests</h1>
      
      <form @submit.prevent="submitRequest" class="space-y-6">
        <div>
          <label class="block font-medium mb-2">Request Type</label>
          <select v-model="form.type" class="w-full px-4 py-3 border rounded-lg">
            <option>Early Check-in</option>
            <option>Late Check-out</option>
            <option>Room Preference</option>
            <option>Dietary Requirements</option>
            <option>Other</option>
          </select>
        </div>

        <div>
          <label class="block font-medium mb-2">Details</label>
          <textarea v-model="form.details" rows="4" class="w-full px-4 py-3 border rounded-lg" placeholder="Describe your request..."></textarea>
        </div>

        <div class="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p class="text-sm text-blue-800">
            <span class="font-bold">Note:</span> Special requests are subject to availability and may incur additional charges.
          </p>
        </div>

        <button type="submit" class="w-full bg-primary text-white font-bold py-4 rounded-lg hover:bg-primary-hover">
          Submit Request
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const form = ref({ type: 'Early Check-in', details: '' })

const submitRequest = () => {
  alert('Request submitted successfully!')
}
</script>
