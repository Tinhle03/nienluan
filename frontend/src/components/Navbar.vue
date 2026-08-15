<template>
  <nav class="navbar navbar-expand-md sticky-top px-3 px-md-4">
    <!-- Brand -->
    <RouterLink class="navbar-brand d-flex align-items-center gap-2" to="/">
      <div style="width:34px;height:34px;background:linear-gradient(135deg,#E8884A,#CF6A2C);border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:17px;box-shadow:0 2px 8px rgba(232,136,74,.35)">🐾</div>
      <span>Find<span style="color:var(--pf-primary)">Pet</span></span>
    </RouterLink>

    <!-- Desktop nav -->
    <div class="collapse navbar-collapse">
      <ul class="navbar-nav me-auto ms-3">
        <li class="nav-item">
          <RouterLink to="/" class="nav-link" :class="{ active: $route.path === '/' }">Trang chủ</RouterLink>
        </li>
        <li class="nav-item" v-if="auth.isLoggedIn">
          <RouterLink to="/create" class="nav-link" :class="{ active: $route.path === '/create' }">Đăng tin</RouterLink>
        </li>
        <li class="nav-item" v-if="auth.isAdmin">
          <RouterLink to="/admin" class="nav-link" :class="{ active: $route.path.startsWith('/admin') }">Admin</RouterLink>
        </li>
      </ul>

      <div class="d-flex align-items-center gap-2">
        <template v-if="auth.isLoggedIn">
          <RouterLink to="/create" class="btn btn-primary btn-sm d-none d-md-inline-flex">
            <i class="bi bi-plus-lg me-1"></i>Đăng tin
          </RouterLink>
          <div class="d-flex gap-2 align-items-center">
            <RouterLink to="/messages" class="btn btn-outline-secondary btn-sm d-none d-md-inline-flex ms-2" @click="auth.fetchNotificationCount()">
              <i class="bi bi-chat-dots me-1"></i>Tin nhắn
              <span v-if="auth.messageCount > 0" class="badge bg-danger ms-2" style="font-size:11px">{{ auth.messageCount }}</span>
            </RouterLink>
            <RouterLink to="/notifications" class="btn btn-outline-secondary btn-sm d-none d-md-inline-flex ms-1" @click="auth.fetchNotificationCount()">
              <i class="bi bi-bell me-1"></i>
              <span v-if="auth.commentCount > 0" class="badge bg-danger ms-2" style="font-size:11px">{{ auth.commentCount }}</span>
            </RouterLink>
          </div>
          <!-- Avatar dropdown -->
          <div class="dropdown">
            <button class="btn btn-light btn-sm rounded-circle p-0 d-flex align-items-center justify-content-center"
              style="width:36px;height:36px;background:var(--pf-primary-light)!important;color:var(--pf-primary-dark);font-family:'Nunito',sans-serif;font-weight:800;font-size:13px"
              data-bs-toggle="dropdown">
              {{ initials }}
            </button>
            <ul class="dropdown-menu dropdown-menu-end mt-1">
              <li><span class="dropdown-item-text text-muted small">{{ auth.user?.name }}</span></li>
              <li><hr class="dropdown-divider"></li>
              <li><RouterLink to="/profile" class="dropdown-item"><i class="bi bi-person me-2"></i>Hồ sơ</RouterLink></li>
              <li v-if="auth.isAdmin"><RouterLink to="/admin" class="dropdown-item"><i class="bi bi-gear me-2"></i>Quản trị</RouterLink></li>
              <li><hr class="dropdown-divider"></li>
              <li><button class="dropdown-item text-danger" @click="handleLogout"><i class="bi bi-box-arrow-right me-2"></i>Đăng xuất</button></li>
            </ul>
          </div>
        </template>
        <template v-else>
          <RouterLink to="/login"    class="btn btn-outline-secondary btn-sm">Đăng nhập</RouterLink>
          <RouterLink to="/register" class="btn btn-primary btn-sm">Đăng ký</RouterLink>
        </template>
      </div>
    </div>

    <!-- Mobile toggle -->
    <button class="navbar-toggler border-0 ms-auto me-2" type="button" data-bs-toggle="offcanvas" data-bs-target="#mobileMenu">
      <i class="bi bi-list fs-4" style="color:var(--pf-gray-700)"></i>
    </button>
  </nav>

  <!-- Mobile Offcanvas -->
  <div class="offcanvas offcanvas-end" tabindex="-1" id="mobileMenu" style="max-width:280px">
    <div class="offcanvas-header border-bottom">
      <span class="navbar-brand mb-0">🐾 Pet<span style="color:var(--pf-primary)">Finder</span></span>
      <button type="button" class="btn-close" data-bs-dismiss="offcanvas"></button>
    </div>
    <div class="offcanvas-body d-flex flex-column p-3">

      <!-- User info -->
      <div v-if="auth.isLoggedIn" class="d-flex align-items-center gap-3 p-3 mb-3 rounded-3" style="background:var(--pf-gray-50)">
        <div style="width:44px;height:44px;border-radius:50%;background:var(--pf-primary-light);color:var(--pf-primary-dark);font-family:'Nunito',sans-serif;font-weight:800;font-size:16px;display:flex;align-items:center;justify-content:center;flex-shrink:0">
          {{ initials }}
        </div>
        <div>
          <div style="font-family:'Nunito',sans-serif;font-weight:700;font-size:15px;color:var(--pf-gray-900)">{{ auth.user?.name }}</div>
          <div class="text-muted small">{{ auth.user?.email }}</div>
        </div>
      </div>

      <ul class="nav flex-column gap-1">
        <li><RouterLink to="/" class="nav-link rounded-3 px-3 py-2" :class="{ active: $route.path === '/' }" data-bs-dismiss="offcanvas"><i class="bi bi-house me-2"></i>Trang chủ</RouterLink></li>
        <li v-if="auth.isLoggedIn"><RouterLink to="/create" class="nav-link rounded-3 px-3 py-2" data-bs-dismiss="offcanvas"><i class="bi bi-megaphone me-2"></i>Đăng tin</RouterLink></li>
        <li v-if="auth.isLoggedIn" class="d-flex gap-2 align-items-center">
          <RouterLink to="/messages" class="nav-link rounded-3 px-3 py-2 d-flex justify-content-between align-items-center" data-bs-dismiss="offcanvas"><div><i class="bi bi-chat-dots me-2"></i>Tin nhắn</div><span v-if="auth.messageCount > 0" class="badge bg-danger">{{ auth.messageCount }}</span></RouterLink>
          <RouterLink to="/notifications" class="nav-link rounded-3 px-3 py-2 d-flex justify-content-between align-items-center" data-bs-dismiss="offcanvas"><div><i class="bi bi-bell me-2"></i>Thông báo</div><span v-if="auth.commentCount > 0" class="badge bg-danger">{{ auth.commentCount }}</span></RouterLink>
        </li>
        <li v-if="auth.isLoggedIn"><RouterLink to="/profile" class="nav-link rounded-3 px-3 py-2" data-bs-dismiss="offcanvas"><i class="bi bi-person me-2"></i>Hồ sơ cá nhân</RouterLink></li>
        <li v-if="auth.isAdmin"><RouterLink to="/admin" class="nav-link rounded-3 px-3 py-2" data-bs-dismiss="offcanvas"><i class="bi bi-gear me-2"></i>Quản trị</RouterLink></li>
      </ul>

      <div class="mt-auto pt-3 border-top">
        <template v-if="auth.isLoggedIn">
          <button class="btn btn-danger w-100" @click="handleLogout">
            <i class="bi bi-box-arrow-right me-2"></i>Đăng xuất
          </button>
        </template>
        <template v-else>
          <RouterLink to="/login"    class="btn btn-outline-secondary w-100 mb-2" data-bs-dismiss="offcanvas">Đăng nhập</RouterLink>
          <RouterLink to="/register" class="btn btn-primary w-100"                data-bs-dismiss="offcanvas">Đăng ký ngay</RouterLink>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const auth   = useAuthStore()
const router = useRouter()

const initials = computed(() =>
  (auth.user?.name || '?').split(' ').map(w => w[0]).join('').slice(0,2).toUpperCase()
)

const handleLogout = () => { auth.logout(); router.push('/login') }

onMounted(() => {
  if (auth.isLoggedIn) auth.fetchNotificationCount()
})
</script>