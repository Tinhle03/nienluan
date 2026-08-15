<template>
  <div class="row">
    <div class="col-md-4">
      <h5>Cuộc trò chuyện</h5>
      <ul class="list-group">
        <li v-for="c in conv" :key="c.partner._id" class="list-group-item d-flex justify-content-between align-items-center"
            @click="openThread(c.partner._id)">
          <div>
            <div class="fw-bold">{{ c.partner.name }}</div>
            <div class="small text-muted">{{ c.lastMessage.text }}</div>
          </div>
          <div class="small text-muted">{{ timeAgo(c.lastMessage.createdAt) }}</div>
        </li>
      </ul>
    </div>
    <div class="col-md-8">
      <div v-if="selected" class="card p-3" style="height:70vh; display:flex; flex-direction:column">
        <div class="mb-2 fw-bold">{{ selected.name }}</div>
        <div class="flex-grow-1 overflow-auto mb-2" style="padding:8px; border:1px solid #eee; border-radius:8px">
          <div v-for="m in messages" :key="m._id" class="mb-2" :class="m.from._id === auth.user.id ? 'text-end' : ''">
            <div class="d-inline-block p-2 rounded" :style="m.from._id === auth.user.id ? 'background:#d1ffd6' : 'background:#f1f1f1'">
              <div class="small text-muted">{{ m.from.name }}</div>
              <div>{{ m.text }}</div>
            </div>
          </div>
        </div>
        <div class="d-flex gap-2">
          <input v-model="text" class="form-control" placeholder="Viết tin..." @keyup.enter="send" />
          <button class="btn btn-primary" @click="send">Gửi</button>
        </div>
      </div>
      <div v-else class="text-muted">Chọn một cuộc trò chuyện</div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import api from '../api'
import { useAuthStore } from '../stores/auth'

const auth = useAuthStore()
const conv = ref([])
const messages = ref([])
const selected = ref(null)
const text = ref('')
const route = useRoute()
const router = useRouter()

const loadConv = async () => {
  const { data } = await api.get('/messages/conversations')
  conv.value = data
}

const openThread = async id => {
  router.push(`/messages/${id}`)
}

const loadMessages = async id => {
  const { data } = await api.get(`/messages/${id}`)
  messages.value = data
  const partner = conv.value.find(c => c.partner._id === id)?.partner
  selected.value = partner || { _id: id, name: partner?.name || 'Người dùng' }
}

const markMessagesRead = async id => {
  try {
    await api.put(`/notifications/mark-messages/${id}`)
    await auth.fetchNotificationCount()
  } catch (e) {
    // ignore
  }
}

const send = async () => {
  if (!text.value.trim() || !selected.value) return
  await api.post('/messages', { to: selected.value._id, text: text.value.trim() })
  text.value = ''
  if (selected.value) await loadMessages(selected.value._id)
  await loadConv()
}

const timeAgo = d => new Date(d).toLocaleString()

onMounted(async () => {
  await loadConv()
  if (route.params.id) {
    await markMessagesRead(route.params.id)
    await loadMessages(route.params.id)
  }
})

watch(() => route.params.id, async (id) => {
  if (id) {
    await markMessagesRead(id)
    await loadMessages(id)
  }
})
</script>

<style scoped>
.overflow-auto { overflow: auto }
</style>
