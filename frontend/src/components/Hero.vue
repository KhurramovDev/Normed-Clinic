<template>
  <section class="hero reveal" id="home">
    <div class="hero-bg-overlay"></div>
    <div class="hero-content">
      <div class="hero-badge">
        <span class="badge-dot"></span>
        Surxondaryo viloyati, Sho'rchi tumani
      </div>
      <h1 class="hero-title">
        <span class="brand-highlight">Normed<span class="plus">+</span></span> –<br/>
        Surxondaryoda salomatlik<br/>
        <span class="hero-accent">yangi standarti!</span>
      </h1>
      <p class="hero-sub">Sho'rchi tumanidagi ilg'or tibbiy texnologiyalar, malakali shifokorlar va g'amxor xizmat — bularning barchasi bir joyda.</p>
      <div class="hero-btns">
        <a href="#appointment" class="btn-primary">📅 Shifokor qabuliga yoziling</a>
        <a href="tel:+998554520008" class="btn-secondary">📞 Bizga qo'ng'iroq qiling</a>
      </div>
      <div class="hero-stats" ref="statsRef">
        <div class="stat-item" v-for="s in stats" :key="s.label">
          <template v-if="s.isStatic">
            <span class="stat-num">{{ s.current }}</span>
          </template>
          <template v-else>
            <span class="stat-num">{{ s.current }}</span><span class="stat-plus">{{ s.suffix }}</span>
          </template>
          <span class="stat-label">{{ s.label }}</span>
        </div>
      </div>
    </div>
    <div class="hero-scroll">
      <span>Pastga suring</span>
      <div class="scroll-arrow"></div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useReveal } from '../composables/useReveal'

// Scroll reveal
useReveal()

const statsRef = ref(null)
let observer = null

const stats = ref([
  { current: 0, target: 54, suffix: '+', label: 'Malakali shifokor va tibbiyot xodimi' },
  { current: 0, target: 60, suffix: '', label: 'Mehmonxona andozasidagi statsionar o\'rni' },
  { current: 0, target: 15, suffix: '+', label: 'Tibbiyot yo\'nalishlari' },
  { current: '7/24', isStatic: true, label: 'Kunduzgi statsionar va tezkor yordam' },
])

onMounted(() => {
  observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateNumbers()
        if (observer) observer.disconnect()
      }
    })
  }, { threshold: 0.1 })

  if (statsRef.value) {
    observer.observe(statsRef.value)
  }
})

onUnmounted(() => {
  if (observer) observer.disconnect()
})

function animateNumbers() {
  stats.value.forEach((stat) => {
    if (stat.isStatic) return
    let start = 0
    const end = stat.target
    const duration = 1200 // animation duration in ms
    const stepTime = Math.max(Math.floor(duration / end), 15)

    const timer = setInterval(() => {
      start += 1
      stat.current = start
      if (start >= end) {
        stat.current = end
        clearInterval(timer)
      }
    }, stepTime)
  })
}
</script>
