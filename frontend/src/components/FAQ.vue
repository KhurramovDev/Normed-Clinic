<template>
  <section class="faq reveal" id="faq">
    <div class="container">
      <div class="section-header">
        <span class="section-tag">Ko'p so'raladigan savollar</span>
        <h2 class="section-title">Foydali ma'lumotlar</h2>
        <p class="section-desc">Markazimiz va xizmatlarimiz haqida tez-tez beriladigan savollarga javoblar.</p>
      </div>

      <div class="faq-list">
        <div
          v-for="(item, idx) in faqs"
          :key="idx"
          class="faq-item"
          :class="{ open: activeIdx === idx }"
        >
          <div class="faq-q" @click="toggleFaq(idx)">
            <span>{{ item.question }}</span>
            <span class="faq-icon">+</span>
          </div>
          <div class="faq-a">
            {{ item.answer }}
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { useReveal } from '../composables/useReveal'

useReveal()

const activeIdx = ref(null)

const faqs = [
  {
    question: 'Qabulga qanday yozilish mumkin?',
    answer: 'Markazimiz shifokorlari qabuliga saytimizdagi onlayn ariza shakli orqali yoki (+998) 55-452-00-08 telefon raqamiga qo\'ng\'iroq qilib, oldindan yozilishingiz mumkin.'
  },
  {
    question: 'Statsionarga yotish uchun nima talab qilinadi?',
    answer: 'Markazimiz statsionar bo\'limiga joylashish uchun birinchi navbatda tegishli yo\'nalishdagi mutaxassis ko\'rigidan o\'tish lozim. Shifokor tavsiyasi va yo\'llanmasidan so\'ng statsionarga yotish rasmiylashtiriladi.'
  },
  {
    question: 'To\'lovlar qaysi usullarda amalga oshiriladi?',
    answer: 'Barcha xizmatlar uchun to\'lovlarni sizga qulay bo\'lgan usulda: naqd pul, Uzcard va Humo bank kartalari (terminallar), shuningdek, yuridik shaxslar uchun pul o\'tkazish yo\'li bilan amalga oshirishingiz mumkin.'
  },
  {
    question: 'Doimiy stressda yurish yurak qon tomir tizimiga ta’sir qiladimi?',
    answer: 'Ha, albatta. Surunkali stress qon tomirlarining torayishiga, qon bosimining oshishiga va yurakning zo\'riqib ishlashiga olib keladi. Bu esa yurak-qon tomir kasalliklari xavfini sezilarli darajada oshiradi. Markazimiz kardiolog-terapevti Oʻktamov Rustam Shuhratovich bunday holatlarda yurakni muntazam ko\'rikdan o\'tkazib turishni tavsiya qiladi.'
  }
]

const toggleFaq = (idx) => {
  activeIdx.value = activeIdx.value === idx ? null : idx
}
</script>
