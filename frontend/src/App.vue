<template>
  <div>
    <Navbar />
    <main class="container py-4" :style="{ paddingBottom: isMessages ? '260px' : '' }">
      <RouterView />
    </main>
    <Footer />
  </div>
</template>

<script setup>
import Navbar from './components/Navbar.vue'
import Footer from './components/Footer.vue'
import { useRoute } from 'vue-router'
import { computed } from 'vue'

const route = useRoute()
const isMessages = computed(() => route.path.startsWith('/messages') || route.path.startsWith('/notifications'))
</script>