<template>
  <div class="container py-4">
    <div class="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
      <h4 class="fw-black mb-0">⚙️ Trang quản trị</h4>
      <span class="text-muted small">Xin chào, {{ auth.user?.name }}</span>
    </div>

    <!-- Stat cards -->
    <div class="row g-3 mb-4">
      <div v-for="s in statCards" :key="s.key" class="col-6 col-md-3">
        <div class="card p-3" style="border-top:3px solid transparent !important" :style="`border-top-color:${s.color}!important`">
          <div class="d-flex align-items-center justify-content-between mb-2">
            <div class="rounded-3 d-flex align-items-center justify-content-center" style="width:40px;height:40px;font-size:18px" :style="`background:${s.bg}`">
              {{ s.icon }}
            </div>
          </div>
          <div style="font-family:'Nunito',sans-serif;font-weight:900;font-size:30px;line-height:1;color:var(--pf-gray-900)">
            {{ stats[s.key] ?? '—' }}
          </div>
          <div class="text-muted small mt-1">{{ s.label }}</div>
        </div>
      </div>
    </div>

    <!-- Tabs -->
    <ul class="nav nav-tabs mb-3">
      <li class="nav-item"><button :class="['nav-link', tab==='posts'&&'active']" @click="tab='posts'"><i class="bi bi-card-list me-1"></i>Bài đăng</button></li>
      <li class="nav-item"><button :class="['nav-link', tab==='users'&&'active']" @click="tab='users'"><i class="bi bi-people me-1"></i>Người dùng</button></li>
    </ul>

    <!-- Posts table -->
    <div v-if="tab==='posts'" class="card">
      <div class="card-header d-flex justify-content-between align-items-center">
        <span>Tất cả bài đăng</span>
        <span class="badge bg-secondary">{{ posts.length }}</span>
      </div>
      <div class="table-responsive">
        <table class="table table-hover mb-0">
          <thead>
            <tr>
              <th>Loại</th><th>Thú cưng</th><th>Khu vực</th>
              <th class="d-none d-md-table-cell">Người đăng</th>
              <th class="d-none d-md-table-cell">Ngày</th>
              <th>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="p in posts" :key="p._id">
              <td><span :class="['badge', p.type==='lost'?'bg-danger':'bg-success']">{{ p.type==='lost'?'Thất lạc':'Nhận nuôi' }}</span></td>
              <td>
                <span class="fw-semibold">{{ p.petName || p.petType }}</span>
                <span v-if="p.status==='resolved'" class="badge bg-secondary ms-1">Xong</span>
              </td>
              <td class="text-muted small">{{ p.area }}</td>
              <td class="d-none d-md-table-cell text-muted small">{{ p.author?.name }}</td>
              <td class="d-none d-md-table-cell text-muted small">{{ new Date(p.createdAt).toLocaleDateString('vi-VN') }}</td>
              <td>
                <div class="d-flex gap-1">
                  <RouterLink :to="`/posts/${p._id}`" class="btn btn-outline-primary btn-sm"><i class="bi bi-eye"></i></RouterLink>
                  <RouterLink :to="`/posts/${p._id}/edit`" class="btn btn-warning btn-sm"><i class="bi bi-pencil"></i></RouterLink>
                  <button @click="deletePost(p._id)" class="btn btn-danger btn-sm"><i class="bi bi-trash"></i></button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Users table -->
    <div v-if="tab==='users'" class="card">
      <div class="card-header d-flex justify-content-between align-items-center">
        <span>Tất cả người dùng</span>
        <span class="badge bg-secondary">{{ users.length }}</span>
      </div>
      <div class="table-responsive">
        <table class="table table-hover mb-0">
          <thead>
            <tr><th>Tên</th><th>Email</th><th>Role</th><th class="d-none d-md-table-cell">Ngày tạo</th><th>Thao tác</th></tr>
          </thead>
          <tbody>
            <tr v-for="u in users" :key="u._id">
              <td class="fw-semibold">{{ u.name }}</td>
              <td class="text-muted small">{{ u.email }}</td>
              <td><span :class="['badge', u.role==='admin'?'bg-danger':'bg-secondary']">{{ u.role }}</span></td>
              <td class="d-none d-md-table-cell text-muted small">{{ new Date(u.createdAt).toLocaleDateString('vi-VN') }}</td>
              <td>
                <button @click="deleteUser(u._id)" class="btn btn-danger btn-sm"><i class="bi bi-trash"></i></button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '../api'
import { useAuthStore } from '../stores/auth'

const auth  = useAuthStore()
const tab   = ref('posts')
const stats = ref({})
const posts = ref([])
const users = ref([])

const statCards = [
  { key:'totalPosts',  label:'Tổng bài đăng',      icon:'📋', color:'#E8884A', bg:'#FDF0E6' },
  { key:'lostPosts',   label:'Thú cưng thất lạc',   icon:'🔍', color:'#E05252', bg:'#FDECEC' },
  { key:'adoptPosts',  label:'Cho nhận nuôi',        icon:'🏠', color:'#52B788', bg:'#E8F5EE' },
  { key:'totalUsers',  label:'Người dùng',           icon:'👥', color:'#3AAFA9', bg:'#E4F6F5' },
]

onMounted(async () => {
  const [s, p, u] = await Promise.all([api.get('/admin/stats'), api.get('/admin/posts'), api.get('/admin/users')])
  stats.value = s.data; posts.value = p.data; users.value = u.data
})
const deletePost = async id => {
  if (!confirm('Xóa bài đăng này?')) return
  await api.delete(`/admin/posts/${id}`)
  posts.value = posts.value.filter(p => p._id !== id)
  if (stats.value.totalPosts) stats.value.totalPosts--
}
const deleteUser = async id => {
  if (!confirm('Xóa user này?')) return
  await api.delete(`/admin/users/${id}`)
  users.value = users.value.filter(u => u._id !== id)
  if (stats.value.totalUsers) stats.value.totalUsers--
}
</script>