<template>
  <section class="infra reveal" id="infra">
    <div class="container">
      <div class="section-header">
        <div class="section-tag">Qulayliklar</div>
        <h2 class="section-title">Bemorlar uchun <span class="text-gradient">Barcha Sharoit</span></h2>
      </div>
      <div class="infra-grid">
        <div class="infra-item" v-for="item in items" :key="item.title">
          <span class="infra-emoji">{{ item.icon }}</span>
          <div>
            <h4>{{ item.title }}</h4>
            <p>{{ item.desc }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
<script setup>
import { useReveal } from '../composables/useReveal'

useReveal()

const items = [
  { icon:'♿', title:"To'liq Inklyuzivlik", desc:"Harakatlanishi cheklangan insonlar va nogironlar aravachalari uchun qulay pandus." },
  { icon:'🍼', title:'Onalar va Bolalar Xonasi', desc:'Yosh onalar uchun barcha gigiyenik sharoitlarga ega maxsus xona.' },
  { icon:'☕', title:'Shifobaxsh Fitobar', desc:'Tabiiy dorivor giyohlar, shifobaxsh choylar va kislorodli kokteyllar.' },
  { icon:'💊', title:'Klinika Dorixonasi', desc:"Shifokor retsepti bo'yicha dori-darmonlarni klinikadan chiqmasdan, hamyonbop narxlarda xarid qilish." },
  { icon:'🚗', title:'Bepul Avtoturargoh', desc:'Bemorlar va ularning yaqinlari uchun keng va mutlaqo bepul parkovka.' },
  { icon:'💳', title:"Qulay To'lov", desc:"Naqd pul va barcha turdagi plastik kartalar (Uzcard, Humo) orqali to'lov." },
]
</script>
