<template>
  <div class="row justify-content-center">
    <div class="col-md-8">

      <!-- Loading skeleton -->
      <div v-if="loading" class="text-center py-5">
        <div class="spinner-border text-primary"></div>
        <p class="mt-2 text-muted">Đang tải bài đăng...</p>
      </div>

      <template v-else>
        <div class="d-flex align-items-center gap-3 mb-4">
          <button @click="router.back()" class="btn btn-outline-secondary btn-sm">
            <i class="bi bi-arrow-left"></i> Quay lại
          </button>
          <h4 class="fw-bold mb-0">✏️ Chỉnh sửa bài đăng</h4>
        </div>

        <div v-if="error"   class="alert alert-danger">{{ error }}</div>
        <div v-if="success" class="alert alert-success">{{ success }}</div>

        <div class="card p-4 shadow-sm">

          <!-- Loại tin (không cho đổi) -->
          <div class="mb-3">
            <label class="form-label fw-semibold">Loại tin</label>
            <input
              :value="form.type === 'lost' ? '🔍 Thú cưng thất lạc' : '🏠 Cho nhận nuôi'"
              class="form-control bg-light"
              disabled
            />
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
              <input v-model="form.area" type="text" class="form-control" />
            </div>

            <!-- Trạng thái -->
            <div class="col-md-6">
              <label class="form-label">Trạng thái</label>
              <select v-model="form.status" class="form-select">
                <option value="active">
                  {{ form.type === 'lost' ? '🔍 Đang tìm kiếm' : '🏠 Đang cho nhận nuôi' }}
                </option>
                <option value="resolved">
                  {{ form.type === 'lost' ? '✅ Đã tìm thấy' : '✅ Đã có người nhận nuôi' }}
                </option>
              </select>
            </div>

            <!-- Ngày thất lạc (chỉ lost) -->
            <div v-if="form.type === 'lost'" class="col-md-6">
              <label class="form-label">Ngày thất lạc</label>
              <input v-model="form.lostDate" type="date" class="form-control" />
            </div>

            <!-- Adopt only -->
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
              <label class="form-label">Mô tả</label>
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

            <!-- Ảnh hiện tại -->
            <div class="col-12" v-if="currentImages.length">
              <label class="form-label">Ảnh hiện tại</label>
              <div class="d-flex flex-wrap gap-2">
                <div
                  v-for="(img, i) in currentImages"
                  :key="i"
                  class="position-relative"
                >
                  <img
                    :src="`http://localhost:5000/uploads/${img}`"
                    style="width:90px; height:90px; object-fit:cover"
                    class="rounded border"
                  />
                  <button
                    @click="removeImage(i)"
                    class="btn btn-danger btn-sm position-absolute top-0 end-0"
                    style="padding:1px 5px; font-size:11px"
                    title="Xóa ảnh này"
                  >✕</button>
                </div>
              </div>
              <small class="text-muted">Nhấn ✕ để xóa ảnh, hoặc upload ảnh mới bên dưới để thay thế toàn bộ.</small>
            </div>

            <!-- Upload ảnh mới -->
            <div class="col-12">
              <label class="form-label">Upload ảnh mới (sẽ thay thế ảnh cũ)</label>
              <input @change="handleImages" type="file" class="form-control" multiple accept="image/*" />
              <!-- Preview ảnh mới -->
              <div v-if="newImagePreviews.length" class="d-flex flex-wrap gap-2 mt-2">
                <img
                  v-for="(src, i) in newImagePreviews" :key="i"
                  :src="src"
                  style="width:90px; height:90px; object-fit:cover"
                  class="rounded border border-primary"
                />
              </div>
            </div>
          </div>

          <div class="d-flex gap-2 mt-4">
            <button @click="handleSubmit" :disabled="saving" class="btn btn-primary flex-grow-1">
              <span v-if="saving" class="spinner-border spinner-border-sm me-2"></span>
              <i v-else class="bi bi-check-lg me-1"></i>
              Lưu thay đổi
            </button>
            <button @click="router.back()" class="btn btn-outline-secondary">
              Hủy
            </button>
          </div>

        </div>
      </template>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import api from '../api'

const route  = useRoute()
const router = useRouter()
const auth   = useAuthStore()

const loading = ref(true)
const saving  = ref(false)
const error   = ref('')
const success = ref('')

const form = reactive({
  type: '', petName: '', petType: '', breed: '', color: '', age: '',
  area: '', lostDate: '', description: '', health: '', condition: '',
  phone: '', contactEmail: '', status: 'active'
})

const currentImages    = ref([])   // ảnh đang có trên server
const newImages        = ref([])   // file ảnh mới user chọn
const newImagePreviews = ref([])   // preview ảnh mới

// Load bài đăng hiện tại
onMounted(async () => {
  try {
    const { data } = await api.get(`/posts/${route.params.id}`)

    // Kiểm tra quyền: chỉ chủ bài hoặc admin mới được sửa
    if (data.author._id !== auth.user?.id && !auth.isAdmin) {
      router.push('/')
      return
    }

    // Điền dữ liệu vào form
    Object.assign(form, {
      type:         data.type,
      petName:      data.petName    || '',
      petType:      data.petType    || '',
      breed:        data.breed      || '',
      color:        data.color      || '',
      age:          data.age        || '',
      area:         data.area       || '',
      description:  data.description|| '',
      health:       data.health     || '',
      condition:    data.condition  || '',
      status:       data.status     || 'active',
      phone:        data.contact?.phone || '',
      contactEmail: data.contact?.email || '',
      lostDate:     data.lostDate
        ? new Date(data.lostDate).toISOString().split('T')[0]
        : ''
    })

    currentImages.value = data.images || []
  } catch {
    error.value = 'Không thể tải bài đăng.'
  } finally {
    loading.value = false
  }
})

// Xóa 1 ảnh khỏi danh sách hiện tại
const removeImage = index => {
  currentImages.value.splice(index, 1)
}

// Chọn ảnh mới + preview
const handleImages = e => {
  newImages.value = e.target.files
  newImagePreviews.value = []
  Array.from(e.target.files).forEach(file => {
    const reader = new FileReader()
    reader.onload = ev => newImagePreviews.value.push(ev.target.result)
    reader.readAsDataURL(file)
  })
}

const handleSubmit = async () => {
  error.value = success.value = ''
  if (!form.petType || !form.area)
    return (error.value = 'Vui lòng điền đầy đủ thông tin bắt buộc (*)')

  saving.value = true
  try {
    const fd = new FormData()

    // Append các field thông thường
    const skip = ['phone', 'contactEmail']
    Object.entries(form).forEach(([k, v]) => {
      if (!skip.includes(k)) fd.append(k, v)
    })
    fd.append('contact[phone]', form.phone)
    fd.append('contact[email]', form.contactEmail)

    // Nếu có ảnh mới → upload ảnh mới
    // Nếu không → giữ ảnh cũ (gửi danh sách ảnh còn lại)
    if (newImages.value.length) {
      Array.from(newImages.value).forEach(f => fd.append('images', f))
    } else {
      currentImages.value.forEach(img => fd.append('keepImages[]', img))
    }

    await api.put(`/posts/${route.params.id}`, fd, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })

    success.value = '✅ Cập nhật thành công!'
    setTimeout(() => router.push(`/posts/${route.params.id}`), 1200)
  } catch (err) {
    error.value = err.response?.data?.message || 'Cập nhật thất bại'
  } finally {
    saving.value = false
  }
}
</script>