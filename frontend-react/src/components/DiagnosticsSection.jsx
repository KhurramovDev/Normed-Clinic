import React, { useState } from 'react'

const TECH_ITEMS = [
  {
    img: '/EKG (Elektrokardiogramma).png',
    title: 'EKG — Elektrokardiogramma',
    desc: 'Yurak faoliyatini aniq va tez tekshiradigan zamonaviy EKG apparati. Yurak ritmi buzilishlari va boshqa muammolar darhol aniqlanadi.',
    badge: 'Kardiologiya'
  },
  {
    img: "/Ko'p Tarmoqli Laboratoriya.jfif",
    title: "Ko'p Tarmoqli Laboratoriya",
    desc: "Qon, siydik, gormonlar va biokimyoviy tahlillar — natijalar 15-30 daqiqada tayyor. Xalqaro standartlarga mos zamonaviy laboratoriya.",
    badge: 'Laboratoriya'
  },
  {
    img: '/uzi.jfif',
    title: 'UTT / UZI Tekshiruvi',
    desc: "Qorin bo'shlig'i, yurak qon-tomirlari, ginekologik va urologik a'zolarni yuqori aniqlikda tekshirish. 4D rejimida ishlaydi.",
    badge: 'Diagnostika'
  },
  {
    img: '/Ozonoterapiya va Ignaterapiya.webp',
    title: 'Ozonoterapiya va Ignaterapiya',
    desc: "Immunitetni mustahkamlash, yallig'lanishga qarshi kurash va tabiiy tiklanish uchun zamonaviy ozonoterapiya va akupunktura muolajasi.",
    badge: 'Muolaja'
  },
  {
    img: '/Fizioterapiya va LFK.jfif',
    title: 'Fizioterapiya va LFK',
    desc: "Harakatlanish tizimi kasalliklarini davolash uchun zamonaviy fizioterapiya apparatlari va individual jismoniy tarbiya kompleksi.",
    badge: 'Reabilitatsiya'
  }
]

export default function DiagnosticsSection() {
  const [active, setActive] = useState(null)

  return (
    <section className="diagnostics-section" id="diagnostics">
      <div className="container">
        <div className="section-header" style={{ textAlign: 'center' }}>
          <span className="section-tag">Zamonaviy Texnologiyalar</span>
          <h2 className="section-title">Ilg'or Tibbiy <span className="text-gradient">Uskunalar va Muolajalar</span></h2>
          <p className="section-desc" style={{ margin: '0 auto 60px' }}>
            Normed+ klinikasida kasalliklarni dastlabki bosqichlarda aniqlash uchun eng zamonaviy apparatlar va davolash usullari qo'llaniladi.
          </p>
        </div>

        <div className="tech-grid">
          {TECH_ITEMS.map((item, idx) => (
            <div
              key={idx}
              className={`tech-card glass-panel ${active === idx ? 'tech-card--active' : ''}`}
              onMouseEnter={() => setActive(idx)}
              onMouseLeave={() => setActive(null)}
            >
              <div className="tech-img-wrap">
                <img
                  src={item.img}
                  alt={item.title}
                  onError={e => { e.target.style.display = 'none' }}
                />
                <div className="tech-overlay" />
                <span className="tech-badge">{item.badge}</span>
              </div>
              <div className="tech-info">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .diagnostics-section {
          padding: 100px 0;
          background: rgba(255, 255, 255, 0.4);
        }
        .tech-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 28px;
        }
        .tech-card {
          border-radius: 22px;
          overflow: hidden;
          background: rgba(255,255,255,0.65);
          border: 1px solid rgba(14,124,134,0.08);
          box-shadow: 0 4px 20px rgba(14,124,134,0.04);
          transition: transform 0.4s cubic-bezier(0.16,1,0.3,1), box-shadow 0.4s ease, border-color 0.3s;
          cursor: default;
        }
        .tech-card:hover,
        .tech-card--active {
          transform: translateY(-8px);
          box-shadow: 0 20px 50px rgba(14,124,134,0.14);
          border-color: rgba(14,124,134,0.22);
        }
        .tech-img-wrap {
          position: relative;
          height: 200px;
          overflow: hidden;
          background: #e8f4f5;
        }
        .tech-img-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.6s cubic-bezier(0.16,1,0.3,1);
        }
        .tech-card:hover .tech-img-wrap img {
          transform: scale(1.07);
        }
        .tech-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(10,80,90,0.45) 0%, transparent 60%);
          pointer-events: none;
        }
        .tech-badge {
          position: absolute;
          top: 14px;
          right: 14px;
          background: rgba(14,124,134,0.92);
          color: #fff;
          font-size: 0.7rem;
          font-weight: 700;
          padding: 5px 12px;
          border-radius: 50px;
          letter-spacing: 0.04em;
          backdrop-filter: blur(4px);
        }
        .tech-info {
          padding: 24px;
        }
        .tech-info h3 {
          font-size: 1.05rem;
          font-weight: 800;
          color: #0B1E21;
          margin-bottom: 10px;
        }
        .tech-info p {
          font-size: 0.84rem;
          color: #4A6064;
          line-height: 1.6;
        }
        @media (max-width: 768px) {
          .tech-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }
        }
      `}</style>
    </section>
  )
}
