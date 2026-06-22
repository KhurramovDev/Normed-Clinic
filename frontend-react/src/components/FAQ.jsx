import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, HelpCircle } from 'lucide-react'

const FAQ_DATA = [
  {
    question: "Klinikaga shifokor ko'rigi uchun oldindan yozilish shartmi?",
    answer: "Shart emas, lekin oldindan ro'yxatdan o'tish tavsiya etiladi. Onlayn ariza qoldirsangiz, sizga aniq qabul vaqti ajratiladi va navbat kutmasdan to'g'ridan-to'g'ri shifokor qabuliga kirishingiz mumkin."
  },
  {
    question: "Qabul va ish vaqtlari qanday?",
    answer: "Shifokorlarimiz qabul vaqti Dushanbadan Shanbagacha soat 08:00 dan 17:00 gacha. Muolaja xonasi va statsionar yotoqlar esa haftaning barcha kunlarida 24 soat davomida (08:00 - 22:00 faol muolaja vaqtida) ishlaydi. Yakshanba - dam olish kuni."
  },
  {
    question: "Tahlil va laboratoriya natijalari qancha vaqtda tayyor bo'ladi?",
    answer: "Ko'pgina umumiy qon tahlillari va UTT (UZI) diagnostika natijalari ko'rik o'tkazilgandan so'ng 10-15 daqiqa ichida tayyor bo'ladi hamda sizga qog'oz va elektron shaklda taqdim etiladi."
  }
]

function AccordionItem({ faq, isOpen, onClick }) {
  return (
    <div className={`faq-accordion-card glass-panel ${isOpen ? 'open' : ''}`}>
      <div className="faq-question-row" onClick={onClick}>
        <span className="faq-q-text">
          <HelpCircle size={16} color="#0E7C86" className="faq-q-icon" />
          {faq.question}
        </span>
        <motion.span 
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="faq-arrow-icon"
        >
          <ChevronDown size={18} />
        </motion.span>
      </div>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="faq-answer-container"
          >
            <p className="faq-answer-text">{faq.answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(0)

  return (
    <section className="faq-section" id="faq">
      <div className="container">
        <div className="section-header" style={{ textAlign: 'center' }}>
          <span className="section-tag">Ko'p So'raladigan Savollar</span>
          <h2 className="section-title">Savollaringiz bormi? <span className="text-gradient">Javob beramiz</span></h2>
          <p className="section-desc" style={{ margin: '0 auto 54px' }}>
            Normed+ klinikasiga kelishdan oldin bemorlarimizda tug'iladigan asosiy savollar va ularga batafsil javoblar.
          </p>
        </div>

        <div className="faq-accordion-list">
          {FAQ_DATA.map((faq, idx) => (
            <AccordionItem 
              key={idx}
              faq={faq}
              isOpen={openIdx === idx}
              onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
            />
          ))}
        </div>
      </div>

      <style>{`
        .faq-section {
          padding: 100px 0;
        }
        .faq-accordion-list {
          max-width: 760px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .faq-accordion-card {
          border-radius: 16px;
          overflow: hidden;
          background: rgba(255, 255, 255, 0.55);
          transition: all 0.3s ease;
        }
        .faq-accordion-card.open {
          border-color: rgba(14, 124, 134, 0.25);
          box-shadow: 0 10px 30px rgba(14, 124, 134, 0.05);
        }
        .faq-question-row {
          padding: 22px 28px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          cursor: pointer;
          user-select: none;
        }
        .faq-q-text {
          font-size: 1rem;
          font-weight: 700;
          color: #0B1E21;
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .faq-q-icon {
          flex-shrink: 0;
        }
        .faq-arrow-icon {
          color: #0E7C86;
          display: flex;
          align-items: center;
        }
        .faq-answer-container {
          overflow: hidden;
        }
        .faq-answer-text {
          padding: 0 28px 22px 54px;
          font-size: 0.92rem;
          color: #4A6064;
          line-height: 1.65;
        }
      `}</style>
    </section>
  )
}
