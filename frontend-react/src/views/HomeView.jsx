import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Activity, Calendar, ShieldCheck, HelpCircle } from 'lucide-react'
import Navbar from '../components/Navbar'
import DnaScene from '../components/3d/DnaScene'
import InteractiveTour from '../components/3d/InteractiveTour'
import BookingWizard from '../components/BookingWizard'

// Sub-components (written below)
import About from '../components/About'
import Services from '../components/Services'
import Doctors from '../components/Doctors'
import DiagnosticsSection from '../components/DiagnosticsSection'
import StationarySection from '../components/StationarySection'
import Infrastructure from '../components/Infrastructure'
import Gallery from '../components/Gallery'
import WhyUs from '../components/WhyUs'
import FAQ from '../components/FAQ'
import Contacts from '../components/Contacts'
import FooterComp from '../components/FooterComp'

// Count-up stats custom hook
function useCountUp(endValue, duration = 2000, trigger = true) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!trigger) return
    let start = 0
    const end = parseInt(endValue)
    if (start === end) return

    const totalMiliseconds = duration
    const incrementTime = Math.max(Math.floor(totalMiliseconds / end), 15)
    
    const timer = setInterval(() => {
      start += Math.ceil(end / (totalMiliseconds / incrementTime))
      if (start >= end) {
        clearInterval(timer)
        setCount(end)
      } else {
        setCount(start)
      }
    }, incrementTime)

    return () => clearInterval(timer)
  }, [endValue, duration, trigger])

  return count
}

export default function HomeView() {
  const [revealStats, setRevealStats] = useState(false)

  // Trigger stat count-up on load
  useEffect(() => {
    setRevealStats(true)
  }, [])

  const statItems = [
    { value: 54, suffix: '+', label: 'Malakali shifokorlar' },
    { value: 60, suffix: 'K+', label: 'Sog\'lomlashtirilgan bemorlar' },
    { value: 15, suffix: '+', label: 'Tibbiy mutaxassisliklar' },
    { value: 7, label: 'Statsionar faoliyati', suffix: '/24' }
  ]

  const revealVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  }

  return (
    <div className="home-view">
      <Navbar />

      {/* ── 1. HERO SECTION ── */}
      <section className="hero-section">
        <div className="container hero-container">
          <div className="hero-grid">
            {/* Left Content Column */}
            <motion.div 
              initial={{ opacity: 0, x: -60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
              className="hero-text-col"
            >
              <div className="hero-badge">
                <span className="badge-dot"></span>
                <span>ZAMONAVIY 3D TIBBIYOT PLATFORMASI</span>
              </div>
              <h1 className="hero-title">
                Sog'ligingizni <br />
                <span className="text-gradient">Kelajak Texnologiyalari</span> <br />
                bilan asrang.
              </h1>
              <p className="hero-desc">
                Normed+ klinikasida biz ilg'or 3D tibbiy diagnostika va davolash usullarini birlashtiramiz. 15 dan ortiq mutaxassisliklar bo'yicha shifokorlar xizmatida.
              </p>

              <div className="hero-action-buttons">
                <a href="#appointment" className="btn-premium">
                  📅 Qabulga Yozilish <ArrowRight size={16} />
                </a>
                <a href="#tour" className="btn-secondary-glass">
                  🏢 3D Tourni boshlash
                </a>
              </div>

              {/* Counter Statistics Row */}
              <div className="hero-stats-grid glass-panel">
                {statItems.map((stat, idx) => (
                  <div key={idx} className="stat-card-item">
                    <span className="stat-value">
                      {useCountUp(stat.value, 2000, revealStats)}
                      {stat.suffix}
                    </span>
                    <span className="stat-label">{stat.label}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right 3D Model Column */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="hero-3d-col"
            >
              <div className="dna-3d-wrapper glass-panel">
                <DnaScene />
                <div className="ambient-glow"></div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 2. ABOUT SECTION ── */}
      <About />

      {/* ── 3. SERVICES SECTION ── */}
      <Services />

      {/* ── 4. DIAGNOSTICS SECTION ── */}
      <DiagnosticsSection />

      {/* ── 5. STATIONARY SECTION ── */}
      <StationarySection />

      {/* ── 6. 3D TOUR SECTION ── */}
      <section className="tour-section" id="tour">
        <div className="container">
          <div className="section-header" style={{ textAlign: 'center' }}>
            <span className="section-tag">Raqamli Egizak</span>
            <h2 className="section-title">Klinikamizning <span className="text-gradient">3D Xaritasi</span></h2>
            <p className="section-desc" style={{ margin: '0 auto 48px' }}>
              Quyidagi interaktiv 3D maket yordamida klinikamiz bo'limlari joylashuvi, xizmat turlari va navbatlar bilan onlayn tanishishingiz mumkin.
            </p>
          </div>
          <InteractiveTour />
        </div>
      </section>

      {/* ── 7. INFRASTRUCTURE SECTION ── */}
      <Infrastructure />

      {/* ── 8. GALLERY SECTION ── */}
      <Gallery />

      {/* ── 9. WHY US SECTION ── */}
      <WhyUs />

      {/* ── 10. APPOINTMENT BOOKING WIZARD ── */}
      <section className="booking-section" id="appointment">
        <div className="container">
          <div className="section-header" style={{ textAlign: 'center' }}>
            <span className="section-tag">Yozilish</span>
            <h2 className="section-title">Onlayn <span className="text-gradient">Qabulga Yozilish</span></h2>
            <p className="section-desc" style={{ margin: '0 auto 48px' }}>
              Multi-step arizani to'ldiring. Ma'lumotlaringiz Telegram va shifokorlar paneliga real-time yuboriladi.
            </p>
          </div>
          <BookingWizard />
        </div>
      </section>

      {/* ── 11. FAQ SECTION ── */}
      <FAQ />

      {/* ── 12. DOCTORS SECTION ── */}
      <Doctors />

      {/* ── 13. CONTACTS SECTION ── */}
      <Contacts />

      {/* ── 14. FOOTER ── */}
      <FooterComp />

      <style>{`
        /* Hero Section styles */
        .hero-section {
          min-height: 100vh;
          display: flex;
          align-items: center;
          position: relative;
          padding-top: 100px;
          padding-bottom: 60px;
          overflow: hidden;
        }
        .hero-grid {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 60px;
          align-items: center;
        }
        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(14, 124, 134, 0.05);
          border: 1px solid rgba(14, 124, 134, 0.15);
          padding: 8px 18px;
          border-radius: 50px;
          font-size: 0.8rem;
          color: #0E7C86;
          font-weight: 700;
          margin-bottom: 24px;
          letter-spacing: 0.5px;
        }
        .badge-dot {
          width: 8px;
          height: 8px;
          background: #2BB3A3;
          border-radius: 50%;
          animation: pulseStat 2.0s infinite;
        }
        .hero-title {
          font-size: clamp(2.4rem, 5.5vw, 4.0rem);
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: 20px;
        }
        .hero-desc {
          font-size: 1.1rem;
          color: #4A6064;
          line-height: 1.65;
          margin-bottom: 32px;
          max-width: 600px;
        }
        .hero-action-buttons {
          display: flex;
          gap: 16px;
          margin-bottom: 48px;
          flex-wrap: wrap;
        }
        .hero-stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          padding: 24px;
          border-radius: 20px;
          gap: 12px;
          text-align: center;
        }
        .stat-card-item {
          display: flex;
          flex-direction: column;
        }
        .stat-value {
          font-size: 2.0rem;
          font-weight: 800;
          color: #0E7C86;
          font-family: 'Plus Jakarta Sans', sans-serif;
          line-height: 1.2;
        }
        .stat-label {
          font-size: 0.72rem;
          color: #4A6064;
          font-weight: 500;
          margin-top: 4px;
          line-height: 1.4;
        }
        .hero-3d-col {
          position: relative;
          display: flex;
          justify-content: center;
        }
        .dna-3d-wrapper {
          width: 100%;
          height: 520px;
          border-radius: 32px;
          position: relative;
          overflow: hidden;
          background: radial-gradient(circle at center, rgba(255, 255, 255, 0.75) 0%, rgba(14, 124, 134, 0.05) 100%);
          border-color: rgba(14, 124, 134, 0.12);
        }
        .ambient-glow {
          position: absolute;
          width: 250px;
          height: 250px;
          background: radial-gradient(circle, rgba(0, 229, 255, 0.1) 0%, transparent 70%);
          bottom: -50px;
          right: -50px;
          border-radius: 50%;
          pointer-events: none;
        }

        .tour-section, .booking-section {
          padding: 90px 0;
        }

        @keyframes pulseStat {
          0%, 100% {
            transform: scale(1);
            opacity: 1;
          }
          50% {
            transform: scale(1.35);
            opacity: 0.6;
          }
        }

        @media (max-width: 1024px) {
          .hero-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }
          .hero-3d-col {
            order: -1;
          }
          .dna-3d-wrapper {
            height: 400px;
          }
          .hero-action-buttons {
            justify-content: center;
          }
          .hero-text-col {
            text-align: center;
          }
          .hero-desc {
            margin-left: auto;
            margin-right: auto;
          }
        }

        @media (max-width: 768px) {
          .hero-stats-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
          }
        }
      `}</style>
    </div>
  )
}
