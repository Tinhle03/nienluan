<template>
  <div>
    <h4>Thông báo</h4>
    <div v-if="loading" class="text-center py-3">Đang tải...</div>
    <div v-else>
      <ul class="list-group">
        <li v-for="n in notes" :key="n._id" class="list-group-item d-flex justify-content-between align-items-start">
          <div>
            <div class="fw-bold">{{ title(n) }}</div>
            <div class="small text-muted">{{ n.from?.name }} · {{ time(n.createdAt) }}</div>
          </div>
          <div class="d-flex gap-2">
            <button v-if="!n.read" class="btn btn-sm btn-outline-primary" @click="markRead(n._id)">Đánh dấu đã đọc</button>
            <button class="btn btn-sm btn-secondary" @click="goto(n)">Mở</button>
          </div>
        </li>
      </ul>
      <div v-if="notes.length===0" class="text-muted mt-3">Không có thông báo mới</div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '../api'
import { useAuthStore } from '../stores/auth'
import { useRouter } from 'vue-router'

const notes = ref([])
const loading = ref(false)
const auth = useAuthStore()
const router = useRouter()

const load = async () => {
  loading.value = true
  try {
    const { data } = await api.get('/notifications')
    notes.value = data
  } finally { loading.value = false }
}

const markRead = async id => {
  await api.put(`/notifications/${id}/read`)
  await load()
  auth.fetchNotificationCount()
}

const title = n => n.type === 'message' ? `Tin nhắn mới từ ${n.from?.name || 'Người dùng'}` : `Bình luận mới trên bài: ${n.post?.petName || ''}`
const time = d => new Date(d).toLocaleString()

const goto = n => {
  if (n.type === 'message') router.push(`/messages/${n.from?._id}`)
  else if (n.type === 'comment') router.push(`/posts/${n.post}`)
}

onMounted(load)
</script>

<style scoped>
.list-group-item { display:flex; justify-content:space-between; align-items:center }
</style>
