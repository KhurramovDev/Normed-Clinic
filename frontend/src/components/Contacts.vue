<template>
  <section class="contacts reveal" id="contacts">
    <div class="container">
      <div class="section-header">
        <div class="section-tag">Aloqa</div>
        <h2 class="section-title">Biz bilan <span class="text-gradient">Bog'laning</span></h2>
      </div>
      <div class="contacts-grid">
        <div class="contact-card" v-for="c in contacts" :key="c.title">
          <div class="contact-icon">{{ c.icon }}</div>
          <h4>{{ c.title }}</h4>
          <a v-if="c.href" :href="c.href">{{ c.value }}</a>
          <p v-else>{{ c.value }}</p>
          <small v-if="c.note">{{ c.note }}</small>
        </div>
      </div>
      <div class="map-placeholder">
        <div class="map-icon">🗺️</div>
        <h3>Normed+ Tibbiy Markaz</h3>
        <p>Sho'rchi tumani, Bo'ston MFY, Mustaqillik ko'chasi, 7-uy</p>
        <a href="https://yandex.uz/maps/-/CLaj5QKl" target="_blank" class="btn-map">Yandex Xaritada Ko'rish →</a>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useReveal } from '../composables/useReveal'

useReveal()

const contacts = [
  { icon:'📞', title:'Call-Center', href:'tel:+998554520008', value:'+998 (55) 452-00-08' },
  { icon:'📱', title:'Registratura', href:'tel:+998900082028', value:'+998 (90) 008-20-28' },
  { icon:'📞', title:"Qo'shimcha Aloqa", href:'tel:+998882280008', value:'+998 (88) 228-00-08' },
  { icon:'📍', title:'Manzil', href:null, value:"Surxondaryo, Sho'rchi tumani, Bo'ston MFY, Mustaqillik ko'chasi, 7-uy", note:"Mo'ljal: Sho'rchi shahri, Afruz to'yxonasidan o'tgach, Xayrabod ko'chasi chorrahasi, Markaz supermarket yoni" },
]
</script>
