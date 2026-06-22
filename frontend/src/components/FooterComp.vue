<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <span class="logo-text footer-logo">normed<span class="logo-plus">+</span></span>
          <p>Surxondaryo viloyati, Sho'rchi tumanidagi zamonaviy xususiy tibbiyot markazi.</p>
          <div class="footer-phones">
            <a href="tel:+998554520008">📞 +998 (55) 452-00-08</a>
            <a href="tel:+998900082028">📱 +998 (90) 008-20-28</a>
            <a href="tel:+998882280008">📞 +998 (88) 228-00-08</a>
          </div>
        </div>
        <div class="footer-links-col">
          <h5>Sahifalar</h5>
          <ul>
            <li><a href="#about">Biz Haqimizda</a></li>
            <li><a href="#doctors">Shifokorlar</a></li>
            <li><a href="#diagnostics">Diagnostika</a></li>
            <li><a href="#stationary">Statsionar</a></li>
            <li><a href="#gallery">Galereya</a></li>
            <li><a href="#contacts">Aloqa</a></li>
          </ul>
        </div>
        <div class="footer-links-col">
          <h5>Mutaxassisliklar</h5>
          <ul>
            <li><a href="#doctors">Kardiologiya</a></li>
            <li><a href="#doctors">Nevrologiya</a></li>
            <li><a href="#doctors">Urologiya</a></li>
            <li><a href="#doctors">Ginekologiya</a></li>
            <li><a href="#doctors">LOR</a></li>
            <li><a href="#doctors">Pediatriya</a></li>
          </ul>
        </div>
        <div class="footer-info-col">
          <h5>Ish Vaqti</h5>
          <div class="work-hours">
            <div><span>Shifokorlar:</span> Du–Sha 08:00–17:00</div>
            <div><span>Statsionar:</span> 7 kun 08:00–22:00</div>
          </div>
          <h5 style="margin-top:1.5rem">To'lov</h5>
          <div class="payment-badges">
            <span class="pay-badge">💵 Naqd</span>
            <span class="pay-badge">🟦 Uzcard</span>
            <span class="pay-badge">🟩 Humo</span>
          </div>
          <div style="margin-top:1.5rem">
            <RouterLink to="/admin" class="admin-link">🔒 Admin Panel</RouterLink>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <p>© 2024 Normed+ Xususiy Tibbiy Markaz. Barcha huquqlar himoyalangan.</p>
        <p>Surxondaryo viloyati, Sho'rchi tumani</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { RouterLink } from 'vue-router'
</script>
