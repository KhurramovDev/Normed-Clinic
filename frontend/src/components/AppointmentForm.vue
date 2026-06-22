<template>
  <section class="appointment reveal" id="appointment">
    <div class="container">
      <div class="appt-wrapper">
        <div class="appt-info">
          <div class="section-tag light">Onlayn Yozilish</div>
          <h2 class="section-title light">Shifokor Qabuliga <span class="text-gradient-light">Yoziling</span></h2>
          <p>Ariza qoldiring — administratorimiz 15 daqiqa ichida siz bilan bog'lanadi.</p>
          <div class="appt-hours">
            <div class="hour-item">
              <span class="hour-icon">🕒</span>
              <div><strong>Shifokorlar ko'rigi</strong><span>Du – Sha: 08:00 – 17:00</span></div>
            </div>
            <div class="hour-item">
              <span class="hour-icon">🏥</span>
              <div><strong>Muolaja & Statsionar</strong><span>Haftada 7 kun: 08:00 – 22:00</span></div>
            </div>
          </div>
        </div>

        <form class="appt-form" @submit.prevent="submitForm">
          <div class="form-group">
            <label for="appt-name">Ism va Familiya *</label>
            <input
              id="appt-name"
              v-model="form.fullName"
              type="text"
              placeholder="Masalan: Alisher Karimov"
              :class="{ error: errors.fullName }"
              @blur="validateName"
              @input="validateName"
              required
            />
            <span v-if="errors.fullName" class="field-error">{{ errors.fullName }}</span>
          </div>
          <div class="form-group">
            <label for="appt-phone">Telefon Raqami *</label>
            <input
              id="appt-phone"
              v-model="form.phone"
              type="tel"
              placeholder="Masalan: +998901234567"
              :class="{ error: errors.phone }"
              @blur="validatePhone"
              @input="handlePhoneInput"
              required
            />
            <span v-if="errors.phone" class="field-error">{{ errors.phone }}</span>
          </div>
          <div class="form-group">
            <label for="appt-spec">Mutaxassislik</label>
            <select id="appt-spec" v-model="form.specialty">
              <option value="">— Tanlang —</option>
              <option value="Kardiologiya">Kardiologiya va Terapiya</option>
              <option value="Nevrologiya">Nevrologiya</option>
              <option value="Urologiya">Urologiya</option>
              <option value="Ginekologiya">Ginekologiya</option>
              <option value="LOR">LOR</option>
              <option value="Pediatriya">Pediatriya</option>
              <option value="Manual Terapiya">Manual Terapiya</option>
              <option value="Boshqa">Boshqa</option>
            </select>
          </div>
          <div class="form-group">
            <label for="appt-msg">Qo'shimcha Izoh</label>
            <textarea id="appt-msg" v-model="form.message" rows="3" placeholder="Muammo yoki savol haqida qisqacha yozing..."></textarea>
          </div>

          <button type="submit" class="btn-submit" :disabled="loading">
            {{ loading ? '⏳ Yuborilmoqda...' : '📅 Yozilish' }}
          </button>

          <div v-if="error" class="form-error">
            ❌ Xatolik yuz berdi. Iltimos qaytadan urinib ko'ring.
          </div>
        </form>
      </div>
    </div>

    <!-- Success Modal -->
    <div v-if="showSuccessModal" class="modal-overlay" @click="closeSuccessModal">
      <div class="modal-content" @click.stopPropagation>
        <span class="modal-close" @click="closeSuccessModal">&times;</span>
        <div class="modal-icon">✅</div>
        <h3>Muvaffaqiyatli!</h3>
        <p>Arizangiz qabul qilindi. Tez orada administratorimiz siz bilan bog'lanadi.</p>
        <button class="btn-close" @click="closeSuccessModal">Yopish</button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { appointmentApi } from '../services/api.js'
import { useReveal } from '../composables/useReveal'

useReveal()

const form = reactive({ fullName: '', phone: '+998', specialty: '', message: '' })
const errors = reactive({ fullName: '', phone: '' })
const loading = ref(false)
const error = ref(false)
const showSuccessModal = ref(false)

function validateName() {
  if (!form.fullName || form.fullName.trim().length < 3) {
    errors.fullName = "Ism va Familiya kamida 3 ta harfdan iborat bo'lishi kerak"
  } else {
    errors.fullName = ''
  }
}

function handlePhoneInput() {
  let val = form.phone
  if (!val.startsWith('+998')) {
    val = '+998' + val.replace(/\+998/g, '').replace(/\D/g, '')
  } else {
    const prefix = '+998'
    const body = val.slice(4).replace(/\D/g, '')
    val = prefix + body
  }
  form.phone = val.substring(0, 13)
  validatePhone()
}

function validatePhone() {
  if (!form.phone || form.phone.length < 13) {
    errors.phone = "Telefon raqami to'liq kiritilmagan (Masalan: +998901234567)"
  } else {
    errors.phone = ''
  }
}

async function submitForm() {
  validateName()
  validatePhone()
  
  if (errors.fullName || errors.phone) {
    return
  }

  loading.value = true
  error.value = false
  try {
    await appointmentApi.create({ ...form })
    showSuccessModal.value = true
    Object.assign(form, { fullName: '', phone: '+998', specialty: '', message: '' })
  } catch (e) {
    error.value = true
    setTimeout(() => { error.value = false }, 5000)
  } finally {
    loading.value = false
  }
}

function closeSuccessModal() {
  showSuccessModal.value = false
}
</script>
