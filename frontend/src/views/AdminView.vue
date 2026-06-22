<template>
  <div class="admin-page">
    <!-- Header -->
    <div class="admin-header">
      <div class="admin-brand">
        <span class="logo-text">normed<span class="logo-plus">+</span></span>
        <span class="admin-tag">Admin Panel</span>
      </div>
      <div class="admin-header-right">
        <span class="admin-user-info">👤 {{ currentUser.fullName }}</span>
        <RouterLink to="/" class="btn-back">← Sayt</RouterLink>
        <button class="btn-logout" @click="logout">🚪 Chiqish</button>
      </div>
    </div>

    <!-- Tabs -->
    <div class="admin-tabs">
      <button :class="['admin-tab', { active: activeTab === 'appointments' }]" @click="activeTab = 'appointments'">
        📋 Arizalar
        <span class="tab-badge" v-if="newCount > 0">{{ newCount }}</span>
      </button>
      <button :class="['admin-tab', { active: activeTab === 'doctors' }]" @click="activeTab = 'doctors'; loadDoctors()">
        👨‍⚕️ Shifokorlar
      </button>
    </div>

    <div class="admin-container">

      <!-- ════ ARIZALAR TAB ════ -->
      <div v-if="activeTab === 'appointments'">
        <div class="admin-stats-row">
          <div class="a-stat" v-for="s in summary" :key="s.label">
            <span class="a-stat-num">{{ s.count }}</span>
            <span class="a-stat-label">{{ s.label }}</span>
          </div>
        </div>

        <div class="admin-filters">
          <button v-for="f in filters" :key="f.val"
            :class="['filter-btn', { active: activeFilter === f.val }]"
            @click="setFilter(f.val)">{{ f.label }}</button>
          <button class="filter-btn refresh-btn" @click="load">🔄 Yangilash</button>
        </div>

        <div v-if="loading" class="admin-loading">⏳ Yuklanmoqda...</div>
        <div v-else-if="appointments.length === 0" class="admin-empty">📭 Hozircha ariza yo'q</div>

        <div v-else class="admin-table-wrap">
          <table class="admin-table">
            <thead>
              <tr>
                <th>#</th><th>Ism Familiya</th><th>Telefon</th>
                <th>Mutaxassislik</th><th>Izoh</th><th>Vaqt</th>
                <th>Status</th><th>Amallar</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(a, i) in appointments" :key="a.id" :class="'row-'+a.status.toLowerCase()">
                <td>{{ i + 1 }}</td>
                <td><strong>{{ a.fullName }}</strong></td>
                <td><a :href="'tel:'+a.phone">{{ a.phone }}</a></td>
                <td>{{ a.specialty || '—' }}</td>
                <td class="msg-cell">{{ a.message || '—' }}</td>
                <td>{{ formatDate(a.createdAt) }}</td>
                <td><span :class="'badge badge-'+a.status.toLowerCase()">{{ statusLabel(a.status) }}</span></td>
                <td class="action-cell">
                  <button class="act-btn" title="Qo'ng'iroq qilindi"
                    @click="updateStatus(a.id, 'CALLED')" v-if="a.status !== 'CALLED'">📞</button>
                  <button class="act-btn" title="Bajarildi"
                    @click="updateStatus(a.id, 'DONE')" v-if="a.status !== 'DONE'">✅</button>
                  <button class="act-btn del" title="O'chirish"
                    @click="deleteAppt(a.id)">🗑️</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- ════ SHIFOKORLAR TAB ════ -->
      <div v-if="activeTab === 'doctors'">
        <div class="admin-section-header">
          <h3>👨‍⚕️ Shifokorlar Ro'yxati</h3>
          <button class="btn-add-doctor" @click="openDoctorModal()">+ Yangi shifokor</button>
        </div>

        <div v-if="doctorsLoading" class="admin-loading">⏳ Yuklanmoqda...</div>
        <div v-else-if="doctors.length === 0" class="admin-empty">📭 Shifokor qo'shilmagan</div>

        <div v-else class="admin-table-wrap">
          <table class="admin-table">
            <thead>
              <tr>
                <th>#</th><th>F.I.Sh.</th><th>Mutaxassislik</th>
                <th>Telefon</th><th>Ish Vaqti</th><th>Holat</th><th>Amallar</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(d, i) in doctors" :key="d.id">
                <td>{{ i + 1 }}</td>
                <td><strong>{{ d.fullName }}</strong></td>
                <td>{{ d.specialty }}</td>
                <td>{{ d.phone || '—' }}</td>
                <td>{{ d.workDays }}<br><small>{{ d.workHours }}</small></td>
                <td>
                  <span :class="d.active ? 'badge badge-done' : 'badge badge-called'">
                    {{ d.active ? '✅ Faol' : '⏸ Nofaol' }}
                  </span>
                </td>
                <td class="action-cell">
                  <button class="act-btn" title="Tahrirlash" @click="openDoctorModal(d)">✏️</button>
                  <button class="act-btn del" title="O'chirish" @click="deleteDoctor(d.id)">🗑️</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- ════ SHIFOKOR MODAL ════ -->
    <div v-if="showDoctorModal" class="modal-overlay" @click.self="showDoctorModal = false">
      <div class="modal-content doctor-modal">
        <span class="modal-close" @click="showDoctorModal = false">&times;</span>
        <h3 class="modal-title">{{ editDoctor ? '✏️ Shifokorni tahrirlash' : '➕ Yangi Shifokor' }}</h3>

        <form @submit.prevent="saveDoctor" class="doctor-form">
          <div class="df-row">
            <div class="form-group">
              <label>F.I.Sh. *</label>
              <input v-model="doctorForm.fullName" placeholder="Ism Familiya Sharifovich" required />
            </div>
            <div class="form-group">
              <label>Mutaxassislik *</label>
              <input v-model="doctorForm.specialty" placeholder="Kardiologiya" required />
            </div>
          </div>
          <div class="df-row">
            <div class="form-group">
              <label>Telefon</label>
              <input v-model="doctorForm.phone" placeholder="+998 90-000-00-00" />
            </div>
            <div class="form-group">
              <label>Rasm URL</label>
              <input v-model="doctorForm.imageUrl" placeholder="https://..." />
            </div>
          </div>
          <div class="df-row">
            <div class="form-group">
              <label>Ish kunlari</label>
              <input v-model="doctorForm.workDays" placeholder="Dushanba – Shanba" />
            </div>
            <div class="form-group">
              <label>Ish vaqti</label>
              <input v-model="doctorForm.workHours" placeholder="08:00 – 17:00" />
            </div>
          </div>
          <div class="form-group">
            <label>Qisqacha ma'lumot (Bio)</label>
            <textarea v-model="doctorForm.bio" rows="3" placeholder="Shifokor haqida qisqacha..."></textarea>
          </div>
          <div class="df-row">
            <div class="form-group">
              <label>Tartib raqami</label>
              <input v-model.number="doctorForm.sortOrder" type="number" min="0" placeholder="0" />
            </div>
            <div class="form-group" style="display:flex;align-items:center;gap:12px;padding-top:28px">
              <label class="switch-label">
                <input type="checkbox" v-model="doctorForm.active" />
                <span>Faol ko'rsatish</span>
              </label>
            </div>
          </div>

          <div v-if="doctorError" class="login-error">❌ {{ doctorError }}</div>

          <div class="df-actions">
            <button type="button" class="btn-cancel" @click="showDoctorModal = false">Bekor</button>
            <button type="submit" class="btn-submit" :disabled="doctorSaving">
              {{ doctorSaving ? '⏳ Saqlanmoqda...' : '💾 Saqlash' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, reactive } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { appointmentApi, doctorApi } from '../services/api.js'

const router = useRouter()

// ── Auth ──
const currentUser = ref(JSON.parse(localStorage.getItem('normed_user') || '{"fullName":"Admin"}'))

function logout() {
  localStorage.removeItem('normed_token')
  localStorage.removeItem('normed_user')
  router.push('/login')
}

// ── TABS ──
const activeTab = ref('appointments')

// ══════════════════════════════
// ARIZALAR
// ══════════════════════════════
const appointments = ref([])
const loading = ref(false)
const activeFilter = ref('')

const filters = [
  { val: '', label: '📋 Barchasi' },
  { val: 'NEW', label: '🆕 Yangi' },
  { val: 'CALLED', label: '📞 Qo\'ng\'iroq qilindi' },
  { val: 'DONE', label: '✅ Bajarildi' },
]

const summary = computed(() => [
  { label: 'Jami',              count: appointments.value.length },
  { label: 'Yangi',             count: appointments.value.filter(a => a.status === 'NEW').length },
  { label: "Qo'ng'iroq",        count: appointments.value.filter(a => a.status === 'CALLED').length },
  { label: 'Bajarildi',         count: appointments.value.filter(a => a.status === 'DONE').length },
])

const newCount = computed(() => appointments.value.filter(a => a.status === 'NEW').length)

async function load() {
  loading.value = true
  try {
    const res = await appointmentApi.getAll(activeFilter.value)
    appointments.value = res.data
  } catch (e) { console.error(e) }
  finally { loading.value = false }
}

async function updateStatus(id, status) {
  await appointmentApi.updateStatus(id, status)
  load()
}

async function deleteAppt(id) {
  if (!confirm('Bu arizani o\'chirishni tasdiqlaysizmi?')) return
  await appointmentApi.delete(id)
  load()
}

function setFilter(val) { activeFilter.value = val; load() }
function formatDate(dt) { return dt ? new Date(dt).toLocaleString('uz-UZ') : '—' }
function statusLabel(s)  { return { NEW:'🆕 Yangi', CALLED:'📞 Qo\'ng\'iroq', DONE:'✅ Bajarildi' }[s] || s }

// ══════════════════════════════
// SHIFOKORLAR
// ══════════════════════════════
const doctors = ref([])
const doctorsLoading = ref(false)
const showDoctorModal = ref(false)
const editDoctor = ref(null)
const doctorSaving = ref(false)
const doctorError = ref('')

const doctorForm = reactive({
  fullName: '', specialty: '', phone: '', bio: '',
  imageUrl: '', workDays: 'Dushanba – Shanba',
  workHours: '08:00 – 17:00', active: true, sortOrder: 0
})

async function loadDoctors() {
  doctorsLoading.value = true
  try {
    const res = await doctorApi.getAll(true) // all=true → nofaollarni ham
    doctors.value = res.data
  } catch (e) { console.error(e) }
  finally { doctorsLoading.value = false }
}

function openDoctorModal(doc = null) {
  editDoctor.value = doc
  doctorError.value = ''
  if (doc) {
    Object.assign(doctorForm, {
      fullName: doc.fullName, specialty: doc.specialty,
      phone: doc.phone || '', bio: doc.bio || '',
      imageUrl: doc.imageUrl || '',
      workDays: doc.workDays || 'Dushanba – Shanba',
      workHours: doc.workHours || '08:00 – 17:00',
      active: doc.active, sortOrder: doc.sortOrder || 0
    })
  } else {
    Object.assign(doctorForm, {
      fullName: '', specialty: '', phone: '', bio: '',
      imageUrl: '', workDays: 'Dushanba – Shanba',
      workHours: '08:00 – 17:00', active: true, sortOrder: 0
    })
  }
  showDoctorModal.value = true
}

async function saveDoctor() {
  doctorSaving.value = true
  doctorError.value = ''
  try {
    if (editDoctor.value) {
      await doctorApi.update(editDoctor.value.id, { ...doctorForm })
    } else {
      await doctorApi.create({ ...doctorForm })
    }
    showDoctorModal.value = false
    loadDoctors()
  } catch (e) {
    doctorError.value = e.response?.data?.message || 'Xatolik yuz berdi'
  } finally {
    doctorSaving.value = false
  }
}

async function deleteDoctor(id) {
  if (!confirm('Shifokorni o\'chirishni tasdiqlaysizmi?')) return
  await doctorApi.delete(id)
  loadDoctors()
}

onMounted(load)
</script>
