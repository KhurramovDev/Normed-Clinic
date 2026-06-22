import React, { useState, useEffect, useRef } from 'react'
import axios from 'axios'
import { Calendar, Phone, Clock, Award } from 'lucide-react'

// Custom Tilt component for 3D card tilt effect
function TiltCard({ children, className }) {
  const cardRef = useRef(null)
  const [coords, setCoords] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)

  const handleMouseMove = (e) => {
    if (!cardRef.current) return
    const card = cardRef.current
    const rect = card.getBoundingClientRect()
    
    // Mouse position relative to card center
    const width = rect.width
    const height = rect.height
    const mouseX = e.clientX - rect.left - width / 2
    const mouseY = e.clientY - rect.top - height / 2

    // Map offset to rotation degrees (max 10 degrees)
    const rotateX = -(mouseY / (height / 2)) * 10
    const rotateY = (mouseX / (width / 2)) * 10

    setCoords({ x: rotateX, y: rotateY })
  }

  const handleMouseLeave = () => {
    setIsHovered(false)
    setCoords({ x: 0, y: 0 })
  }

  return (
    <div
      ref={cardRef}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${coords.x}deg) rotateY(${coords.y}deg) scale(${isHovered ? 1.02 : 1})`,
        transition: isHovered ? 'none' : 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
        transformStyle: 'preserve-3d'
      }}
    >
      <div style={{ transform: 'translateZ(20px)' }}>{children}</div>
    </div>
  )
}

export default function Doctors() {
  const [doctors, setDoctors] = useState([])
  const [loading, setLoading] = useState(true)

  const FALLBACK_DOCTORS = [
    {
      id: 1,
      fullName: "O'ktamov Rustam Shuhratovich",
      specialty: "Kardiolog-Terapevt (Bosh shifokor)",
      phone: "+998 90-008-20-28",
      bio: "Yurak-qon tomir kasalliklari, gipertoniya, surunkali stress ta'sirlari va jigar yog' bosishi (yog'li gepatoz) kasalliklarini davolash bo'yicha bosh mutaxassis.",
      workDays: "Dushanba - Shanba",
      workHours: "08:00 - 17:00",
      imageUrl: "/rustam oktamov.jpg"
    },
    {
      id: 2,
      fullName: "Ismoilov Rasul Erkinovich",
      specialty: "Nevropatolog",
      phone: "+998 90-008-20-28",
      bio: "Migren, bosh og'riqlari, bel va bo'yin og'riqlari, umurtqa churrasi, epilepsiya, insult reabilitatsiyasi va uyqu buzilishlarini davolash mutaxassisi.",
      workDays: "Dushanba - Shanba",
      workHours: "08:00 - 17:00",
      imageUrl: "/ismoilov rasul.jpg"
    },
    {
      id: 3,
      fullName: "Yodgorov Qiyomiddin Shahobiddinovich",
      specialty: "Otolaringolog (LOR)",
      phone: "+998 90-008-20-28",
      bio: "Burun bitishi, shamollash, allergik rinit, tomoq og'rishi, angina, quloq og'rishi, eshitish pasayishi, sinusit va gaymorit kasalliklarini davolash bo'yicha mutaxassis.",
      workDays: "Dushanba - Shanba",
      workHours: "08:00 - 15:00",
      imageUrl: "/yodgorov qiyomiddin.jpg"
    },
    {
      id: 4,
      fullName: "To'ychiyev Shohruh Hoshimjon o'g'li",
      specialty: "Otorinolaringolog (LOR 24/7)",
      phone: "+998 90-008-20-28",
      bio: "Kechki soatlarda (16:00–08:00) LOR xizmati. Quloq, burun va tomoq kasalliklari, allergik va surunkali LOR kasalliklari, bolalar va kattalar uchun qabul.",
      workDays: "Har kuni (kechki navbat)",
      workHours: "16:00 - 08:00",
      imageUrl: "/toychiyev shohruh.jpg"
    },
    {
      id: 5,
      fullName: "Qayumov Jamol Ashuraliyevich",
      specialty: "Urolog",
      phone: "+998 90-008-20-28",
      bio: "Varikosele, erkaklar bepushtligi, zamonaviy operatsiya usullari va bolalar uchun xavfsiz sunnat bo'yicha mutaxassis urolog shifokor.",
      workDays: "Dushanba - Shanba",
      workHours: "08:00 - 17:00",
      imageUrl: "/qayumov jamol.jpg"
    },
    {
      id: 6,
      fullName: "Ikromova Sitora Baxtiyarovna",
      specialty: "Kardiolog",
      phone: "+998 90-008-20-28",
      bio: "Yurak qon tomir kasalliklari diagnostikasi, profilaktikasi va davolash bo'yicha mutaxassis kardiolog shifokor.",
      workDays: "Dushanba - Shanba",
      workHours: "08:00 - 17:00",
      imageUrl: "/ikromova sitora.jpg"
    },
    {
      id: 7,
      fullName: "Xujayeva Feruza Turdiyevna",
      specialty: "Ginekolog",
      phone: "+998 90-008-20-28",
      bio: "Ayollar salomatligi, ginekologik kasalliklar diagnostikasi va davolash, homiladorlik nazorati bo'yicha tajribali ginekolog shifokor.",
      workDays: "Dushanba - Shanba",
      workHours: "08:00 - 17:00",
      imageUrl: "/xojayeva feruza.jpg"
    },
    {
      id: 8,
      fullName: "Tursunov Odil Ravshanovich",
      specialty: "UTT (UZI) Shifokori",
      phone: "+998 90-008-20-28",
      bio: "Ultratovush tekshiruvi (UZI) bo'yicha mutaxassis. Ichki organlar, qon tomirlari va ayollarda kista kasalliklarini aniqlash va diagnostika qilish.",
      workDays: "Dushanba - Shanba",
      workHours: "08:00 - 17:00",
      imageUrl: "/tursunov odil.jpg"
    },
    {
      id: 9,
      fullName: "Ochildiyev Timur",
      specialty: "Manual Terapiya, Fizioterapevt",
      phone: "+998 90-008-20-28",
      bio: "Bel grijasi, umurtqa kasalliklari va mushak-skelet tizimi muammolarini operatsiyasiz, maxsus mashqlar va zamonaviy muolajalar yordamida davolash mutaxassisi.",
      workDays: "Dushanba - Shanba",
      workHours: "08:00 - 17:00",
      imageUrl: ""
    },
    {
      id: 10,
      fullName: "Rashidov Sohib Ruzievich",
      specialty: "Travmatolog-Ortoped",
      phone: "+998 90-008-20-28",
      bio: "Tug'ma son chiqishi, tug'ma maymoqlik, yassi oyoqlilik, oyoqlardagi deformatsiya, koksoartroz va gonartroz kasalliklarini davolash mutaxassisi.",
      workDays: "Dushanba - Shanba",
      workHours: "08:00 - 17:00",
      imageUrl: ""
    },
    {
      id: 11,
      fullName: "Xudoyberdiyeva Oygul",
      specialty: "Hijoma va Zuluk Mutaxassisi",
      phone: "+998 90-008-20-28",
      bio: "Zuluk qo'yish va hijoma usullarida tabiiy davolash mutaxassisi. Qon aylanishini yaxshilash va tabiiy usullar bilan davolash.",
      workDays: "Dushanba - Shanba",
      workHours: "08:00 - 17:00",
      imageUrl: ""
    }
  ]

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const response = await axios.get('http://localhost:8080/api/doctors')
        if (response.data && response.data.length > 0) {
          setDoctors(response.data)
        } else {
          setDoctors(FALLBACK_DOCTORS)
        }
      } catch (err) {
        console.error('Shifokorlarni yuklashda xatolik:', err)
        setDoctors(FALLBACK_DOCTORS)
      } finally {
        setLoading(false)
      }
    }
    fetchDoctors()
  }, [])

  const handleImageError = (e) => {
    // Premium doctor placeholder
    e.target.src = 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=300&auto=format&fit=crop'
  }

  return (
    <section className="doctors-section" id="doctors">
      <div className="container">
        <div className="section-header" style={{ textAlign: 'center' }}>
          <span className="section-tag">Jamoamiz</span>
          <h2 className="section-title">Bizning <span className="text-gradient">Professional Shifokorlarimiz</span></h2>
          <p className="section-desc" style={{ margin: '0 auto 60px' }}>
            Normed+ tibbiyot markazida xalqaro andozalarga mos keluvchi tajribali mutaxassislar xizmat ko'rsatishadi.
          </p>
        </div>

        {loading ? (
          <div className="doctors-loading">⏳ Shifokorlar ro'yxati yuklanmoqda...</div>
        ) : (
          <div className="doctors-grid-cards">
            {doctors.map((doc) => (
              <TiltCard key={doc.id} className="glass-panel doctor-tilt-card">
                <div className="doctor-image-wrap">
                  <img 
                    src={doc.imageUrl || 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=300&auto=format&fit=crop'} 
                    alt={doc.fullName} 
                    onError={handleImageError}
                  />
                  <div className="doctor-spec-tag">{doc.specialty}</div>
                </div>

                <div className="doctor-card-info">
                  <h3>{doc.fullName}</h3>
                  <p className="doctor-bio">{doc.bio || 'Normed+ markazi tajribali mutaxassisi'}</p>

                  <div className="doctor-schedule-box">
                    <div className="sched-row">
                      <Calendar size={14} className="sched-icon" />
                      <span>{doc.workDays || 'Dushanba - Shanba'}</span>
                    </div>
                    {doc.workHours && (
                      <div className="sched-row">
                        <Clock size={14} className="sched-icon" />
                        <span>{doc.workHours}</span>
                      </div>
                    )}
                  </div>

                  {doc.phone && (
                    <div className="doctor-action-row">
                      <a href={`tel:${doc.phone}`} className="btn-call-doctor">
                        <Phone size={14} /> {doc.phone}
                      </a>
                    </div>
                  )}
                </div>
              </TiltCard>
            ))}
          </div>
        )}
      </div>

      <style>{`
        .doctors-section {
          padding: 100px 0;
          background: rgba(245, 250, 250, 0.4);
        }
        .doctors-loading {
          text-align: center;
          font-size: 1.1rem;
          color: #4A6064;
          padding: 40px;
        }
        .doctors-grid-cards {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 30px;
        }
        .doctor-tilt-card {
          border-radius: 20px;
          overflow: hidden;
          background: rgba(255, 255, 255, 0.6);
          border: 1px solid rgba(14, 124, 134, 0.08);
          box-shadow: 0 4px 20px rgba(14, 124, 134, 0.03);
          transition: border-color 0.3s;
        }
        .doctor-tilt-card:hover {
          border-color: rgba(14, 124, 134, 0.25);
        }
        .doctor-image-wrap {
          height: 240px;
          position: relative;
          overflow: hidden;
          background: #E8F7F8;
        }
        .doctor-image-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .doctor-spec-tag {
          position: absolute;
          bottom: 12px;
          left: 12px;
          background: #0E7C86;
          color: #FFFFFF;
          font-size: 0.72rem;
          font-weight: 700;
          padding: 6px 14px;
          border-radius: 50px;
          box-shadow: 0 4px 10px rgba(14, 124, 134, 0.3);
        }
        .doctor-card-info {
          padding: 24px;
        }
        .doctor-card-info h3 {
          font-size: 1.15rem;
          font-weight: 800;
          color: #0B1E21;
          margin-bottom: 8px;
        }
        .doctor-bio {
          font-size: 0.82rem;
          color: #4A6064;
          line-height: 1.5;
          margin-bottom: 16px;
          min-height: 50px;
        }
        .doctor-schedule-box {
          border-top: 1px dashed rgba(14, 124, 134, 0.12);
          padding-top: 14px;
          margin-bottom: 20px;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .sched-row {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.8rem;
          color: #4A6064;
          font-weight: 500;
        }
        .sched-icon {
          color: #0E7C86;
        }
        .btn-call-doctor {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          background: rgba(14, 124, 134, 0.04);
          border: 1px solid rgba(14, 124, 134, 0.15);
          color: #0E7C86;
          text-decoration: none;
          font-weight: 700;
          font-size: 0.85rem;
          padding: 10px 16px;
          border-radius: 8px;
          transition: all 0.3s ease;
        }
        .btn-call-doctor:hover {
          background: #0E7C86;
          color: #FFFFFF;
          border-color: #0E7C86;
          box-shadow: 0 4px 12px rgba(14, 124, 134, 0.25);
        }
      `}</style>
    </section>
  )
}
