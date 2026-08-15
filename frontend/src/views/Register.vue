<template>
  <div class="min-vh-100 d-flex align-items-center justify-content-center p-3" style="background:var(--pf-gray-50)">
    <div class="card overflow-hidden w-100" style="max-width:420px">
      <div class="p-4 text-center" style="background:linear-gradient(135deg,var(--pf-primary-light),var(--pf-teal-light))">
        <div class="mx-auto mb-3 d-flex align-items-center justify-content-center bg-white rounded-circle shadow" style="width:58px;height:58px;font-size:26px">📝</div>
        <h4 class="fw-black mb-1">Tạo tài khoản mới</h4>
        <p class="text-muted small mb-0">Tham gia cộng đồng Findpet ngay hôm nay</p>
      </div>
      <div class="card-body p-4">
        <div v-if="error"   class="alert alert-danger">{{ error }}</div>
        <div v-if="success" class="alert alert-success">{{ success }}</div>
        <div class="mb-3">
          <label class="form-label">Họ tên <span class="text-danger">*</span></label>
          <input v-model="form.name" type="text" class="form-control" placeholder="Nguyễn Văn A" />
        </div>
        <div class="mb-3">
          <label class="form-label">Email <span class="text-danger">*</span></label>
          <input v-model="form.email" type="email" class="form-control" placeholder="email@gmail.com" />
        </div>
        <div class="mb-3">
          <label class="form-label">Số điện thoại</label>
          <input v-model="form.phone" type="tel" class="form-control" placeholder="0909 123 456" />
        </div>
        <div class="mb-4">
          <label class="form-label">Mật khẩu <span class="text-danger">*</span></label>
          <input v-model="form.password" type="password" class="form-control" placeholder="Tối thiểu 6 ký tự" />
        </div>
        <button @click="handleRegister" :disabled="loading" class="btn btn-primary w-100">
          <span v-if="loading" class="spinner-border spinner-border-sm me-2"></span>
          Đăng ký
        </button>
        <p class="text-center text-muted small mt-3 mb-0">
          Đã có tài khoản? <RouterLink to="/login" class="fw-bold">Đăng nhập</RouterLink>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
const form = reactive({ name:'', email:'', phone:'', password:'' })
const error = ref(''); const success = ref(''); const loading = ref(false)
const router = useRouter(); const auth = useAuthStore()
const handleRegister = async () => {
  if (!form.name || !form.email || !form.password) return (error.value = 'Vui lòng điền đầy đủ thông tin bắt buộc')
  error.value = ''; loading.value = true
  try { await auth.register(form); success.value = '✅ Đăng ký thành công! Đang chuyển hướng...'; setTimeout(() => router.push('/login'), 1500) }
  catch (err) { error.value = err.response?.data?.message || 'Đăng ký thất bại' }
  finally { loading.value = false }
}
</script>