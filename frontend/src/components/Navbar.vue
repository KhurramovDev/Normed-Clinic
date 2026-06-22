<template>
  <nav class="navbar" :class="{ scrolled: isScrolled }">
    <div class="nav-container">
      <a href="/" class="nav-logo">
        <span class="logo-text">normed<span class="logo-plus">+</span></span>
        <span class="logo-sub">Xususiy Tibbiy Markaz</span>
      </a>
      <ul class="nav-links" :class="{ open: menuOpen }">
        <li><a href="#about" @click="closeMenu">Biz Haqimizda</a></li>
        <li><a href="#doctors" @click="closeMenu">Shifokorlar</a></li>
        <li><a href="#diagnostics" @click="closeMenu">Diagnostika</a></li>
        <li><a href="#stationary" @click="closeMenu">Statsionar</a></li>
        <li><a href="#gallery" @click="closeMenu">Galereya</a></li>
        <li><a href="#contacts" @click="closeMenu">Aloqa</a></li>
      </ul>
      <a href="tel:+998554520008" class="nav-cta">📞 Qo'ng'iroq</a>
      <button class="burger" @click="menuOpen = !menuOpen" aria-label="Menu">
        <span></span><span></span><span></span>
      </button>
    </div>
  </nav>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
const isScrolled = ref(false)
const menuOpen = ref(false)
const closeMenu = () => { menuOpen.value = false }
const onScroll = () => { isScrolled.value = window.scrollY > 50 }
onMounted(() => window.addEventListener('scroll', onScroll))
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>
