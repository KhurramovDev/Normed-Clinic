import React from 'react'
import { ShieldCheck, Award, Smile, Thermometer } from 'lucide-react'

export default function WhyUs() {
  const points = [
    {
      title: 'Tibbiy Litsenziya va Huquqiy Kafolat',
      desc: 'Markazimiz barcha davlat tibbiy tekshiruv litsenziyalariga ega bo\'lib, xizmat ko\'rsatish to\'liq huquqiy normalarga mos keladi.',
      icon: <ShieldCheck size={24} color="#0E7C86" />
    },
    {
      title: 'Yuqori Malakali Shifokorlar',
      desc: 'Kardiologiya va Nevrologiya kabi sohalarda ko\'p yillik davolash tajribasiga va ilmiy darajaga ega bo\'lgan mutaxassislar xizmat ko\'rsatishadi.',
      icon: <Award size={24} color="#2BB3A3" />
    },
    {
      title: 'Shinam va Tinch Muhit',
      desc: 'Klinikamiz ichkarisi va hovli qismida bemorlarning asab tizimini tinchlantiruvchi yashil bog\' va toza xonalar mavjud.',
      icon: <Smile size={24} color="#F2A33D" />
    },
    {
      title: 'Tezkor Onlayn Rezervatsiya',
      desc: 'Klinikamizda kutish va ortiqcha navbatlar yo\'q. Sayt orqali 3 bosqichli arizani to\'ldiring va o\'z vaqtingizda kelib ko\'ring.',
      icon: <Thermometer size={24} color="#00E5FF" />
    }
  ]

  return (
    <section className="whyus-section" id="whyus">
      <div className="container">
        <div className="section-header" style={{ textAlign: 'center' }}>
          <span className="section-tag">Afzalliklarimiz</span>
          <h2 className="section-title">Nega Aynan <span className="text-gradient">Normed+ Markazi?</span></h2>
          <p className="section-desc" style={{ margin: '0 auto 54px' }}>
            Biz har bir inson salomatligini oliy qadriyat deb bilamiz. Bizda yuqori sifat va arzon narxlar uyg\'undir.
          </p>
        </div>

        <div className="whyus-grid-cards">
          {points.map((p, idx) => (
            <div key={idx} className="glass-panel whyus-card">
              <div className="whyus-icon-wrapper glass-card">
                {p.icon}
              </div>
              <div className="whyus-card-body">
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .whyus-section {
          padding: 100px 0;
          background: rgba(240, 249, 250, 0.15);
        }
        .whyus-grid-cards {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 30px;
        }
        .whyus-card {
          padding: 32px;
          border-radius: 20px;
          display: flex;
          flex-direction: column;
          gap: 20px;
          transition: all 0.4s ease;
        }
        .whyus-card:hover {
          transform: translateY(-5px);
          border-color: rgba(14, 124, 134, 0.2);
        }
        .whyus-icon-wrapper {
          width: 52px;
          height: 52px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(14, 124, 134, 0.05);
          border: 1px solid rgba(14, 124, 134, 0.1);
        }
        .whyus-card-body h3 {
          font-size: 1.08rem;
          font-weight: 800;
          color: #0B1E21;
          margin-bottom: 8px;
        }
        .whyus-card-body p {
          font-size: 0.88rem;
          color: #4A6064;
          line-height: 1.6;
        }
      `}</style>
    </section>
  )
}
