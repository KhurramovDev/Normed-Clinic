<template>
  <section class="why-us reveal" id="why-us">
    <div class="container">
      <div class="section-header">
        <span class="section-tag">Afzalliklarimiz</span>
        <h2 class="section-title">Nega aynan "Normed+" markazini tanlashadi?</h2>
        <p class="section-desc">Bizning asosiy maqsadimiz — har bir bemorga professional, xavfsiz va zamonaviy tibbiy yordam ko'rsatishdir.</p>
      </div>

      <div class="why-grid">
        <div class="why-card" v-for="(item, idx) in reasons" :key="idx">
          <div class="why-icon-wrap">
            <span>{{ item.icon }}</span>
          </div>
          <h3>{{ item.title }}</h3>
          <p>{{ item.desc }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useReveal } from '../composables/useReveal'

useReveal()

const reasons = [
  {
    icon: '📜',
    title: 'Litsenziyalangan xizmatlar',
    desc: 'Barcha tibbiy xizmatlar davlat litsenziyasi (Litsenziya №041865) asosida rasmiy va qonuniy ko\'rsatiladi.'
  },
  {
    icon: '🔬',
    title: 'Xalqaro standartdagi uskunalar',
    desc: 'GE Healthcare, Mindray va boshqa dunyo yetakchilarining zamonaviy diagnostika uskunalari qo\'llaniladi.'
  },
  {
    icon: '📋',
    title: 'Individual davolash rejasi',
    desc: 'Har bir bemor uchun shaxsiy tahlillar va holatidan kelib chiqib, shaxsiy shifokor nazorati ostida reja tuziladi.'
  },
  {
    icon: '🔒',
    title: 'Maxfiylik kafolati',
    desc: 'Elektron tibbiy karta tizimi yordamida bemorning barcha tibbiy ma\'lumotlari xavfsiz va maxfiy saqlanadi.'
  },
  {
    icon: '📍',
    title: 'Qulay joylashuv va avtoturargoh',
    desc: 'Markazimiz qulay joyda joylashgan bo\'lib, bemorlar va ularning yaqinlari uchun keng, bepul avtoturargoh mavjud.'
  }
]
</script>
