import React, { useState } from 'react'

const STATIONARY_GALLERY = [
  {
    img: "/60 O'rinli Statsionar.jfif",
    title: "60 O'rinli Statsionar",
    desc: "Mehmonxona darajasidagi shinam xonalar. Har bir bemor uchun alohida to'shak, shaxsiy shkaf va qulay muhit ta'minlangan.",
    wide: true
  },
  {
    img: '/rasm1.jfif',
    title: "Shinam Davolanish Xonasi",
    desc: "Zamonaviy jihozlangan muolaja xonalari — toza, yorug' va qulay."
  },
  {
    img: '/rasm2.jfif',
    title: "Klinika Muhiti",
    desc: "Bemorlar uchun tinch va dam olish uchun qulay sharoit."
  },
  {
    img: '/rasm3.jfif',
    title: "Tibbiy Xizmat",
    desc: "24/7 tibbiy yordam va hamshira xizmati mavjud."
  },
  {
    img: '/rasm4.jfif',
    title: "Parvarishlash",
    desc: "Malakali hamshiralar tomonidan individual parvarish."
  }
]

const FEATURES = [
  { emoji: '🛌', title: "60 O'rin", desc: "Zamonaviy jihozlangan statsionar palatalar" },
  { emoji: '🍽️', title: 'Dietik Ovqatlanish', desc: "Shifokor tavsiyasiga ko'ra individual parhez" },
  { emoji: '🔔', title: '24/7 Hamshira', desc: "Kechayu-kunduz tibbiy nazorat va yordam" },
  { emoji: '📺', title: 'Barcha Qulayliklar', desc: "TV, WiFi, konditsioner, shaxsiy krovat" },
]

export default function StationarySection() {
  const [hovered, setHovered] = useState(null)

  return (
    <section className="stationary-section" id="stationary">
      {/* Decorative blobs */}
      <div className="stat-blob stat-blob-1" />
      <div className="stat-blob stat-blob-2" />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div className="section-header" style={{ textAlign: 'center' }}>
          <span className="section-tag light">Mehmonxona Sifatida</span>
          <h2 className="section-title light">
            Shinam va Qulay <span className="text-gradient-cyan">Davolanish Sharoiti</span>
          </h2>
          <p className="section-desc" style={{ color: 'rgba(255,255,255,0.75)', margin: '0 auto 60px' }}>
            Normed+ klinikasida davolanish — bu nafaqat tibbiy yordam, balki mehmonxona darajasidagi qulay muhitda to'liq tiklanish.
          </p>
        </div>

        {/* Features row */}
        <div className="stat-features-row">
          {FEATURES.map((f, i) => (
            <div key={i} className="stat-feature-chip">
              <span className="stat-chip-emoji">{f.emoji}</span>
              <div>
                <div className="stat-chip-title">{f.title}</div>
                <div className="stat-chip-desc">{f.desc}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Image gallery */}
        <div className="stat-gallery">
          {STATIONARY_GALLERY.map((item, idx) => (
            <div
              key={idx}
              className={`stat-gallery-card ${item.wide ? 'stat-gallery-card--wide' : ''} ${hovered === idx ? 'stat-gallery-card--hover' : ''}`}
              onMouseEnter={() => setHovered(idx)}
              onMouseLeave={() => setHovered(null)}
            >
              <img
                src={item.img}
                alt={item.title}
                onError={e => { e.target.parentElement.style.background = 'rgba(255,255,255,0.08)'; e.target.style.display = 'none' }}
              />
              <div className="stat-gallery-overlay" />
              <div className="stat-gallery-info">
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .stationary-section {
          background: linear-gradient(135deg, #0A5057 0%, #0E7C86 60%, #0B6B74 100%);
          position: relative;
          padding: 100px 0;
          overflow: hidden;
        }
        .stat-blob {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
        }
        .stat-blob-1 {
          width: 700px; height: 700px;
          background: radial-gradient(circle, rgba(0,229,255,0.07) 0%, transparent 65%);
          top: -250px; right: -250px;
        }
        .stat-blob-2 {
          width: 500px; height: 500px;
          background: radial-gradient(circle, rgba(0,180,200,0.06) 0%, transparent 65%);
          bottom: -200px; left: -150px;
        }
        .stationary-section .section-title.light { color: #FFFFFF; }
        .stationary-section .section-tag.light {
          background: rgba(255,255,255,0.1);
          border-color: rgba(255,255,255,0.25);
          color: #FFFFFF;
        }

        /* Feature chips */
        .stat-features-row {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 18px;
          margin-bottom: 48px;
        }
        .stat-feature-chip {
          display: flex;
          align-items: flex-start;
          gap: 16px;
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(255,255,255,0.14);
          border-radius: 16px;
          padding: 20px 22px;
          backdrop-filter: blur(10px);
          transition: background 0.3s, transform 0.3s;
        }
        .stat-feature-chip:hover {
          background: rgba(255,255,255,0.14);
          transform: translateY(-3px);
        }
        .stat-chip-emoji { font-size: 1.8rem; line-height: 1; flex-shrink: 0; margin-top: 2px; }
        .stat-chip-title {
          font-size: 0.95rem;
          font-weight: 800;
          color: #FFFFFF;
          margin-bottom: 4px;
        }
        .stat-chip-desc {
          font-size: 0.78rem;
          color: rgba(255,255,255,0.7);
          line-height: 1.4;
        }

        /* Gallery grid */
        .stat-gallery {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          grid-template-rows: auto auto;
          gap: 16px;
        }
        .stat-gallery-card {
          position: relative;
          border-radius: 18px;
          overflow: hidden;
          height: 200px;
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.1);
          cursor: pointer;
          transition: transform 0.4s cubic-bezier(0.16,1,0.3,1), box-shadow 0.4s;
        }
        .stat-gallery-card--wide {
          grid-column: span 2;
          height: 240px;
        }
        .stat-gallery-card--hover {
          transform: scale(1.02);
          box-shadow: 0 20px 60px rgba(0,0,0,0.3);
          z-index: 2;
        }
        .stat-gallery-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.6s cubic-bezier(0.16,1,0.3,1);
        }
        .stat-gallery-card:hover img {
          transform: scale(1.08);
        }
        .stat-gallery-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(5,50,60,0.75) 0%, rgba(5,50,60,0.1) 50%, transparent 100%);
          transition: opacity 0.4s;
        }
        .stat-gallery-info {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          padding: 16px 18px;
          transform: translateY(8px);
          transition: transform 0.4s cubic-bezier(0.16,1,0.3,1);
        }
        .stat-gallery-card:hover .stat-gallery-info {
          transform: translateY(0);
        }
        .stat-gallery-info h4 {
          font-size: 0.92rem;
          font-weight: 800;
          color: #FFFFFF;
          margin-bottom: 4px;
        }
        .stat-gallery-info p {
          font-size: 0.76rem;
          color: rgba(255,255,255,0.8);
          line-height: 1.4;
          opacity: 0;
          transition: opacity 0.3s 0.05s;
        }
        .stat-gallery-card:hover .stat-gallery-info p {
          opacity: 1;
        }

        @media (max-width: 900px) {
          .stat-gallery {
            grid-template-columns: repeat(2, 1fr);
          }
          .stat-gallery-card--wide {
            grid-column: span 2;
          }
        }
        @media (max-width: 540px) {
          .stat-gallery {
            grid-template-columns: 1fr;
          }
          .stat-gallery-card--wide {
            grid-column: span 1;
          }
        }
      `}</style>
    </section>
  )
}
