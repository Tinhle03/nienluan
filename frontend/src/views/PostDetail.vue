<template>
  <div v-if="loading" class="text-center py-5">
    <div class="spinner-border text-primary"></div>
  </div>

  <div v-else-if="post" class="row g-4">
    <!-- Ảnh -->
    <div class="col-md-6">
      <img :src="mainImage" class="img-fluid rounded shadow w-100" style="max-height:400px; object-fit:cover" />
      <div class="d-flex gap-2 mt-2 flex-wrap">
        <img v-for="(img, i) in post.images" :key="i" :src="`http://localhost:5000/uploads/${img}`"
          @click="mainImage = `http://localhost:5000/uploads/${img}`" class="rounded"
          style="width:70px; height:70px; object-fit:cover; cursor:pointer; border:2px solid transparent" />
      </div>
    </div>

    <!-- Thông tin -->
    <div class="col-md-6">
      <span :class="post.type === 'lost' ? 'bg-danger' : 'bg-success'" class="badge fs-6 mb-2">
        {{ post.type === 'lost' ? '🔍 Thất lạc' : '🏠 Cho nhận nuôi' }}
      </span>
      <h3 class="fw-bold">{{ post.petName || 'Chưa có tên' }}</h3>

      <table class="table info-table mt-3">
        <tbody>
          <tr>
            <th>Loài</th>
            <td>{{ post.petType }}</td>
          </tr>
          <tr v-if="post.breed">
            <th>Giống</th>
            <td>{{ post.breed }}</td>
          </tr>
          <tr v-if="post.color">
            <th>Màu sắc</th>
            <td>{{ post.color }}</td>
          </tr>
          <tr v-if="post.age">
            <th>Tuổi</th>
            <td>{{ post.age }}</td>
          </tr>
          <tr>
            <th>Khu vực</th>
            <td>{{ post.area }}</td>
          </tr>
          <tr v-if="post.lostDate">
            <th>Ngày thất lạc</th>
            <td>{{ formatDate(post.lostDate) }}</td>
          </tr>
          <tr v-if="post.health">
            <th>Sức khỏe</th>
            <td>{{ post.health }}</td>
          </tr>
        </tbody>
      </table>

      <div v-if="post.description" class="mb-3">
        <strong>Mô tả:</strong>
        <p class="text-muted">{{ post.description }}</p>
      </div>

      <!-- Thông tin liên hệ -->
      <div class="card bg-light p-3">
        <strong class="mb-2"><i class="bi bi-person-circle"></i> Liên hệ</strong>
        <p class="mb-1">👤 {{ post.author?.name }}</p>
        <p class="mb-1" v-if="post.contact?.phone">📞 {{ post.contact.phone }}</p>
        <p class="mb-0" v-if="post.contact?.email">✉️ {{ post.contact.email }}</p>
      </div>
      <div class="mt-2">
        <button v-if="auth.isLoggedIn && auth.user?.id !== post.author?._id" @click="contactAuthor" class="btn btn-primary">
          <i class="bi bi-chat-square-text me-1"></i> Liên hệ người đăng
        </button>
        <button v-else-if="!auth.isLoggedIn" @click="goLogin" class="btn btn-outline-primary">
          Đăng nhập để liên hệ
        </button>
      </div>

      <!-- Nút xóa nếu là chủ bài hoặc admin -->

      <div v-if="canEdit" class="d-flex gap-2 mt-3">
        <RouterLink :to="`/posts/${post._id}/edit`" class="btn btn-warning flex-grow-1">
          <i class="bi bi-pencil-square me-1"></i> Chỉnh sửa
        </RouterLink>
        <button @click="handleDelete" class="btn btn-danger">
          <i class="bi bi-trash me-1"></i> Xóa
        </button>
      </div>
      
          <!-- Bình luận -->
          <div class="mt-4">
            <h5>Bình luận</h5>
            <div v-if="auth.isLoggedIn" class="d-flex gap-2 mb-3">
              <input v-model="newComment" class="form-control" placeholder="Viết bình luận..." @keyup.enter="postComment" />
              <button class="btn btn-primary" @click="postComment">Gửi</button>
            </div>
            <div v-else class="text-muted mb-3">Đăng nhập để bình luận</div>

            <div v-for="c in comments" :key="c._id" class="mb-2">
              <div class="small text-muted">{{ c.author.name }} · {{ formatDate(c.createdAt) }}</div>
              <div>{{ c.text }}</div>
            </div>
          </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import api from '../api'
import { useAuthStore } from '../stores/auth'

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()
const post = ref(null)
const loading = ref(false)
const mainImage = ref('')

const canEdit = computed(() =>
  auth.isLoggedIn &&
  (auth.isAdmin || auth.user?.id === post.value?.author?._id)
)

const formatDate = d => new Date(d).toLocaleDateString('vi-VN')

const handleDelete = async () => {
  if (!confirm('Bạn chắc chắn muốn xóa bài đăng này?')) return
  await api.delete(`/posts/${route.params.id}`)
  router.push('/')
}

const contactAuthor = () => {
  const authorId = post.value?.author?._id || post.value?.author
  if (!authorId) return
  router.push(`/messages/${authorId}`)
}

const goLogin = () => router.push('/login')

// Comments
const comments = ref([])
const newComment = ref('')

const loadComments = async () => {
  const { data } = await api.get(`/posts/${route.params.id}/comments`)
  comments.value = data
}

const postComment = async () => {
  if (!newComment.value.trim()) return
  await api.post(`/posts/${route.params.id}/comments`, { text: newComment.value.trim() })
  newComment.value = ''
  await loadComments()
  // mark notifications for this post as read for current user
  try {
    await api.put(`/notifications/mark-post/${route.params.id}`)
    auth.fetchNotificationCount()
  } catch (e) {}
}

onMounted(async () => {
  loading.value = true
  try {
    const { data } = await api.get(`/posts/${route.params.id}`)
    post.value = data
    mainImage.value = data.images?.length
      ? `http://localhost:5000/uploads/${data.images[0]}`
      : '/no-image.png'
    await loadComments()
    // mark comment notifications read for this post
    try { await api.put(`/notifications/mark-post/${route.params.id}`); auth.fetchNotificationCount() } catch (e) {}
  } finally {
    loading.value = false
  }
})
</script>
<style scoped>
.info-table th,
.info-table td {
  background: #f8f9fa;
  padding: 14px;
  vertical-align: middle;
  border: 1px solid #e9ecef;
}

.info-table th {
  width: 35%;
  color: #6c757d;
  font-weight: 600;
}

.info-table td {
  color: #212529;
  font-weight: 500;
}
</style>