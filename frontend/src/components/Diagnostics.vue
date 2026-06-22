<template>
  <section class="diagnostics reveal" id="diagnostics">
    <div class="container">
      <div class="section-header">
        <div class="section-tag">Diagnostika & Laboratoriya</div>
        <h2 class="section-title">Zamonaviy <span class="text-gradient">Texnologiyalar</span></h2>
        <p class="section-desc">Xorijiy asbob-uskunalar yordamida aniq va tez natijalar</p>
      </div>
      <div class="diag-grid">
        <div class="diag-card featured">
          <div class="diag-icon-wrap">🖥️</div>
          <h3>Raqamli UTT (UZI / Dopler)</h3>
          <p>Eng so'nggi rusumdagi ultratovush skanerlari yordamida barcha ichki a'zolar, qon tomirlar tizimi va homila holati yuqori aniqlikda tekshiriladi.</p>
        </div>
        <div class="diag-card">
          <div class="diag-icon-wrap">🫀</div>
          <h3>EKG (Elektrokardiogramma)</h3>
          <p>Yurak faoliyati va ritmik holatini lahzalarda aniqlovchi, yurak kasalliklarini erta ogohlantiruvchi raqamli diagnostika.</p>
        </div>
        <div class="diag-card lab-card">
          <div class="diag-icon-wrap">🔬</div>
          <h3>Ko'p Tarmoqli Laboratoriya</h3>
          <ul class="lab-list">
            <li v-for="item in labTests" :key="item">{{ item }}</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useReveal } from '../composables/useReveal'

useReveal()

const labTests = [
  'Umumiy qon va peshob tahlillari',
  'Biokimyoviy tahlillar (jigar, buyrak fermentlari)',
  'Bakteriologik va virusologik testlar',
  'Gormonlar va immunologik tahlillar',
]
</script>
