import React from 'react'
import { CheckCircle2 } from 'lucide-react'

export default function About() {
  const points = [
    "Eng so'nggi raqamli UTT va laboratoriya uskunalari",
    "Ko'p yillik tajribaga ega shifokorlar jamoasi",
    "Navbatlarsiz onlayn qabulga yozilish tizimi",
    "Shinam va tinchlantiruvchi muolaja yotoqxonalari",
    "Bemorlar uchun qulay avtoturargoh va infratuzilma"
  ]

  return (
    <section className="about-section" id="about">
      <div className="container">
        <div className="about-grid">
          {/* Images visual section */}
          <div className="about-img-col">
            <div className="about-img-wrap glass-panel">
              <img 
                src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=600&auto=format&fit=crop" 
                alt="Normed+ tibbiyot markazi binosi" 
              />
              <div className="img-badge-years glass-panel">
                <h4>7+</h4>
                <span>Yillik Tajriba</span>
              </div>
            </div>
          </div>

          {/* Text details section */}
          <div className="about-text-col">
            <span className="section-tag">Markaz haqida</span>
            <h2 className="section-title">Professional va <span className="text-gradient">Ishonchli Tibbiy Xizmat</span></h2>
            <p className="about-paragraph">
              Sho'rchi tumanidagi zamonaviy "NORMED+" ko'p tarmoqli klinikamiz bemorlarga kardiologiya, nevrologiya, ginekologiya, urologiya va pediatriya yo'nalishlarida ilg'or tibbiy ko'riklarni taqdim etadi.
            </p>
            <p className="about-paragraph">
              Biz har bir bemor salomatligiga individual yondashib, shifokorlarimizning to'liq malakasini va eng toza, qulay muhitni kafolatlaymiz.
            </p>

            <ul className="about-points-list">
              {points.map((p, idx) => (
                <li key={idx}>
                  <CheckCircle2 size={18} color="#2BB3A3" className="chk-icon" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <style>{`
        .about-section {
          padding: 100px 0;
          background: rgba(240, 249, 250, 0.25);
        }
        .about-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 64px;
          align-items: center;
        }
        .about-img-col {
          display: flex;
          justify-content: center;
        }
        .about-img-wrap {
          position: relative;
          padding: 12px;
          border-radius: 28px;
          width: 100%;
          max-width: 500px;
        }
        .about-img-wrap img {
          width: 100%;
          height: 380px;
          object-fit: cover;
          border-radius: 20px;
          display: block;
        }
        .img-badge-years {
          position: absolute;
          bottom: 24px;
          right: 24px;
          padding: 16px 24px;
          text-align: center;
          border-radius: 16px;
          background: rgba(255, 255, 255, 0.7);
          border-color: rgba(14, 124, 134, 0.15);
        }
        .img-badge-years h4 {
          font-size: 2.2rem;
          color: #0E7C86;
          line-height: 1;
          font-weight: 800;
        }
        .img-badge-years span {
          font-size: 0.75rem;
          color: #4A6064;
          font-weight: 600;
          text-transform: uppercase;
        }
        .about-paragraph {
          font-size: 1.02rem;
          color: #4A6064;
          line-height: 1.65;
          margin-bottom: 18px;
        }
        .about-points-list {
          list-style: none;
          margin-top: 24px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .about-points-list li {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          font-size: 0.95rem;
          color: #0B1E21;
          font-weight: 500;
        }
        .chk-icon {
          flex-shrink: 0;
          margin-top: 2px;
        }

        @media (max-width: 1024px) {
          .about-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }
          .about-img-col {
            order: 1;
          }
        }
      `}</style>
    </section>
  )
}
