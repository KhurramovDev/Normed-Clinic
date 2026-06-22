import React from 'react'

const INFRA_DATA = [
  { emoji: '🌿', title: 'Toza Havo va Bog\'', desc: 'Klinika hovlisidagi manzarali yashil bog\' va dam olish o\'rindiqlari bemorlarning tezroq sog\'ayishiga xizmat qiladi.' },
  { emoji: '🌐', title: 'Bepul Yuqori Tezlikdagi Wi-Fi', desc: 'Bemorlar va ularning yaqinlari uchun klinika hududida 24/7 ishlaydigan bepul simsiz internet tarmog\'i mavjud.' },
  { emoji: '☕', title: 'Kofe va Dam Olish Hududi', desc: 'Navbat kutayotgan yoki dam olayotgan bemorlar uchun shinam kofe-breyk burchagi tashkil qilingan.' },
  { emoji: '❄️', title: 'Zamonaviy Konditsioner Tizimi', desc: 'Klinikamizning har bir xonasida qulay haroratni ta\'minlovchi filtrli konditsionerlar o\'rnatilgan.' },
  { emoji: '♿', title: 'Qulay Kirish / Panduslar', desc: 'Imkoniyati cheklangan yoki nogironlar aravachasidagi bemorlar uchun maxsus pandus va keng kirish yo\'llari tayyorlangan.' },
  { emoji: '🚗', title: 'Keng va Xavfsiz Avtoturargoh', desc: 'Klinikamiz binosining old qismida shaxsiy transportda keluvchilar uchun bepul va xavfsiz avtoturargoh mavjud.' }
]

export default function Infrastructure() {
  return (
    <section className="infra-section" id="infrastructure">
      <div className="container">
        <div className="section-header" style={{ textAlign: 'center' }}>
          <span className="section-tag">Infratuzilma</span>
          <h2 className="section-title">Bemorlar Uchun Yaratilgan <span className="text-gradient">Barcha Qulayliklar</span></h2>
          <p className="section-desc" style={{ margin: '0 auto 54px' }}>
            Normed+ klinikasida davolanish shunchaki shifokor ko'rigi emas, balki to'laqonli shinam muhit va tinchlikdir.
          </p>
        </div>

        <div className="infra-grid-cards">
          {INFRA_DATA.map((item, idx) => (
            <div key={idx} className="glass-panel infra-card">
              <div className="infra-emoji">{item.emoji}</div>
              <div className="infra-content">
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .infra-section {
          padding: 100px 0;
          background: rgba(240, 249, 250, 0.2);
        }
        .infra-grid-cards {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
          gap: 24px;
        }
        .infra-card {
          padding: 24px;
          display: flex;
          align-items: flex-start;
          gap: 20px;
          border-radius: 18px;
          transition: all 0.4s ease;
        }
        .infra-card:hover {
          border-color: rgba(14, 124, 134, 0.2);
          transform: translateY(-4px);
        }
        .infra-emoji {
          font-size: 2.2rem;
          line-height: 1;
        }
        .infra-content h4 {
          font-size: 1rem;
          font-weight: 700;
          color: #0B1E21;
          margin-bottom: 6px;
        }
        .infra-content p {
          font-size: 0.85rem;
          color: #4A6064;
          line-height: 1.5;
        }
      `}</style>
    </section>
  )
}
