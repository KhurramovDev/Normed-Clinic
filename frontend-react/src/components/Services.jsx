import React, { useState } from 'react'
import MedicalIcon3D from './3d/MedicalIcon3D'
import { X, Phone, Clock, Calendar, Award, CheckCircle } from 'lucide-react'

const SERVICES_DATA = [
  {
    type: 'cardiology',
    title: 'Kardiologiya va Terapiya',
    desc: "Yurak kasalliklarini tajribali kardiolog-terapevt nazorati ostida davolash (yurak xurujlari, gipertoniya, qon bosimi va stress).",
    modal: {
      doctor: {
        name: "O'ktamov Rustam Shuhratovich",
        role: "Bosh shifokor | Kardiolog-Terapevt",
        img: "/rustam oktamov.jpg",
        phone: "+998 90-008-20-28",
        workDays: "Dushanba – Shanba",
        workHours: "08:00 – 17:00",
        muolajaHours: "08:00 – 22:00"
      },
      about: "Yurak qon-tomir kasalliklari, gipertoniya va surunkali stress ta'sirlarini davolash bo'yicha klinikamizning bosh mutaxassisi. Jigar yog' bosishi (yog'li gepatoz) diagnostikasi va davolash bo'yicha ham katta tajribaga ega.",
      kasalliklar: [
        "Yurak xurujlari va koronar kasallik",
        "Gipertoniya (qon bosimi)",
        "Surunkali stress va yurak aritmiyasi",
        "Ateroskleroz va qon tomirlar kasalliklari",
        "Jigar yog' bosishi (yog'li gepatoz)",
        "Umumiy terapevtik ko'rik va davolash"
      ]
    }
  },
  {
    type: 'neurology',
    title: 'Nevrologiya',
    desc: "Insultdan keyingi reabilitatsiya, radikulit, osteoxondroz, surunkali bosh og'riqlar, asab siqilishi va uyqusizlik holatlarini bartaraf etish.",
    modal: {
      doctor: {
        name: "Ismoilov Rasul Erkinovich",
        role: "Nevropatolog Shifokori",
        img: "/ismoilov rasul.jpg",
        phone: "+998 90-008-20-28",
        workDays: "Dushanba – Shanba",
        workHours: "08:00 – 17:00",
        muolajaHours: "08:00 – 22:00"
      },
      about: "Bosh miya va asab tizimi kasalliklarini davolash bo'yicha mutaxassis. Yuz nervi falaji, insultdan keyingi reabilitatsiya, bel va bo'yin og'riqlarida samarali davolash usullarini qo'llaydi.",
      kasalliklar: [
        "Migren va surunkali bosh og'riqlari",
        "Bel, bo'yin og'riqlari va umurtqa churrasi",
        "Epilepsiya va tutilishlar",
        "Insult va uning reabilitatsiyasi",
        "Yuz nervi falaji (Bell's palsy)",
        "Uyqu buzilishlari va enurez"
      ]
    }
  },
  {
    type: 'urology',
    title: 'Urologiya',
    desc: "Buyrak va siydik yo'llari kasalliklari, prostatit, varikosele hamda erkaklar jinsiy tizimi salomatligini tiklash.",
    modal: {
      doctor: {
        name: "Qayumov Jamol Ashuraliyevich",
        role: "Urolog Shifokori",
        img: "/qayumov jamol.jpg",
        phone: "+998 90-008-20-28",
        workDays: "Dushanba – Shanba",
        workHours: "08:00 – 17:00",
        muolajaHours: "08:00 – 22:00"
      },
      about: "Varikosele va erkaklar bepushtligi muammolarini zamonaviy operatsiya usullari orqali davolash bo'yicha tajribali urolog. Bolalar uchun xavfsiz sunnat amaliyotini ham olib boradi.",
      kasalliklar: [
        "Varikosele — erkaklar bepushtligining sababi",
        "Buyrak va siydik yo'llari kasalliklari",
        "Prostatit va prostat adenomasi",
        "Siydik tosh kasalligi",
        "Bolalar uchun xavfsiz sunnat",
        "Erkaklar jinsiy salomatligi"
      ]
    }
  },
  {
    type: 'gynaecology',
    title: 'Ginekologiya',
    desc: "Ayollar jinsiy a'zolari kasalliklari, gormonal buzilishlar, bepushtlik muammolari va homiladorlik davrini professional nazorat qilish.",
    modal: {
      doctor: {
        name: "Xujayeva Feruza Turdiyevna",
        role: "Ginekolog Shifokori",
        img: "/xojayeva feruza.jpg",
        phone: "+998 90-008-20-28",
        workDays: "Dushanba – Shanba",
        workHours: "08:00 – 17:00",
        muolajaHours: "08:00 – 22:00"
      },
      about: "Ayollar salomatligi, ginekologik kasalliklar diagnostikasi va davolash bo'yicha tajribali mutaxassis. Homiladorlik nazorati, gormonal buzilishlar va kista davolashda katta amaliy tajribaga ega.",
      kasalliklar: [
        "Ginekologik kasalliklar diagnostikasi",
        "Kista va mioma davolash",
        "Gormonal buzilishlar va balansi",
        "Bepushtlik muammolari",
        "Homiladorlikni rejalashtirish va nazorat",
        "Profilaktik ginekologik ko'rik"
      ]
    }
  },
  {
    type: 'lor',
    title: 'LOR (Otolaringologiya)',
    desc: "Gaymorit, surunkali tonzillit, otit va nafas yo'llari muammolarini zamonaviy tibbiy apparatlar yordamida tezkor davolash.",
    modal: {
      doctor: {
        name: "Yodgorov Qiyomiddin Shahobiddinovich",
        role: "Otolaringolog (LOR) — Kunduzgi qabul",
        img: "/yodgorov qiyomiddin.jpg",
        phone: "+998 90-008-20-28",
        workDays: "Dushanba – Shanba",
        workHours: "08:00 – 15:00",
        muolajaHours: "08:00 – 22:00",
        extra: {
          name: "To'ychiyev Shohruh Hoshimjon o'g'li",
          role: "Otorinolaringolog — Kechki navbat (24/7)",
          img: "/toychiyev shohruh.jpg",
          workHours: "16:00 – 08:00"
        }
      },
      about: "Quloq, burun va tomoq kasalliklari bo'yicha klinikamizda ikkita mutaxassis faoliyat yuritadi — kunduzgi va kechki navbatda. LOR xizmati 24/7 mavjud.",
      kasalliklar: [
        "Burun bitishi, shamollash, allergik rinit",
        "Tomoq og'rishi, angina, faringit, tonzillit",
        "Quloq og'rishi va eshitish pasayishi",
        "Surunkali sinusit va gaymorit",
        "Ovoz o'zgarishi va burun qonashi",
        "Bolalar va kattalar uchun qabul"
      ]
    }
  },
  {
    type: 'therapy',
    title: 'Manual Terapiya va Fizioterapiya',
    desc: "Bel grijasi, umurtqa kasalliklari va mushak-skelet tizimi muammolarini operatsiyasiz, maxsus mashqlar va zamonaviy muolajalar yordamida davolash.",
    modal: {
      doctor: {
        name: "Ochildiyev Timur",
        role: "Manual Terapevt | Fizioterapevt",
        img: "",
        phone: "+998 90-008-20-28",
        workDays: "Dushanba – Shanba",
        workHours: "08:00 – 17:00",
        muolajaHours: "08:00 – 22:00"
      },
      about: "Bel grijasi va umurtqa kasalliklarini faqat 5 kun ichida operatsiyasiz davolash mutaxassisi. Zamonaviy muolajalar, individual mashq dasturlari va xavfsiz tabiiy tiklanish usullarini qo'llaydi.",
      kasalliklar: [
        "Bel grijasi va umurtqa kasalliklari",
        "Bel va bo'yin osteoxondrozi",
        "Mushak spazmasi va tortishishi",
        "Bo'g'im og'riqlari (artroz, artrit)",
        "Postur buzilishlar va skolioz",
        "Reabilitatsiya va LFK mashqlari"
      ]
    }
  },
  {
    type: 'diagnostics',
    title: 'UTT / UZI Diagnostikasi',
    desc: "Ichki organlar, yurak qon-tomirlari va ginekologik a'zolarni 4D rejimida yuqori aniqlikda ultratovush tekshiruvi.",
    modal: {
      doctor: {
        name: "Tursunov Odil Ravshanovich",
        role: "UTT (UZI) Shifokori",
        img: "/tursunov odil.jpg",
        phone: "+998 90-008-20-28",
        workDays: "Dushanba – Shanba",
        workHours: "08:00 – 17:00",
        muolajaHours: "08:00 – 22:00"
      },
      about: "Zamonaviy ultratovush apparati yordamida ichki organlar, qon tomirlari, ginekologik va urologik a'zolarni aniq va tezkor tekshirish bo'yicha mutaxassis.",
      kasalliklar: [
        "Qorin bo'shlig'i organlarini tekshirish",
        "Yurak va qon tomirlari УЗИ",
        "Ginekologik УЗИ (kista, mioma, homila)",
        "Urologik УЗИ (buyrak, prostat, siydik pufagi)",
        "Ayollarda kista kasalligini aniqlash",
        "Qalqonsimon bez УЗИ"
      ]
    }
  },
  {
    type: 'cardiology2',
    title: 'Kardiologiya (Ikkinchi Mutaxassis)',
    desc: "Yurak qon tomir kasalliklari diagnostikasi, profilaktikasi va davolash bo'yicha qo'shimcha kardiolog xizmati.",
    modal: {
      doctor: {
        name: "Ikromova Sitora Baxtiyarovna",
        role: "Kardiolog Shifokori",
        img: "/ikromova sitora.jpg",
        phone: "+998 90-008-20-28",
        workDays: "Dushanba – Shanba",
        workHours: "08:00 – 17:00",
        muolajaHours: "08:00 – 22:00"
      },
      about: "Yurak qon-tomir kasalliklari diagnostikasi, profilaktikasi va individual davolanish rejasini tuzish bo'yicha tajribali kardiolog shifokori.",
      kasalliklar: [
        "Yurak qon-tomir kasalliklari",
        "EKG talqin qilish va monitoring",
        "Aritmiya va yurak ritm buzilishlari",
        "Profilaktik kardiologik ko'rik",
        "Gipertoniya nazorati",
        "Qon tomir salomatligi"
      ]
    }
  }
]

// ─── Modal Component ──────────────────────────────────────────────
function ServiceModal({ service, onClose }) {
  if (!service) return null
  const { modal } = service
  const doc = modal.doctor

  return (
    <div className="svc-modal-backdrop" onClick={onClose}>
      <div className="svc-modal-box" onClick={e => e.stopPropagation()}>
        {/* Close */}
        <button className="svc-modal-close" onClick={onClose}>
          <X size={20} />
        </button>

        {/* Header */}
        <div className="svc-modal-header">
          <div className="svc-modal-header-bg" />
          <div className="svc-modal-doctor-wrap">
            {doc.img ? (
              <img src={doc.img} alt={doc.name} className="svc-modal-doc-img"
                onError={e => { e.target.src = 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=200&auto=format&fit=crop' }} />
            ) : (
              <div className="svc-modal-doc-placeholder">👨‍⚕️</div>
            )}
            <div className="svc-modal-doc-info">
              <h3>{doc.name}</h3>
              <span className="svc-modal-role">{doc.role}</span>
              <div className="svc-modal-contact-row">
                <Phone size={13} />
                <a href={`tel:${doc.phone}`}>{doc.phone}</a>
              </div>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="svc-modal-body">
          {/* Schedule */}
          <div className="svc-modal-schedule">
            <div className="svc-sched-item">
              <Calendar size={15} />
              <span><b>Qabul:</b> {doc.workDays}</span>
            </div>
            <div className="svc-sched-item">
              <Clock size={15} />
              <span><b>Vaqti:</b> {doc.workHours}</span>
            </div>
            <div className="svc-sched-item">
              <Award size={15} />
              <span><b>Muolaja:</b> {doc.muolajaHours}</span>
            </div>
          </div>

          {/* About */}
          <p className="svc-modal-about">{modal.about}</p>

          {/* Extra doctor (LOR night shift) */}
          {doc.extra && (
            <div className="svc-modal-extra-doc">
              <div className="svc-extra-doc-inner">
                {doc.extra.img && <img src={doc.extra.img} alt={doc.extra.name} onError={e => e.target.style.display='none'} />}
                <div>
                  <div className="svc-extra-name">{doc.extra.name}</div>
                  <div className="svc-extra-role">{doc.extra.role}</div>
                  <div className="svc-extra-hours"><Clock size={12} /> {doc.extra.workHours}</div>
                </div>
              </div>
            </div>
          )}

          {/* Disease list */}
          <div className="svc-modal-diseases">
            <h4>Davolanadigan kasalliklar:</h4>
            <ul>
              {modal.kasalliklar.map((k, i) => (
                <li key={i}>
                  <CheckCircle size={14} />
                  <span>{k}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <a href="#appointment" className="svc-modal-cta" onClick={onClose}>
            📅 Qabulga Yozilish
          </a>
        </div>
      </div>
    </div>
  )
}

// ─── Main Component ───────────────────────────────────────────────
export default function Services() {
  const [activeService, setActiveService] = useState(null)

  return (
    <section className="services-section" id="services">
      <div className="container">
        <div className="section-header" style={{ textAlign: 'center' }}>
          <span className="section-tag">Xizmatlarimiz</span>
          <h2 className="section-title">Yo'nalishlar va <span className="text-gradient">Tibbiy Bo'limlar</span></h2>
          <p className="section-desc" style={{ margin: '0 auto 54px' }}>
            Normed+ ko'p tarmoqli tibbiy markazida quyidagi yo'nalishlar bo'yicha yuqori texnologiyali diagnostika va davolash yo'lga qo'yilgan.
          </p>
        </div>

        <div className="services-grid">
          {SERVICES_DATA.map((srv, idx) => (
            <div key={idx} className="glass-panel service-card" onClick={() => setActiveService(srv)} style={{ cursor: 'pointer' }}>
              <div className="service-3d-icon-container">
                <MedicalIcon3D type={srv.type} />
              </div>
              <h3 className="service-card-title">{srv.title}</h3>
              <p className="service-card-desc">{srv.desc}</p>
              <div className="service-card-action">Batafsil ko'rish →</div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {activeService && (
        <ServiceModal service={activeService} onClose={() => setActiveService(null)} />
      )}

      <style>{`
        .services-section { padding: 100px 0; }
        .services-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 30px;
        }
        .service-card {
          padding: 40px 32px;
          display: flex; flex-direction: column; align-items: center;
          text-align: center; position: relative; overflow: hidden;
          transition: all 0.5s cubic-bezier(0.16,1,0.3,1);
          cursor: pointer;
        }
        .service-card:hover {
          transform: translateY(-8px);
          border-color: rgba(14,124,134,0.25);
          background: rgba(255,255,255,0.75);
        }
        .service-3d-icon-container {
          margin-bottom: 20px; height: 100px;
          display: flex; align-items: center; justify-content: center;
        }
        .service-card-title { font-size:1.15rem; font-weight:800; color:#0B1E21; margin-bottom:12px; }
        .service-card-desc { font-size:0.88rem; color:#4A6064; line-height:1.6; margin-bottom:24px; }
        .service-card-action {
          margin-top: auto; font-size:0.82rem; color:#0E7C86; font-weight:700;
          text-transform:uppercase; letter-spacing:0.5px;
          background: rgba(14,124,134,0.06); border: 1px solid rgba(14,124,134,0.15);
          padding: 8px 20px; border-radius: 50px;
          transition: all 0.3s ease;
        }
        .service-card:hover .service-card-action {
          background: #0E7C86; color: #fff;
          box-shadow: 0 4px 15px rgba(14,124,134,0.3);
        }

        /* ── Modal ── */
        .svc-modal-backdrop {
          position: fixed; inset: 0; z-index: 9999;
          background: rgba(10,30,35,0.72);
          backdrop-filter: blur(6px);
          display: flex; align-items: center; justify-content: center;
          padding: 20px;
          animation: fadeInBd 0.25s ease;
        }
        @keyframes fadeInBd { from { opacity:0 } to { opacity:1 } }

        .svc-modal-box {
          background: #ffffff;
          border-radius: 28px;
          max-width: 600px; width: 100%;
          max-height: 90vh; overflow-y: auto;
          position: relative;
          box-shadow: 0 40px 100px rgba(0,0,0,0.35);
          animation: slideUpModal 0.35s cubic-bezier(0.16,1,0.3,1);
        }
        @keyframes slideUpModal {
          from { opacity:0; transform: translateY(40px) scale(0.96) }
          to   { opacity:1; transform: translateY(0) scale(1) }
        }
        .svc-modal-close {
          position: absolute; top: 18px; right: 18px; z-index: 10;
          background: rgba(255,255,255,0.9); border: none;
          width: 36px; height: 36px; border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          cursor: pointer; color: #0B1E21;
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
          transition: all 0.2s;
        }
        .svc-modal-close:hover { background: #0E7C86; color: #fff; transform: rotate(90deg); }

        /* Header */
        .svc-modal-header {
          position: relative;
          background: linear-gradient(135deg, #0A5057 0%, #0E7C86 100%);
          border-radius: 28px 28px 0 0;
          padding: 36px 32px 28px;
          overflow: hidden;
        }
        .svc-modal-header-bg {
          position: absolute; inset: 0;
          background: radial-gradient(circle at 80% 20%, rgba(0,229,255,0.12) 0%, transparent 60%);
          pointer-events: none;
        }
        .svc-modal-doctor-wrap {
          position: relative; z-index: 1;
          display: flex; align-items: center; gap: 22px;
        }
        .svc-modal-doc-img {
          width: 90px; height: 90px; border-radius: 50%;
          object-fit: cover; object-position: top;
          border: 3px solid rgba(255,255,255,0.35);
          box-shadow: 0 8px 25px rgba(0,0,0,0.25);
          flex-shrink: 0;
        }
        .svc-modal-doc-placeholder {
          width: 90px; height: 90px; border-radius: 50%;
          background: rgba(255,255,255,0.15);
          display: flex; align-items: center; justify-content: center;
          font-size: 2.5rem; flex-shrink: 0;
        }
        .svc-modal-doc-info h3 { font-size:1.1rem; font-weight:800; color:#fff; margin-bottom:4px; }
        .svc-modal-role { font-size:0.78rem; color:rgba(255,255,255,0.75); display:block; margin-bottom:10px; }
        .svc-modal-contact-row {
          display: flex; align-items: center; gap: 6px;
        }
        .svc-modal-contact-row a {
          color: #7EEAE0; font-size:0.82rem; font-weight:600; text-decoration:none;
        }
        .svc-modal-contact-row a:hover { color:#fff; }
        .svc-modal-contact-row svg { color: rgba(255,255,255,0.6); }

        /* Body */
        .svc-modal-body { padding: 28px 32px 32px; }
        .svc-modal-schedule {
          display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 20px;
        }
        .svc-sched-item {
          display: flex; align-items: center; gap: 7px;
          background: rgba(14,124,134,0.06);
          border: 1px solid rgba(14,124,134,0.12);
          border-radius: 50px; padding: 7px 14px;
          font-size: 0.8rem; color: #0B1E21;
        }
        .svc-sched-item svg { color: #0E7C86; flex-shrink:0; }
        .svc-modal-about {
          font-size: 0.88rem; color: #4A6064; line-height: 1.7;
          border-left: 3px solid #0E7C86; padding-left: 14px;
          margin-bottom: 22px;
        }

        /* Extra doc */
        .svc-modal-extra-doc {
          background: rgba(14,124,134,0.05);
          border: 1px solid rgba(14,124,134,0.12);
          border-radius: 14px; padding: 14px 18px; margin-bottom: 22px;
        }
        .svc-extra-doc-inner { display: flex; align-items: center; gap: 14px; }
        .svc-extra-doc-inner img {
          width: 54px; height: 54px; border-radius: 50%;
          object-fit: cover; object-position: top;
          border: 2px solid rgba(14,124,134,0.2); flex-shrink:0;
        }
        .svc-extra-name { font-size:0.88rem; font-weight:700; color:#0B1E21; margin-bottom:3px; }
        .svc-extra-role { font-size:0.76rem; color:#4A6064; margin-bottom:5px; }
        .svc-extra-hours { display:flex; align-items:center; gap:5px; font-size:0.76rem; color:#0E7C86; font-weight:600; }

        /* Disease list */
        .svc-modal-diseases { margin-bottom: 26px; }
        .svc-modal-diseases h4 {
          font-size: 0.88rem; font-weight: 800; color: #0B1E21;
          margin-bottom: 12px; text-transform: uppercase; letter-spacing: 0.5px;
        }
        .svc-modal-diseases ul { list-style: none; display: flex; flex-direction: column; gap: 8px; }
        .svc-modal-diseases li {
          display: flex; align-items: flex-start; gap: 10px;
          font-size: 0.86rem; color: #4A6064; line-height: 1.4;
        }
        .svc-modal-diseases li svg { color: #2BB3A3; flex-shrink:0; margin-top:2px; }

        /* CTA */
        .svc-modal-cta {
          display: flex; align-items: center; justify-content: center;
          background: linear-gradient(135deg, #0E7C86, #2BB3A3);
          color: #fff; text-decoration: none;
          font-weight: 700; font-size: 0.95rem;
          padding: 14px 30px; border-radius: 14px;
          transition: all 0.3s ease;
          box-shadow: 0 8px 25px rgba(14,124,134,0.3);
        }
        .svc-modal-cta:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 35px rgba(14,124,134,0.4);
        }

        @media (max-width: 600px) {
          .svc-modal-doctor-wrap { flex-direction: column; text-align: center; }
          .svc-modal-contact-row { justify-content: center; }
          .svc-modal-body { padding: 24px 20px 28px; }
          .svc-modal-header { padding: 28px 20px 22px; }
        }
      `}</style>
    </section>
  )
}
