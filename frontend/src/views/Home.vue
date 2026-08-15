<template>
  <!-- Hero -->
  <section class="py-5 position-relative overflow-hidden" style="background:var(--pf-gray-50)">
    <div style="position:absolute;inset:0;background:radial-gradient(ellipse 70% 80% at 110% -10%,rgba(232,136,74,.12) 0%,transparent 60%),radial-gradient(ellipse 50% 60% at -10% 110%,rgba(58,175,169,.09) 0%,transparent 60%)"></div>
    <div class="container position-relative text-center" style="max-width:640px">
      <span class="badge mb-3 px-3 py-2" style="background:var(--pf-primary-light);color:var(--pf-primary-dark);font-size:12px;letter-spacing:.06em">
        🐾 Cần Thơ & khu vực lân cận
      </span>
      <h1 class="fw-black mb-3" style="font-size:clamp(28px,5vw,52px);line-height:1.15">
        Tìm lại người bạn <span style="color:var(--pf-primary)">bốn chân</span> của bạn
      </h1>
      <p class="text-muted mb-4" style="font-size:clamp(14px,2vw,17px);max-width:480px;margin:0 auto 24px">
        Nền tảng kết nối cộng đồng yêu thú cưng — đăng tin tìm kiếm, cho nhận nuôi nhanh chóng.
      </p>
      <div class="d-flex justify-content-center gap-2 flex-wrap mb-5">
        <RouterLink to="/create" class="btn btn-primary btn-lg">📢 Đăng tin ngay</RouterLink>
        <a href="#posts" class="btn btn-outline-secondary btn-lg">Xem bài đăng ↓</a>
      </div>
      <!-- Stats -->
      <div class="d-flex justify-content-center gap-4 flex-wrap">
        <div v-for="s in statCards" :key="s.label" class="text-center">
          <div style="font-family:'Nunito',sans-serif;font-weight:900;font-size:28px;line-height:1;color:var(--pf-gray-900)">
            {{ stats[s.key] }}<span style="color:var(--pf-primary)">+</span>
          </div>
          <div class="text-muted" style="font-size:11px;text-transform:uppercase;letter-spacing:.06em;font-weight:700">{{ s.label }}</div>
        </div>
      </div>
    </div>
  </section>

  <!-- Filter bar -->
  <div class="container" style="margin-top:-20px;position:relative;z-index:10;max-width:960px">
    <div class="card p-3">
      <div class="row g-2 align-items-end">
        <div class="col-12 col-md-4">
          <div class="input-group">
            <span class="input-group-text bg-white border-end-0" style="border:1.5px solid var(--pf-gray-200);border-right:none;border-radius:.7rem 0 0 .7rem">
              <i class="bi bi-search text-muted"></i>
            </span>
            <input v-model="filters.search" @input="debouncedFetch" type="text" class="form-control border-start-0" placeholder="Tìm theo tên thú cưng..." style="border-left:none;border-radius:0 .7rem .7rem 0" />
          </div>
        </div>
        <div class="col-6 col-md-2">
          <select v-model="filters.type" @change="fetchPosts" class="form-select">
            <option value="">Tất cả loại</option>
            <option value="lost">🔍 Thất lạc</option>
            <option value="adopt">🏠 Nhận nuôi</option>
          </select>
        </div>
        <div class="col-6 col-md-2">
          <select v-model="filters.petType" @change="fetchPosts" class="form-select">
            <option value="">Tất cả loài</option>
            <option value="Chó">🐶 Chó</option>
            <option value="Mèo">🐱 Mèo</option>
            <option value="Khác">🐾 Khác</option>
          </select>
        </div>
        <div class="col-8 col-md-3">
          <input v-model="filters.area" @input="debouncedFetch" type="text" class="form-control" placeholder="📍 Khu vực..." />
        </div>
        <div class="col-4 col-md-1">
          <button @click="resetFilters" class="btn btn-outline-secondary w-100" title="Xóa bộ lọc">
            <i class="bi bi-x-lg"></i>
          </button>
        </div>
      </div>
    </div>
  </div>

  <!-- Posts -->
  <div class="container py-4" id="posts" style="max-width:1200px">
    <div class="d-flex justify-content-between align-items-baseline mb-3 flex-wrap gap-2">
      <h5 class="fw-black mb-0">{{ sectionTitle }}</h5>
      <span v-if="!loading" class="text-muted small fw-bold">{{ posts.length }} bài đăng</span>
    </div>

    <!-- Skeleton -->
    <div v-if="loading" class="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-3">
      <div v-for="n in 8" :key="n" class="col">
        <div class="card">
          <div style="height:190px;background:linear-gradient(90deg,var(--pf-gray-100) 25%,var(--pf-gray-200) 50%,var(--pf-gray-100) 75%);background-size:200% 100%;animation:shimmer 1.4s infinite"></div>
          <div class="card-body">
            <div style="height:13px;width:70%;background:var(--pf-gray-100);border-radius:6px;margin-bottom:8px"></div>
            <div style="height:13px;width:50%;background:var(--pf-gray-100);border-radius:6px"></div>
          </div>
        </div>
      </div>
    </div>

    <!-- Empty -->
    <div v-else-if="posts.length === 0" class="text-center py-5">
      <div class="mx-auto mb-3 d-flex align-items-center justify-content-center rounded-circle" style="width:80px;height:80px;background:var(--pf-gray-100);font-size:36px">🐾</div>
      <h5 class="fw-bold">Không tìm thấy bài đăng nào</h5>
      <p class="text-muted">Thử thay đổi bộ lọc hoặc là người đầu tiên đăng tin!</p>
      <RouterLink to="/create" class="btn btn-primary">Đăng tin ngay</RouterLink>
    </div>

    <!-- Grid -->
    <div v-else class="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-3">
      <div v-for="post in posts" :key="post._id" class="col">
        <PostCard :post="post" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useAuthStore } from '../stores/auth'
import api from '../api'
import PostCard from '../components/PostCard.vue'

const posts   = ref([])
const loading = ref(false)
const stats   = reactive({ total: 0, resolved: 0, users: 0 })
const auth    = useAuthStore()

const statCards = [
  { key:'total',    label:'Bài đăng' },
  { key:'resolved', label:'Đã tìm thấy' },
  { key:'users',    label:'Thành viên' },
]

const filters = reactive({ search:'', type:'', petType:'', area:'' })
let debounceTimer = null
const debouncedFetch = () => { clearTimeout(debounceTimer); debounceTimer = setTimeout(fetchPosts, 400) }

const sectionTitle = computed(() => {
  if (filters.type === 'lost')  return '🔍 Thú cưng thất lạc'
  if (filters.type === 'adopt') return '🏠 Cho nhận nuôi'
  return '📋 Tất cả bài đăng'
})

const fetchPosts = async () => {
  loading.value = true
  try {
    const params = {}
    if (filters.search)  params.search  = filters.search
    if (filters.type)    params.type    = filters.type
    if (filters.petType) params.petType = filters.petType
    if (filters.area)    params.area    = filters.area
    const { data } = await api.get('/posts', { params })
    posts.value = data
  } finally { loading.value = false }
}

const resetFilters = () => { Object.assign(filters, { search:'', type:'', petType:'', area:'' }); fetchPosts() }

onMounted(async () => {
  fetchPosts()
  if (auth.isLoggedIn && auth.user?.role === 'admin') {
    try {
      const { data } = await api.get('/admin/stats')
      stats.total    = data.totalPosts || 0
      stats.resolved = data.resolvedPosts || Math.floor((data.totalPosts||0)*.42)
      stats.users    = data.totalUsers || 0
    } catch {}
  }
})
</script>

<style scoped>
@keyframes shimmer { to { background-position: -200% 0; } }
</style>