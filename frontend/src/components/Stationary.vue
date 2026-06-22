<template>
  <section class="stationary reveal" id="stationary">
    <div class="container">
      <div class="section-header light">
        <div class="section-tag light">Statsionar & Reabilitatsiya</div>
        <h2 class="section-title light">Mehmonxona Sifatida <span class="text-gradient-light">Shinam Davolanish</span></h2>
      </div>
      <div class="stat-cards">
        <div class="stat-card" v-for="s in items" :key="s.title">
          <div class="stat-icon">{{ s.icon }}</div>
          <h3>{{ s.title }}</h3>
          <p v-html="s.desc"></p>
        </div>
      </div>
    </div>
  </section>
</template>
<script setup>
import { useReveal } from '../composables/useReveal'

useReveal()

const items = [
  { icon:'🛌', title:'60 O\'rinli Statsionar', desc:'Har bir palatada shaxsiy dush, hojatxona, doimiy issiq-sovuq suv, zamonaviy mebellar. Bemorlar uchun maxsus parhez ovqatlar tizimi.' },
  { icon:'🏪', title:'Kunduzgi Statsionar', desc:'Har kuni <strong>08:00 – 22:00</strong> uzluksiz. Malakali hamshiralar tomonidan ukol va kapelnitsa xizmatlari.' },
  { icon:'🎛️', title:'Fizioterapiya va LFK', desc:'Suyak-bo\'g\'im tizimini tiklash, qon aylanishini yaxshilash va asab tolalari faoliyatini jonlantirish uchun maxsus apparatlar.' },
  { icon:'💉', title:'Ozonoterapiya va Ignaterapiya', desc:'Organizmni toksinlardan tozalash, immunitetni ko\'tarish va asabni tinchlantirish — Sharq tabobati va zamonaviy reabilitatsiya uyg\'unligida.' },
]
</script>
