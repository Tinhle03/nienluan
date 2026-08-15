<template>
  <div class="row justify-content-center">
    <div class="col-md-8">
      <h4 class="fw-bold mb-4">📢 Đăng tin thú cưng</h4>

      <div v-if="error"   class="alert alert-danger">{{ error }}</div>
      <div v-if="success" class="alert alert-success">{{ success }}</div>

      <div class="card p-4 shadow-sm">
        <!-- Loại tin -->
        <div class="mb-3">
          <label class="form-label fw-semibold">Loại tin *</label>
          <div class="d-flex gap-3">
            <div class="form-check">
              <input v-model="form.type" class="form-check-input" type="radio" value="lost" id="lost" />
              <label class="form-check-label" for="lost">🔍 Thú cưng thất lạc</label>
            </div>
            <div class="form-check">
              <input v-model="form.type" class="form-check-input" type="radio" value="adopt" id="adopt" />
              <label class="form-check-label" for="adopt">🏠 Cho nhận nuôi</label>
            </div>
          </div>
        </div>

        <div class="row g-3">
          <div class="col-md-6">
            <label class="form-label">Tên thú cưng</label>
            <input v-model="form.petName" type="text" class="form-control" />
          </div>
          <div class="col-md-6">
            <label class="form-label">Loài *</label>
            <select v-model="form.petType" class="form-select">
              <option value="">-- Chọn loài --</option>
              <option>Chó</option>
              <option>Mèo</option>
              <option>Khác</option>
            </select>
          </div>
          <div class="col-md-6">
            <label class="form-label">Giống loài</label>
            <input v-model="form.breed" type="text" class="form-control" />
          </div>
          <div class="col-md-6">
            <label class="form-label">Màu sắc</label>
            <input v-model="form.color" type="text" class="form-control" />
          </div>
          <div class="col-md-6">
            <label class="form-label">Tuổi</label>
            <input v-model="form.age" type="text" class="form-control" placeholder="VD: 2 tuổi" />
          </div>
          <div class="col-md-6">
            <label class="form-label">Khu vực *</label>
            <input v-model="form.area" type="text" class="form-control" placeholder="VD: Ninh Kiều, Cần Thơ" />
          </div>

          <!-- Chỉ hiện nếu loại = lost -->
          <div v-if="form.type === 'lost'" class="col-md-6">
            <label class="form-label">Ngày thất lạc</label>
            <input v-model="form.lostDate" type="date" class="form-control" />
          </div>

          <!-- Chỉ hiện nếu loại = adopt -->
          <template v-if="form.type === 'adopt'">
            <div class="col-md-6">
              <label class="form-label">Tình trạng sức khỏe</label>
              <input v-model="form.health" type="text" class="form-control" />
            </div>
            <div class="col-12">
              <label class="form-label">Điều kiện nhận nuôi</label>
              <input v-model="form.condition" type="text" class="form-control" />
            </div>
          </template>

          <div class="col-12">
            <label class="form-label">Mô tả đặc điểm nhận dạng</label>
            <textarea v-model="form.description" class="form-control" rows="3"></textarea>
          </div>
          <div class="col-md-6">
            <label class="form-label">Số điện thoại liên hệ</label>
            <input v-model="form.phone" type="text" class="form-control" />
          </div>
          <div class="col-md-6">
            <label class="form-label">Email liên hệ</label>
            <input v-model="form.contactEmail" type="email" class="form-control" />
          </div>
          <div class="col-12">
            <label class="form-label">Hình ảnh (tối đa 5 ảnh)</label>
            <input @change="handleImages" type="file" class="form-control" multiple accept="image/*" />
          </div>
        </div>

        <button @click="handleSubmit" :disabled="loading" class="btn btn-primary mt-4 w-100">
          <span v-if="loading" class="spinner-border spinner-border-sm me-2"></span>
          Đăng tin
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import api from '../api'

const router  = useRouter()
const error   = ref('')
const success = ref('')
const loading = ref(false)
const images  = ref([])

const form = reactive({
  type: 'lost', petName: '', petType: '', breed: '', color: '',
  age: '', area: '', lostDate: '', description: '',
  health: '', condition: '', phone: '', contactEmail: ''
})

const handleImages = e => { images.value = e.target.files }

const handleSubmit = async () => {
  error.value = success.value = ''
  if (!form.petType || !form.area)
    return (error.value = 'Vui lòng điền đầy đủ thông tin bắt buộc (*)')

  loading.value = true
  try {
    const fd = new FormData()
    Object.entries(form).forEach(([k, v]) => {
      if (k === 'phone')        fd.append('contact[phone]', v)
      else if (k === 'contactEmail') fd.append('contact[email]', v)
      else fd.append(k, v)
    })
    Array.from(images.value).forEach(f => fd.append('images', f))

    await api.post('/posts', fd, { headers: { 'Content-Type': 'multipart/form-data' } })
    success.value = 'Đăng tin thành công!'
    setTimeout(() => router.push('/'), 1500)
  } catch (err) {
    error.value = err.response?.data?.message || 'Đăng tin thất bại'
  } finally {
    loading.value = false
  }
}
</script>