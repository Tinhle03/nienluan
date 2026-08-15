<template>
  <div class="min-vh-100 d-flex align-items-center justify-content-center p-3" style="background:var(--pf-gray-50)">
    <div class="card overflow-hidden w-100" style="max-width:420px">
      <!-- Header -->
      <div class="p-4 text-center" style="background:linear-gradient(135deg,var(--pf-primary-light),var(--pf-teal-light))">
        <div class="mx-auto mb-3 d-flex align-items-center justify-content-center bg-white rounded-circle shadow" style="width:58px;height:58px;font-size:26px">🔐</div>
        <h4 class="fw-black mb-1">Chào mừng trở lại!</h4>
        <p class="text-muted small mb-0">Đăng nhập để tiếp tục sử dụng Findpet</p>
      </div>
      <!-- Body -->
      <div class="card-body p-4">
        <div v-if="error" class="alert alert-danger">⚠️ {{ error }}</div>
        <div class="mb-3">
          <label class="form-label">Email <span class="text-danger">*</span></label>
          <input v-model="form.email" type="email" class="form-control" placeholder="email@gmail.com" @keyup.enter="handleLogin" />
        </div>
        <div class="mb-4">
          <label class="form-label">Mật khẩu <span class="text-danger">*</span></label>
          <div class="input-group">
            <input v-model="form.password" :type="showPw ? 'text' : 'password'" class="form-control border-end-0" placeholder="••••••••" @keyup.enter="handleLogin" />
            <button class="btn btn-outline-secondary border-start-0" @click="showPw = !showPw" type="button">
              <i :class="showPw ? 'bi bi-eye-slash' : 'bi bi-eye'"></i>
            </button>
          </div>
        </div>
        <button @click="handleLogin" :disabled="loading" class="btn btn-primary w-100">
          <span v-if="loading" class="spinner-border spinner-border-sm me-2"></span>
          Đăng nhập
        </button>
        <p class="text-center text-muted small mt-3 mb-0">
          Chưa có tài khoản? <RouterLink to="/register" class="fw-bold">Đăng ký miễn phí</RouterLink>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
const form = reactive({ email:'', password:'' })
const error = ref(''); const loading = ref(false); const showPw = ref(false)
const router = useRouter(); const auth = useAuthStore()
const handleLogin = async () => {
  if (!form.email || !form.password) return (error.value = 'Vui lòng điền đầy đủ')
  error.value = ''; loading.value = true
  try { await auth.login(form.email, form.password); router.push('/') }
  catch (err) { error.value = err.response?.data?.message || 'Đăng nhập thất bại' }
  finally { loading.value = false }
}
</script>