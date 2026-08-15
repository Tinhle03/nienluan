<template>
  <div class="card p-3 mb-4 shadow-sm">
    <div class="row g-2">
      <div class="col-md-3">
        <input
          v-model="filters.search"
          @input="emit('update', filters)"
          type="text"
          class="form-control"
          placeholder="🔍 Tìm theo tên thú cưng..."
        />
      </div>
      <div class="col-md-2">
        <select v-model="filters.type" @change="emit('update', filters)" class="form-select">
          <option value="">Tất cả loại</option>
          <option value="lost">Thất lạc</option>
          <option value="adopt">Cho nhận nuôi</option>
        </select>
      </div>
      <div class="col-md-2">
        <select v-model="filters.petType" @change="emit('update', filters)" class="form-select">
          <option value="">Tất cả loài</option>
          <option value="Chó">Chó</option>
          <option value="Mèo">Mèo</option>
          <option value="Khác">Khác</option>
        </select>
      </div>
      <div class="col-md-3">
        <input
          v-model="filters.area"
          @input="emit('update', filters)"
          type="text"
          class="form-control"
          placeholder="📍 Khu vực..."
        />
      </div>
      <div class="col-md-2">
        <button @click="resetFilters" class="btn btn-outline-secondary w-100">
          Xóa bộ lọc
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'

const emit = defineEmits(['update'])

const filters = reactive({ search: '', type: '', petType: '', area: '' })

const resetFilters = () => {
  Object.assign(filters, { search: '', type: '', petType: '', area: '' })
  emit('update', filters)
}
</script>