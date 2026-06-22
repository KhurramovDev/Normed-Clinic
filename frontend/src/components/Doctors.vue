<template>
  <section class="doctors reveal" id="doctors">
    <div class="container">
      <div class="section-header">
        <div class="section-tag">Mutaxassisliklar</div>
        <h2 class="section-title">Shifokorlarimiz va <span class="text-gradient">Yo'nalishlar</span></h2>
        <p class="section-desc">15+ mutaxassislik bo'yicha tajribali shifokorlar xizmatida</p>
      </div>
      <div class="doctors-grid">
        <div class="doctor-card" v-for="d in specialties" :key="d.title">
          <div class="doctor-icon">{{ d.icon }}</div>
          <h3>{{ d.title }}</h3>
          <p>{{ d.desc }}</p>
          <div class="card-arrow">→</div>
        </div>
      </div>

      <!-- Dynamic Doctors Jamoamiz Section -->
      <div v-if="doctors && doctors.length > 0" class="doctors-team-section">
        <div class="section-header team-header">
          <div class="section-tag">Bizning Jamoa</div>
          <h2 class="section-title">Klinika <span class="text-gradient">Shifokorlari</span></h2>
          <p class="section-desc">Sizning salomatligingiz uchun professional va tajribali mutaxassislarimiz xizmat ko'rsatadi</p>
        </div>

        <div class="team-grid">
          <div class="team-card" v-for="doc in doctors" :key="doc.id">
            <div class="team-img-wrap">
              <img :src="doc.imageUrl || '/rasmlar/default-doctor.jpg'" :alt="doc.fullName" @error="handleImageError" />
              <div class="team-badge">{{ doc.specialty }}</div>
            </div>
            <div class="team-info">
              <h3>{{ doc.fullName }}</h3>
              <p class="team-bio" v-if="doc.bio">{{ doc.bio }}</p>
              <div class="team-schedule">
                <div class="sched-item" v-if="doc.workDays">
                  <span class="sched-icon">📅</span>
                  <span>{{ doc.workDays }}</span>
                </div>
                <div class="sched-item" v-if="doc.workHours">
                  <span class="sched-icon">🕒</span>
                  <span>{{ doc.workHours }}</span>
                </div>
              </div>
              <div class="team-footer" v-if="doc.phone">
                <a :href="'tel:' + doc.phone" class="btn-call-doc">
                  <span class="call-icon">📞</span> {{ doc.phone }}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useReveal } from '../composables/useReveal'
import { doctorApi } from '../services/api.js'

useReveal()

const specialties = [
  { icon:'❤️', title:'Kardiologiya va Terapiya', desc:'Yurak kasalliklarini tajribali kardiolog-terapevt Oʻktamov Rustam Shuhratovich nazorati ostida davolash (yurak xurujlari, gipertoniya, qon bosimi va stress ta\'sirlari).' },
  { icon:'🧠', title:'Nevrologiya', desc:'Insultdan keyingi reabilitatsiya, radikulit, osteoxondroz, surunkali bosh og\'riqlar, asab siqilishi, uyqusizlik va nevroz holatlarini bartaraf etish.' },
  { icon:'🔵', title:'Urologiya', desc:'Buyrak va siydik yo\'llari kasalliklari, prostatit, buyrakdagi tosh muammolari hamda erkaklar jinsiy tizimi salomatligini tiklash.' },
  { icon:'🌸', title:'Ginekologiya', desc:'Ayollar jinsiy a\'zolari kasalliklari, gormonal buzilishlar, bepushtlik muammolari va homiladorlik davrini professional tibbiy nazorat qilish.' },
  { icon:'👃', title:'LOR (Otolaringologiya)', desc:'Gaymorit, surunkali tonzillit, otit, burun bitishi va nafas yo\'llari muammolarini zamonaviy apparatlar yordamida davolash.' },
  { icon:'👶', title:'Pediatriya', desc:'Yosh go\'daklar va bolalarning o\'sish, rivojlanishini nazorat qilish, bolalar yuqumli va mavsumiy kasalliklarini davolash.' },
  { icon:'✋', title:'Manual Terapiya va Massaj', desc:'Umurtqa pog\'onasi churrasi, bel, bo\'yin va bo\'g\'im og\'riqlarini malakali terapevtlar tomonidan dorisiz davolash.' },
]

const doctors = ref([])

onMounted(async () => {
  try {
    const response = await doctorApi.getAll()
    doctors.value = response.data
  } catch (error) {
    console.error('Shifokorlarni yuklashda xatolik:', error)
  }
})

function handleImageError(e) {
  e.target.src = 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=300&auto=format&fit=crop'
}
</script>
