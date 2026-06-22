<template>
  <section class="about reveal" id="about">
    <div class="container">
      <div class="about-grid">
        <div class="about-images">
          <div class="img-main">
            <img src="/rasmlar/rasm4.jfif" alt="Normed+ bino" loading="lazy"/>
            <div class="img-badge-float"><span>2024</span><small>yildan buyon</small></div>
          </div>
          <div class="img-secondary">
            <img src="/rasmlar/rasm3.jfif" alt="Normed+ kutish xonasi" loading="lazy"/>
          </div>
        </div>
        <div class="about-text">
          <div class="section-tag">Biz Haqimizda</div>
          <h2 class="section-title">Xalqaro standartlar asosida <span class="text-gradient">sifatli tibbiy xizmat</span></h2>
          <p class="about-desc"><strong>Normed+</strong> ko'p tarmoqli tibbiyot markazi Surxondaryo viloyati, Sho'rchi tumanida aholiga xalqaro standartlar asosida tezkor va sifatli tibbiy xizmat ko'rsatish maqsadida tashkil etilgan. Markazimiz eng so'nggi rusumdagi xorijiy tibbiy asbob-uskunalar bilan jihozlangan bo'lib, hududda <strong>54 ta yangi ish o'rni</strong> yaratilishiga xizmat qildi.</p>
          <p class="about-desc">Bizning bosh maqsadimiz — kasalliklarni dastlabki bosqichlarda aniqlash (skrining), aniq laboratoriya tahlillari asosida to'g'ri tashxis qo'yish va har bir bemorga individual yondashgan holda samarali davolash choralarini ko'rishdir.</p>
          <div class="about-features">
            <div class="feature-chip" v-for="f in features" :key="f">{{ f }}</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useReveal } from '../composables/useReveal'

useReveal()

const features = ['✅ Xorijiy Asbob-Uskunalar','✅ Individual Yondashuv','✅ 100% Tibbiy Maxfiylik','✅ Zamonaviy Laboratoriya']
</script>
