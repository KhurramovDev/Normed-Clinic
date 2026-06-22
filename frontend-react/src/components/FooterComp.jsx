import React from 'react'

export default function FooterComp() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer-section">
      <div className="container">
        <div className="footer-grid">
          {/* Brand Col */}
          <div className="footer-col brand-col">
            <span className="logo-text">normed<span className="logo-plus">+</span></span>
            <span className="logo-sub">Tibbiyot Markazi</span>
            <p className="footer-desc">
              Sizning salomatligingiz va qulayligingiz biz uchun eng oliy maqsaddir. Biz eng ilg'or texnologiyalar bilan xizmat qilamiz.
            </p>
          </div>

          {/* Quick Links Col */}
          <div className="footer-col links-col">
            <h4>Tezkor havolalar</h4>
            <ul>
              <li><a href="#">Bosh sahifa</a></li>
              <li><a href="#services">Xizmatlar</a></li>
              <li><a href="#doctors">Shifokorlar</a></li>
              <li><a href="#tour">Klinika xaritasi</a></li>
            </ul>
          </div>

          {/* Contact Col */}
          <div className="footer-col links-col">
            <h4>Aloqa ma'lumotlari</h4>
            <ul>
              <li>Registratura: <br /><strong>+998 90-008-20-28</strong></li>
              <li>Klinika raqami: <br /><strong>+998 55-452-00-08</strong></li>
              <li>Muolaja vaqti: <br /><strong>Du - Shanba: 08:00 - 22:00</strong></li>
            </ul>
          </div>

          {/* Support Col */}
          <div className="footer-col links-col">
            <h4>Qo'shimcha</h4>
            <ul>
              <li><a href="#whyus">Nega aynan biz?</a></li>
              <li><a href="#faq">FAQ (Savollar)</a></li>
              <li><a href="#gallery">Galereya</a></li>
              <li><a href="#contacts">Manzil va Bog'lanish</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Rights */}
        <div className="footer-bottom">
          <p>&copy; {currentYear} NORMED+ Tibbiyot Markazi. Barcha huquqlar himoyalangan.</p>
          <p style={{ color: 'rgba(255,255,255,0.25)', fontSize: '0.75rem' }}>Sho'rchi tumani, Boston MFY, Mustaqillik ko'chasi, 7-uy</p>
          <a href="/login" className="bottom-admin-badge">🔒 Admin</a>
        </div>
      </div>

      <style>{`
        .footer-section {
          background: #0B1E21;
          padding: 80px 0 32px;
          border-top: 1px solid rgba(255, 255, 255, 0.06);
        }
        .footer-grid {
          display: grid;
          grid-template-columns: 1.5fr 1fr 1fr 1fr;
          gap: 40px;
          margin-bottom: 50px;
        }
        .footer-col h4 {
          color: #FFFFFF;
          font-size: 0.95rem;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 24px;
        }
        .footer-col ul {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .footer-col li {
          font-size: 0.88rem;
          color: rgba(255, 255, 255, 0.6);
          line-height: 1.5;
        }
        .footer-col a {
          color: rgba(255, 255, 255, 0.6);
          text-decoration: none;
          transition: color 0.3s;
        }
        .footer-col a:hover {
          color: #2BB3A3;
        }
        .footer-desc {
          font-size: 0.88rem;
          color: rgba(255, 255, 255, 0.5);
          line-height: 1.6;
          margin-top: 18px;
          max-width: 280px;
        }
        .footer-col .logo-text {
          color: #FFFFFF;
        }
        .footer-col .logo-sub {
          color: rgba(255, 255, 255, 0.4);
        }
        .footer-bottom {
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          padding-top: 28px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.8rem;
          color: rgba(255, 255, 255, 0.4);
          flex-wrap: wrap;
          gap: 12px;
        }
        .bottom-admin-badge {
          color: rgba(255, 255, 255, 0.25);
          text-decoration: none;
          font-size: 0.75rem;
          transition: color 0.3s;
        }
        .bottom-admin-badge:hover {
          color: #2BB3A3;
        }

        @media (max-width: 900px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr;
            gap: 30px;
          }
        }
        @media (max-width: 500px) {
          .footer-grid {
            grid-template-columns: 1fr;
          }
          .footer-bottom {
            flex-direction: column;
            text-align: center;
          }
        }
      `}</style>
    </footer>
  )
}
