<template>
  <div class="min-h-screen bg-gray-50 flex">
    <aside class="w-64 bg-white border-r p-4"><h2 class="font-bold text-xl">Admin</h2></aside>
    <div class="flex-1 flex flex-col">
      <header class="bg-white border-b p-6">
        <h1 class="text-2xl font-bold">Live Support Chat</h1>
      </header>

      <div class="flex-1 flex">
        <!-- Chat List -->
        <div class="w-80 border-r bg-white overflow-y-auto">
          <div class="p-4 border-b">
            <input type="search" placeholder="Search conversations..." class="w-full px-4 py-2 border rounded-lg" />
          </div>
          <div class="divide-y">
            <div v-for="chat in chats" :key="chat.id" @click="selectedChat = chat" :class="['p-4 cursor-pointer hover:bg-gray-50', selectedChat?.id === chat.id ? 'bg-blue-50' : '']">
              <div class="flex justify-between items-start mb-1">
                <span class="font-bold">{{ chat.guestName }}</span>
                <span class="text-xs text-gray-500">{{ chat.time }}</span>
              </div>
              <p class="text-sm text-gray-600 truncate">{{ chat.lastMessage }}</p>
            </div>
          </div>
        </div>

        <!-- Chat Window -->
        <div class="flex-1 flex flex-col bg-gray-50">
          <div v-if="selectedChat" class="flex-1 flex flex-col">
            <div class="bg-white border-b p-4">
              <h2 class="font-bold">{{ selectedChat.guestName }}</h2>
              <p class="text-sm text-gray-600">{{ selectedChat.email }}</p>
            </div>
            <div class="flex-1 p-4 overflow-y-auto space-y-4">
              <div v-for="msg in messages" :key="msg.id" :class="['flex', msg.sender === 'agent' ? 'justify-end' : 'justify-start']">
                <div :class="['max-w-xs px-4 py-2 rounded-lg', msg.sender === 'agent' ? 'bg-primary text-white' : 'bg-white border']">
                  {{ msg.text }}
                </div>
              </div>
            </div>
            <div class="bg-white border-t p-4">
              <div class="flex gap-2">
                <input v-model="newMessage" @keyup.enter="sendMessage" type="text" placeholder="Type a message..." class="flex-1 px-4 py-2 border rounded-lg" />
                <button @click="sendMessage" class="px-6 py-2 bg-primary text-white rounded-lg">Send</button>
              </div>
            </div>
          </div>
          <div v-else class="flex-1 flex items-center justify-center text-gray-400">
            <p>Select a conversation to start</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const selectedChat = ref(null)
const newMessage = ref('')

const chats = ref([
  { id: 1, guestName: 'Nguyen Van D', email: 'guest@email.com', time: '10:30 AM', lastMessage: 'What time is check-in?' }
])

const messages = ref([
  { id: 1, sender: 'guest', text: 'Hello, I need help with my booking' },
  { id: 2, sender: 'agent', text: 'Of course! How can I assist you?' }
])

const sendMessage = () => {
  if (newMessage.value.trim()) {
    messages.value.push({ id: Date.now(), sender: 'agent', text: newMessage.value })
    newMessage.value = ''
  }
}
</script>