import React from 'react'
import { MapPin, Phone, Clock, Navigation } from 'lucide-react'

export default function Contacts() {
  const contacts = [
    {
      title: 'Bizning Manzil',
      desc: 'Sho\'rchi tumani, Boston MFY, Mustaqillik ko\'chasi, 7-uy',
      sub: 'Mo\'ljal: Markaz supermarket yoni, Afruz to\'yxonasidan o\'tgach.',
      icon: <MapPin size={24} color="#0E7C86" />
    },
    {
      title: 'Telefon Raqamlarimiz',
      desc: '+998 90-008-20-28 (Registratura)',
      sub: '+998 55-452-00-08 (Klinika raqami)',
      icon: <Phone size={24} color="#2BB3A3" />
    },
    {
      title: 'Qabul va Muolaja Vaqti',
      desc: 'Shifokorlar qabuli: Du - Sha 08:00 - 17:00',
      sub: 'Statsionar va muolaja: 08:00 - 22:00 (Yakshanba dam olish)',
      icon: <Clock size={24} color="#F2A33D" />
    }
  ]

  return (
    <section className="contacts-section" id="contacts">
      <div className="container">
        <div className="section-header" style={{ textAlign: 'center' }}>
          <span className="section-tag">Aloqa</span>
          <h2 className="section-title">Biz Bilan <span className="text-gradient">Bog'lanish</span></h2>
          <p className="section-desc" style={{ margin: '0 auto 54px' }}>
            Normed+ klinikasining telefon raqamlari yoki Yandex Xaritasi orqali bizni osongina toping.
          </p>
        </div>

        <div className="contacts-grid-cards">
          {contacts.map((c, idx) => (
            <div key={idx} className="glass-panel contact-card">
              <div className="contact-icon-wrap glass-card">
                {c.icon}
              </div>
              <h3>{c.title}</h3>
              <p className="contact-desc">{c.desc}</p>
              <p className="contact-sub">{c.sub}</p>
            </div>
          ))}
        </div>

        {/* Yandex Map Call to Action Card */}
        <div className="glass-panel map-cta-card">
          <div className="map-card-glow"></div>
          <div className="map-cta-content">
            <div className="map-tag">LOKATSIYA</div>
            <h3>Yandex Xarita Orqali Yo'nalish Olish</h3>
            <p>
              Klinikamiz joylashuvini xaritada ko'rish va avtomobilda eng qulay marshrutni chizish uchun Yandex Xaritaga o'ting.
            </p>
            <a 
              href="https://yandex.uz/maps/-/CLaj5QKl" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-premium btn-yandex-map"
            >
              <Navigation size={16} /> Yandex Xaritada Ochish
            </a>
          </div>
        </div>
      </div>

      <style>{`
        .contacts-section {
          padding: 100px 0;
          background: rgba(240, 249, 250, 0.25);
        }
        .contacts-grid-cards {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 30px;
          margin-bottom: 54px;
        }
        .contact-card {
          padding: 36px 28px;
          text-align: center;
          border-radius: 20px;
          display: flex;
          flex-direction: column;
          align-items: center;
          transition: all 0.4s ease;
        }
        .contact-card:hover {
          transform: translateY(-5px);
          border-color: rgba(14, 124, 134, 0.2);
        }
        .contact-icon-wrap {
          width: 52px;
          height: 52px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(14, 124, 134, 0.05);
          border: 1px solid rgba(14, 124, 134, 0.1);
          margin-bottom: 20px;
        }
        .contact-card h3 {
          font-size: 1.1rem;
          font-weight: 800;
          color: #0B1E21;
          margin-bottom: 12px;
        }
        .contact-desc {
          font-size: 0.92rem;
          color: #0B1E21;
          font-weight: 600;
          margin-bottom: 6px;
        }
        .contact-sub {
          font-size: 0.82rem;
          color: #4A6064;
          line-height: 1.5;
        }

        /* Yandex map card */
        .map-cta-card {
          position: relative;
          padding: 60px;
          border-radius: 28px;
          overflow: hidden;
          text-align: center;
          border-color: rgba(14, 124, 134, 0.12);
        }
        .map-card-glow {
          position: absolute;
          width: 300px;
          height: 300px;
          background: radial-gradient(circle, rgba(0, 229, 255, 0.08) 0%, transparent 70%);
          top: -150px;
          left: 50%;
          transform: translateX(-50%);
          pointer-events: none;
        }
        .map-tag {
          font-size: 0.72rem;
          font-weight: 700;
          color: #0E7C86;
          letter-spacing: 1.5px;
          margin-bottom: 12px;
        }
        .map-cta-content h3 {
          font-size: 1.6rem;
          font-weight: 800;
          color: #0B1E21;
          margin-bottom: 12px;
        }
        .map-cta-content p {
          font-size: 1rem;
          color: #4A6064;
          max-width: 580px;
          margin: 0 auto 28px;
          line-height: 1.6;
        }
        .btn-yandex-map {
          padding: 14px 32px;
        }

        @media (max-width: 768px) {
          .map-cta-card {
            padding: 40px 20px;
          }
        }
      `}</style>
    </section>
  )
}
