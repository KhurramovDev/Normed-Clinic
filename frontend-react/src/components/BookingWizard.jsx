import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { User, Phone, Stethoscope, MessageSquare, Calendar, ChevronRight, ChevronLeft, CheckCircle2 } from 'lucide-react'
import axios from 'axios'
import confetti from 'canvas-confetti'

const SPECIALTIES = [
  { value: 'Kardiologiya va Terapiya', label: 'Kardiologiya va Terapiya' },
  { value: 'Kardiologiya', label: 'Kardiologiya' },
  { value: 'Nevrologiya', label: 'Nevrologiya' },
  { value: 'Urologiya', label: 'Urologiya' },
  { value: 'Ginekologiya', label: 'Ginekologiya' },
  { value: 'LOR', label: 'LOR (Otolaringologiya)' },
  { value: 'LOR 24/7', label: 'LOR — 24/7 (Kechki navbat)' },
  { value: 'Manual Terapiya', label: 'Manual Terapiya va Fizioterapiya' },
  { value: 'Travmatologiya', label: 'Travmatologiya va Ortopediya' },
  { value: 'UTT (UZI)', label: 'UTT / UZI Tekshiruvi' },
  { value: 'Hijoma va Zuluk', label: 'Hijoma va Zuluk Muolajasi' }
]

export default function BookingWizard() {
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({
    fullName: '',
    phone: '+998',
    specialty: '',
    doctorId: '',
    message: ''
  })
  const [errors, setErrors] = useState({})
  const [doctors, setDoctors] = useState([])
  const [loadingDocs, setLoadingDocs] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  // Fetch active doctors from backend
  useEffect(() => {
    const fetchDoctors = async () => {
      setLoadingDocs(true)
      try {
        const response = await axios.get('http://localhost:8080/api/doctors')
        setDoctors(response.data)
      } catch (err) {
        console.error('Shifokorlarni yuklashda xatolik:', err)
        // Fallback real doctors if API not available
        setDoctors([
          { id: 1, fullName: "O'ktamov Rustam Shuhratovich",         specialty: "Kardiologiya va Terapiya", workDays: "Dushanba - Shanba",      workHours: "08:00 - 17:00" },
          { id: 2, fullName: "Ismoilov Rasul Erkinovich",             specialty: "Nevrologiya",             workDays: "Dushanba - Shanba",      workHours: "08:00 - 17:00" },
          { id: 3, fullName: "Yodgorov Qiyomiddin Shahobiddinovich",  specialty: "LOR",                    workDays: "Dushanba - Shanba",      workHours: "08:00 - 15:00" },
          { id: 4, fullName: "To'ychiyev Shohruh Hoshimjon o'g'li",   specialty: "LOR 24/7",               workDays: "Har kuni (kechki)",     workHours: "16:00 - 08:00" },
          { id: 5, fullName: "Qayumov Jamol Ashuraliyevich",          specialty: "Urologiya",              workDays: "Dushanba - Shanba",      workHours: "08:00 - 17:00" },
          { id: 6, fullName: "Ikromova Sitora Baxtiyarovna",          specialty: "Kardiologiya",           workDays: "Dushanba - Shanba",      workHours: "08:00 - 17:00" },
          { id: 7, fullName: "Xujayeva Feruza Turdiyevna",            specialty: "Ginekologiya",           workDays: "Dushanba - Shanba",      workHours: "08:00 - 17:00" },
          { id: 8, fullName: "Tursunov Odil Ravshanovich",            specialty: "UTT (UZI)",             workDays: "Dushanba - Shanba",      workHours: "08:00 - 17:00" },
          { id: 9, fullName: "Ochildiyev Timur",                      specialty: "Manual Terapiya",        workDays: "Dushanba - Shanba",      workHours: "08:00 - 17:00" },
          { id: 10, fullName: "Rashidov Sohib Ruzievich",             specialty: "Travmatologiya",         workDays: "Dushanba - Shanba",      workHours: "08:00 - 17:00" },
          { id: 11, fullName: "Xudoyberdiyeva Oygul",                 specialty: "Hijoma va Zuluk",        workDays: "Dushanba - Shanba",      workHours: "08:00 - 17:00" }
        ])
      } finally {
        setLoadingDocs(false)
      }
    }
    fetchDoctors()
  }, [])

  // Handle phone format
  const handlePhoneChange = (e) => {
    let val = e.target.value
    if (!val.startsWith('+998')) {
      val = '+998' + val.replace(/\+998/g, '').replace(/\D/g, '')
    } else {
      val = '+998' + val.slice(4).replace(/\D/g, '')
    }
    setForm({ ...form, phone: val.substring(0, 13) })
    if (errors.phone) setErrors({ ...errors, phone: '' })
  }

  const validateStep = () => {
    const newErrors = {}
    if (step === 1) {
      if (!form.fullName || form.fullName.trim().length < 3) {
        newErrors.fullName = "Ism va Familiyangizni to'liq kiriting (kamida 3 ta harf)"
      }
      if (!form.phone || form.phone.length < 13) {
        newErrors.phone = "Telefon raqamingizni to'liq kiriting"
      }
    }
    if (step === 2) {
      if (!form.specialty) {
        newErrors.specialty = "Iltimos, mutaxassislikni tanlang"
      }
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleNext = () => {
    if (validateStep()) {
      setStep(step + 1)
    }
  }

  const handleBack = () => {
    setStep(step - 1)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validateStep()) return

    setSubmitting(true)
    try {
      // Find selected doctor's name to append to the message for Java backend
      const selectedDoctor = doctors.find(d => d.id === parseInt(form.doctorId))
      const doctorText = selectedDoctor ? `Shifokor: ${selectedDoctor.fullName}` : ''
      const payload = {
        fullName: form.fullName,
        phone: form.phone,
        specialty: form.specialty,
        message: [form.message, doctorText].filter(Boolean).join('\n')
      }

      await axios.post('http://localhost:8080/api/appointments', payload)
      
      // Success Confetti explosion!
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 }
      })

      setShowSuccess(true)
      setForm({ fullName: '', phone: '+998', specialty: '', doctorId: '', message: '' })
      setStep(1)
    } catch (err) {
      console.error('Yozilishda xatolik:', err)
      alert("Aloqa xatosi! Arizangiz saqlanmadi, iltimos keyinroq qayta urinib ko'ring.")
    } finally {
      setSubmitting(false)
    }
  }

  // Filter doctors based on selected specialty
  const filteredDoctors = doctors.filter(doc => 
    !form.specialty || doc.specialty.toLowerCase().includes(form.specialty.split(' ')[0].toLowerCase())
  )

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (direction) => ({
      x: direction < 0 ? 300 : -300,
      opacity: 0
    })
  }

  return (
    <div className="glass-panel booking-wizard-container">
      <div className="wizard-header">
        <h3 className="text-gradient">Qabulga Yozilish</h3>
        <div className="progress-bar-container">
          <div className="progress-fill" style={{ width: `${(step / 3) * 100}%` }}></div>
          <div className="steps-indicator">
            <span className={step >= 1 ? 'active' : ''}>1</span>
            <span className={step >= 2 ? 'active' : ''}>2</span>
            <span className={step >= 3 ? 'active' : ''}>3</span>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="wizard-body">
        <AnimatePresence mode="wait" custom={step}>
          {step === 1 && (
            <motion.div
              key="step1"
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="step-content"
            >
              <div className="form-group">
                <label><User size={16} /> Ism va Familiya *</label>
                <input
                  type="text"
                  placeholder="Masalan: Abdulla Qodiriy"
                  value={form.fullName}
                  onChange={(e) => {
                    setForm({ ...form, fullName: e.target.value })
                    if (errors.fullName) setErrors({ ...errors, fullName: '' })
                  }}
                  className={errors.fullName ? 'input-error' : ''}
                />
                {errors.fullName && <span className="error-message">{errors.fullName}</span>}
              </div>

              <div className="form-group">
                <label><Phone size={16} /> Telefon Raqami *</label>
                <input
                  type="text"
                  value={form.phone}
                  onChange={handlePhoneChange}
                  className={errors.phone ? 'input-error' : ''}
                  placeholder="+998901234567"
                />
                {errors.phone && <span className="error-message">{errors.phone}</span>}
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="step-content"
            >
              <div className="form-group">
                <label><Stethoscope size={16} /> Mutaxassislik *</label>
                <select
                  value={form.specialty}
                  onChange={(e) => {
                    setForm({ ...form, specialty: e.target.value, doctorId: '' })
                    if (errors.specialty) setErrors({ ...errors, specialty: '' })
                  }}
                  className={errors.specialty ? 'input-error' : ''}
                >
                  <option value="">— Yo'nalishni tanlang —</option>
                  {SPECIALTIES.map((spec) => (
                    <option key={spec.value} value={spec.value}>{spec.label}</option>
                  ))}
                </select>
                {errors.specialty && <span className="error-message">{errors.specialty}</span>}
              </div>

              <div className="form-group">
                <label><User size={16} /> Shifokor (Ixtiyoriy)</label>
                <select
                  value={form.doctorId}
                  onChange={(e) => setForm({ ...form, doctorId: e.target.value })}
                  disabled={loadingDocs}
                >
                  <option value="">— Shifokor tanlash —</option>
                  {filteredDoctors.map((doc) => (
                    <option key={doc.id} value={doc.id}>
                      {doc.fullName} ({doc.specialty})
                    </option>
                  ))}
                </select>
                {loadingDocs && <span className="loading-indicator">Yuklanmoqda...</span>}
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="step-content"
            >
              <div className="form-group">
                <label><MessageSquare size={16} /> Qo'shimcha izoh / shikoyatlar</label>
                <textarea
                  placeholder="Sizni bezovta qilayotgan muammolarni qisqacha yozib qoldirishingiz mumkin..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  rows={4}
                />
              </div>

              {/* Review Summary */}
              <div className="review-summary glass-card">
                <h4>Ariza Tafsilotlari</h4>
                <p><strong>Bemor:</strong> {form.fullName}</p>
                <p><strong>Telefon:</strong> {form.phone}</p>
                <p><strong>Mutaxassislik:</strong> {form.specialty}</p>
                {form.doctorId && (
                  <p>
                    <strong>Shifokor:</strong> {
                      doctors.find(d => d.id === parseInt(form.doctorId))?.fullName
                    }
                  </p>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Wizard Controls */}
        <div className="wizard-controls">
          {step > 1 && (
            <button type="button" onClick={handleBack} className="btn-secondary-glass btn-back">
              <ChevronLeft size={16} /> Ortga
            </button>
          )}
          {step < 3 ? (
            <button type="button" onClick={handleNext} className="btn-premium btn-next">
              Keyingi <ChevronRight size={16} />
            </button>
          ) : (
            <button type="submit" disabled={submitting} className="btn-premium btn-submit-wizard">
              {submitting ? '⏳ Yuborilmoqda...' : '📅 Yozilishni tasdiqlash'}
            </button>
          )}
        </div>
      </form>

      {/* Success Modal */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="success-modal-overlay"
            onClick={() => setShowSuccess(false)}
          >
            <motion.div 
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              className="success-modal-content glass-panel"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="success-icon-container">
                <CheckCircle2 size={64} color="#2BB3A3" />
              </div>
              <h3>Muvaffaqiyatli Ro'yxatdan O'tildi!</h3>
              <p>
                Arizangiz qabul qilindi. 15 daqiqa ichida administratorlarimiz siz bilan bog'lanishadi hamda qabul vaqtini kelishib olishadi.
              </p>
              <button onClick={() => setShowSuccess(false)} className="btn-premium">
                Yopish
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .booking-wizard-container {
          padding: 36px;
          max-width: 580px;
          margin: 0 auto;
          box-shadow: 0 10px 40px rgba(14, 124, 134, 0.08);
          border-radius: 24px;
        }
        .wizard-header {
          margin-bottom: 30px;
          text-align: center;
        }
        .wizard-header h3 {
          font-size: 1.6rem;
          font-weight: 800;
          margin-bottom: 18px;
        }
        .progress-bar-container {
          position: relative;
          height: 6px;
          background: rgba(14, 124, 134, 0.08);
          border-radius: 5px;
          margin-top: 10px;
        }
        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #0E7C86, #2BB3A3);
          border-radius: 5px;
          transition: width 0.3s ease;
        }
        .steps-indicator {
          position: absolute;
          top: -12px;
          left: 0;
          right: 0;
          display: flex;
          justify-content: space-between;
        }
        .steps-indicator span {
          width: 30px;
          height: 30px;
          border-radius: 50%;
          background: #FFFFFF;
          border: 2px solid rgba(14, 124, 134, 0.12);
          color: #8AA4A8;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.85rem;
          font-weight: 700;
          transition: all 0.3s ease;
        }
        .steps-indicator span.active {
          border-color: #0E7C86;
          background: #0E7C86;
          color: #FFFFFF;
          box-shadow: 0 4px 10px rgba(14, 124, 134, 0.25);
        }
        .wizard-body {
          margin-top: 30px;
          min-height: 250px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }
        .form-group {
          margin-bottom: 24px;
          display: flex;
          flex-direction: column;
        }
        .form-group label {
          font-size: 0.88rem;
          font-weight: 600;
          color: #0B1E21;
          margin-bottom: 8px;
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .form-group input,
        .form-group select,
        .form-group textarea {
          background: rgba(255, 255, 255, 0.55);
          border: 1px solid rgba(14, 124, 134, 0.15);
          border-radius: 12px;
          padding: 14px 18px;
          outline: none;
          font-family: inherit;
          font-size: 0.95rem;
          color: #0B1E21;
          transition: all 0.3s ease;
        }
        .form-group input:focus,
        .form-group select:focus,
        .form-group textarea:focus {
          border-color: #0E7C86;
          background: #FFFFFF;
          box-shadow: 0 0 0 4px rgba(14, 124, 134, 0.08);
        }
        .form-group .input-error {
          border-color: #FF5252;
          background: rgba(255, 82, 82, 0.02);
        }
        .error-message {
          font-size: 0.78rem;
          color: #FF5252;
          margin-top: 6px;
        }
        .loading-indicator {
          font-size: 0.78rem;
          color: #0E7C86;
          margin-top: 4px;
        }
        .review-summary {
          padding: 20px;
          border-radius: 14px;
          background: rgba(14, 124, 134, 0.03);
          border: 1px solid rgba(14, 124, 134, 0.08);
        }
        .review-summary h4 {
          font-size: 0.95rem;
          margin-bottom: 12px;
          color: #0E7C86;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        .review-summary p {
          font-size: 0.9rem;
          margin-bottom: 8px;
          color: #4A6064;
        }
        .review-summary p:last-child {
          margin-bottom: 0;
        }
        .wizard-controls {
          display: flex;
          justify-content: flex-end;
          gap: 12px;
          margin-top: 30px;
          border-top: 1px solid rgba(14, 124, 134, 0.08);
          padding-top: 24px;
        }
        .btn-back {
          padding: 10px 24px;
        }
        .btn-next, .btn-submit-wizard {
          padding: 12px 28px;
        }
        
        /* Success Modal Styles */
        .success-modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(14, 124, 134, 0.35);
          backdrop-filter: blur(8px);
          z-index: 10000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }
        .success-modal-content {
          max-width: 440px;
          width: 100%;
          padding: 40px;
          text-align: center;
          box-shadow: 0 20px 50px rgba(14, 124, 134, 0.15);
        }
        .success-icon-container {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 24px;
          animation: pulseGlow 2s infinite;
        }
        .success-modal-content h3 {
          font-size: 1.4rem;
          font-weight: 800;
          margin-bottom: 12px;
          color: #0B1E21;
        }
        .success-modal-content p {
          font-size: 0.95rem;
          color: #4A6064;
          line-height: 1.6;
          margin-bottom: 28px;
        }
        
        @keyframes pulseGlow {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.1);
          }
        }
      `}</style>
    </div>
  )
}
