<template>
  <div class="row justify-content-center">
    <div class="col-md-7">
      <h4 class="fw-bold mb-4">👤 Hồ sơ cá nhân</h4>

      <div v-if="msg.text" :class="`alert alert-${msg.type}`">{{ msg.text }}</div>

      <div class="card p-4 shadow-sm mb-4">
        <div class="mb-3">
          <label class="form-label">Họ tên</label>
          <input v-model="form.name" type="text" class="form-control" />
        </div>
        <div class="mb-3">
          <label class="form-label">Số điện thoại</label>
          <input v-model="form.phone" type="text" class="form-control" />
        </div>
        <button @click="updateProfile" class="btn btn-primary">Lưu thay đổi</button>
      </div>

      <div class="card p-4 shadow-sm mb-4">
        <h6 class="fw-bold mb-3">🔒 Đổi mật khẩu</h6>
        <div class="mb-3">
          <input v-model="pwd.oldPassword" type="password" class="form-control mb-2" placeholder="Mật khẩu cũ" />
          <input v-model="pwd.newPassword" type="password" class="form-control" placeholder="Mật khẩu mới" />
        </div>
        <button @click="changePassword" class="btn btn-warning">Đổi mật khẩu</button>
      </div>

      <div class="card p-4 shadow-sm">
        <h6 class="fw-bold mb-3">📋 Bài đăng của tôi</h6>
        <div v-if="myPosts.length === 0" class="text-muted">Bạn chưa có bài đăng nào.</div>
        <!-- Thay thế RouterLink trong list-group bằng đoạn này -->
        <div v-for="post in myPosts" :key="post._id"
          class="list-group-item d-flex justify-content-between align-items-center">
          <div class="d-flex align-items-center gap-2">
            <span :class="post.type === 'lost' ? 'badge bg-danger' : 'badge bg-success'">
              {{ post.type === 'lost' ? 'Thất lạc' : 'Nhận nuôi' }}
            </span>
            <span>{{ post.petName || post.petType }}</span>
            <span v-if="post.status === 'resolved'" class="badge bg-secondary">Đã xong</span>
          </div>

          <div class="d-flex align-items-center gap-2">
            <small class="text-muted">{{ new Date(post.createdAt).toLocaleDateString('vi-VN') }}</small>
            <RouterLink :to="`/posts/${post._id}`" class="btn btn-sm btn-outline-primary">
              <i class="bi bi-eye"></i>
            </RouterLink>
            <RouterLink :to="`/posts/${post._id}/edit`" class="btn btn-sm btn-warning">
              <i class="bi bi-pencil"></i>
            </RouterLink>
            <button @click="deleteMyPost(post._id)" class="btn btn-sm btn-danger">
              <i class="bi bi-trash"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref, onMounted } from 'vue'
import api from '../api'

const form = reactive({ name: '', phone: '' })
const pwd = reactive({ oldPassword: '', newPassword: '' })
const myPosts = ref([])
const msg = reactive({ text: '', type: 'success' })

const showMsg = (text, type = 'success') => {
  msg.text = text; msg.type = type
  setTimeout(() => msg.text = '', 3000)
}

onMounted(async () => {
  const [meRes, postsRes] = await Promise.all([
    api.get('/auth/me'),
    api.get('/posts/my')
  ])
  Object.assign(form, { name: meRes.data.name, phone: meRes.data.phone })
  myPosts.value = postsRes.data
})

const updateProfile = async () => {
  try {
    await api.put('/auth/me', form)
    showMsg('Cập nhật thành công!')
  } catch (err) {
    showMsg(err.response?.data?.message || 'Lỗi cập nhật', 'danger')
  }
}

const changePassword = async () => {
  try {
    await api.put('/auth/change-password', pwd)
    showMsg('Đổi mật khẩu thành công!')
    pwd.oldPassword = pwd.newPassword = ''
  } catch (err) {
    showMsg(err.response?.data?.message || 'Lỗi đổi mật khẩu', 'danger')
  }
}

const deleteMyPost = async id => {
  if (!confirm('Bạn chắc chắn muốn xóa bài đăng này?')) return
  try {
    await api.delete(`/posts/${id}`)
    myPosts.value = myPosts.value.filter(p => p._id !== id)
    showMsg('Đã xóa bài đăng!')
  } catch {
    showMsg('Xóa thất bại', 'danger')
  }
}
</script>