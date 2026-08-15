<template>
  <RouterLink :to="`/posts/${post._id}`" class="text-decoration-none">
    <div class="card h-100" style="transition:transform .2s,box-shadow .2s;cursor:pointer"
      @mouseenter="e => e.currentTarget.style.cssText += ';transform:translateY(-4px);box-shadow:0 12px 32px rgba(0,0,0,.12)!important'"
      @mouseleave="e => e.currentTarget.style.cssText += ';transform:translateY(0);box-shadow:0 1px 4px rgba(0,0,0,.07)!important'">

      <!-- Image -->
      <div style="position:relative;overflow:hidden;aspect-ratio:4/3;background:var(--pf-gray-100)">
        <img :src="imageSrc" :alt="post.petName" class="w-100 h-100" style="object-fit:cover;transition:transform .35s" />

        <!-- Badges -->
        <span :class="['badge position-absolute top-0 start-0 m-2', post.type==='lost' ? 'bg-danger' : 'bg-success']">
          {{ post.type === 'lost' ? '🔍 Thất lạc' : '🏠 Nhận nuôi' }}
        </span>
        <span v-if="isNew" class="badge bg-warning text-dark position-absolute top-0 end-0 m-2">✨ Mới</span>

        <!-- Resolved overlay -->
        <div v-if="post.status === 'resolved'"
          style="position:absolute;inset:0;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center">
          <span style="font-family:'Nunito',sans-serif;font-weight:900;font-size:16px;color:#fff;border:2px solid rgba(255,255,255,.8);padding:4px 12px;border-radius:6px;transform:rotate(-8deg);text-transform:uppercase;letter-spacing:.06em">
            {{ post.type === 'lost' ? 'Đã tìm thấy' : 'Đã có người nhận' }}
          </span>
        </div>
      </div>

      <!-- Body -->
      <div class="card-body pb-2">
        <h6 class="fw-bold mb-2" style="font-family:'Nunito',sans-serif;color:var(--pf-gray-900)">
          {{ post.petName || 'Chưa đặt tên' }}
        </h6>
        <p class="text-muted small mb-1">
          <i class="bi bi-tag me-1"></i>{{ post.petType }}<span v-if="post.breed"> · {{ post.breed }}</span>
        </p>
        <p class="text-muted small mb-1">
          <i class="bi bi-geo-alt me-1"></i>{{ post.area }}
        </p>
        <p v-if="post.type==='lost' && post.lostDate" class="text-muted small mb-0">
          <i class="bi bi-calendar me-1"></i>Mất ngày {{ formatDate(post.lostDate) }}
        </p>
      </div>

      <!-- Footer -->
      <div class="card-footer d-flex justify-content-between align-items-center py-2">
        <div class="d-flex align-items-center gap-2">
          <div style="width:24px;height:24px;border-radius:50%;background:var(--pf-primary-light);color:var(--pf-primary-dark);font-family:'Nunito',sans-serif;font-weight:800;font-size:10px;display:flex;align-items:center;justify-content:center">
            {{ authorInitial }}
          </div>
          <span class="text-muted" style="font-size:12px">{{ post.author?.name || 'Ẩn danh' }}</span>
        </div>
        <span class="text-muted" style="font-size:12px">{{ timeAgo }}</span>
      </div>
    </div>
  </RouterLink>
</template>

<script setup>
import { computed } from 'vue'
const props = defineProps({ post: Object })

const imageSrc = computed(() =>
  props.post.images?.length
    ? `http://localhost:5000/uploads/${props.post.images[0]}`
    : `https://placehold.co/400x300/FDF0E6/CF6A2C?text=${encodeURIComponent(props.post.petType || 'Pet')}`
)
const authorInitial = computed(() =>
  (props.post.author?.name || '?').split(' ').map(w => w[0]).join('').slice(0,2).toUpperCase()
)
const isNew = computed(() => (Date.now() - new Date(props.post.createdAt)) / 3600000 < 24)
const formatDate = d => new Date(d).toLocaleDateString('vi-VN')
const timeAgo = computed(() => {
  const s = (Date.now() - new Date(props.post.createdAt)) / 1000
  if (s < 60)        return 'Vừa xong'
  if (s < 3600)      return `${Math.floor(s/60)} phút trước`
  if (s < 86400)     return `${Math.floor(s/3600)} giờ trước`
  if (s < 86400*7)   return `${Math.floor(s/86400)} ngày trước`
  return formatDate(props.post.createdAt)
})
</script>