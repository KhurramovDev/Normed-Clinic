<template>
  <section class="gallery reveal" id="gallery">
    <div class="container">
      <div class="section-header">
        <div class="section-tag">Galereya</div>
        <h2 class="section-title">Klinikamiz <span class="text-gradient">Ko'rinishi</span></h2>
      </div>
      <div class="gallery-grid">
        <div class="gallery-item large" @click="openLight(0)">
          <img src="/rasmlar/rasm1.jfif" alt="Normed+ logo" loading="lazy"/>
          <div class="gallery-overlay"><span>Normed+ Markazi</span></div>
        </div>
        <div class="gallery-item" @click="openLight(1)">
          <img src="/rasmlar/rasm2.jfif" alt="Qabul xonasi" loading="lazy"/>
          <div class="gallery-overlay"><span>Qabul Xonasi</span></div>
        </div>
        <div class="gallery-item" @click="openLight(2)">
          <img src="/rasmlar/rasm3.jfif" alt="Kutish zali" loading="lazy"/>
          <div class="gallery-overlay"><span>Kutish Zali</span></div>
        </div>
        <div class="gallery-item" @click="openLight(3)">
          <img src="/rasmlar/rasm4.jfif" alt="Klinika binosi" loading="lazy"/>
          <div class="gallery-overlay"><span>Klinika Binosi</span></div>
        </div>
      </div>
    </div>

    <!-- Lightbox -->
    <div class="lightbox" v-if="lightIndex !== null" @click.self="lightIndex = null">
      <button class="lb-close" @click="lightIndex = null">✕</button>
      <button class="lb-prev" @click="prev">‹</button>
      <img :src="images[lightIndex]" class="lb-img" alt=""/>
      <button class="lb-next" @click="next">›</button>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { useReveal } from '../composables/useReveal'

useReveal()

const images = ['/rasmlar/rasm1.jfif','/rasmlar/rasm2.jfif','/rasmlar/rasm3.jfif','/rasmlar/rasm4.jfif']
const lightIndex = ref(null)
const openLight = (i) => { lightIndex.value = i }
const prev = () => { lightIndex.value = (lightIndex.value - 1 + images.length) % images.length }
const next = () => { lightIndex.value = (lightIndex.value + 1) % images.length }
</script>
