<template>
  <footer :class="[{ 'fixed-footer': isFixed }, 'mt-5', 'py-5']" style="background:var(--pf-gray-900);color:rgba(255,255,255,.55)">
    <div class="container">
      <div class="row g-4 mb-4">
        <div class="col-12 col-md-5">
          <div style="font-family:'Nunito',sans-serif;font-weight:900;font-size:20px;color:#fff" class="mb-2">
            🐾 Find<span style="color:var(--pf-primary)">Pet</span>
          </div>
          <p style="font-size:14px;line-height:1.7;max-width:280px">
            Nền tảng kết nối cộng đồng yêu thú cưng tại Cần Thơ. Cùng nhau tìm lại những người bạn bốn chân.
          </p>
          <div style="color:var(--pf-primary);font-family:'Nunito',sans-serif;font-weight:700;font-size:14px">
            📞 Hotline: <a href="tel:1900xxxx" style="color:var(--pf-primary)">0939760774</a>
          </div>
        </div>
        <div class="col-6 col-md-3 offset-md-1">
          <h6 style="font-family:'Nunito',sans-serif;font-weight:700;font-size:12px;color:#fff;text-transform:uppercase;letter-spacing:.07em" class="mb-3">Khám phá</h6>
          <ul class="list-unstyled d-flex flex-column gap-2">
            <li><RouterLink to="/?type=lost" style="color:rgba(255,255,255,.5);font-size:14px;text-decoration:none" class="footer-link">🔍 Tìm thú cưng thất lạc</RouterLink></li>
            <li><RouterLink to="/?type=adopt" style="color:rgba(255,255,255,.5);font-size:14px;text-decoration:none" class="footer-link">🏠 Cho nhận nuôi</RouterLink></li>
            <li><RouterLink to="/create" style="color:rgba(255,255,255,.5);font-size:14px;text-decoration:none" class="footer-link">📢 Đăng tin mới</RouterLink></li>
          </ul>
        </div>
        <div class="col-6 col-md-3">
          <h6 style="font-family:'Nunito',sans-serif;font-weight:700;font-size:12px;color:#fff;text-transform:uppercase;letter-spacing:.07em" class="mb-3">Hỗ trợ</h6>
          <ul class="list-unstyled d-flex flex-column gap-2">
            <li><span style="color:var(--pf-primary);font-size:14px;text-decoration:none">Môn: </span><a href="#" style="color:rgba(255,255,255,.5);font-size:14px;text-decoration:none" class="footer-link">Niên luận ngành Công nghệ thông tin - 2026</a></li>
            <li><span style="color:var(--pf-primary);font-size:14px;text-decoration:none">SV: </span><a href="#" style="color:rgba(255,255,255,.5);font-size:14px;text-decoration:none" class="footer-link">Lê Chung Tình (MSSV: DC24V7K033)</a></li>
            <li><span style="color:var(--pf-primary);font-size:14px;text-decoration:none">GVHD: </span><a href="#" style="color:rgba(255,255,255,.5);font-size:14px;text-decoration:none" class="footer-link">ThS Nguyễn Minh Trung</a></li>
          </ul>
        </div>
      </div>
      <hr style="border-color:rgba(255,255,255,.08)">
      <div class="d-flex justify-content-between align-items-center flex-wrap gap-2" style="font-size:13px">
        <span>© {{ new Date().getFullYear() }} FindPet Cần Thơ. Phát triển bởi Lê Chung Tình - CTU</span>
        <span style="color:rgba(255,255,255,.3)">Made with ❤️ for pets</span>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { useRoute } from 'vue-router'
import { computed } from 'vue'

const route = useRoute()
const isFixed = computed(() => route.path.startsWith('/messages') || route.path.startsWith('/notifications'))
</script>

<style scoped>
.footer-link:hover { color: #fff !important; }
.fixed-footer {
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  z-index: 50;
}
</style>