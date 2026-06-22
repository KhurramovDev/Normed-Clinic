import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

const GALLERY_IMAGES = [
  { src: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=600&auto=format&fit=crop', title: 'Normed+ markazi tashqi binosi' },
  { src: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=600&auto=format&fit=crop', title: 'Zamonaviy tahlil laboratoriyasi' },
  { src: 'https://images.unsplash.com/photo-1584515901367-f134706ef532?q=80&w=600&auto=format&fit=crop', title: 'Statsionar muolaja xonasi' },
  { src: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=600&auto=format&fit=crop', title: 'Ultralovush (UZI) diagnostikasi' },
  { src: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?q=80&w=600&auto=format&fit=crop', title: 'Klinika qabulxonasi va lobbi' }
]

export default function Gallery() {
  const [index, setIndex] = useState(null)

  const handleNext = (e) => {
    e.stopPropagation()
    setIndex((prev) => (prev + 1) % GALLERY_IMAGES.length)
  }

  const handlePrev = (e) => {
    e.stopPropagation()
    setIndex((prev) => (prev - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length)
  }

  return (
    <section className="gallery-section" id="gallery">
      <div className="container">
        <div className="section-header" style={{ textAlign: 'center' }}>
          <span className="section-tag">Foto Galereya</span>
          <h2 className="section-title">Klinikamizdan <span className="text-gradient">Foto Lavhalar</span></h2>
          <p className="section-desc" style={{ margin: '0 auto 54px' }}>
            Normed+ klinikasida yaratilgan sharoitlar, tibbiy uskunalar va bemorlar uchun shinam xonalarning suratlari.
          </p>
        </div>

        <div className="gallery-grid-layout">
          {GALLERY_IMAGES.map((img, idx) => (
            <div 
              key={idx} 
              className={`gallery-card-item ${idx === 0 ? 'large-item' : ''} glass-panel`}
              onClick={() => setIndex(idx)}
            >
              <img src={img.src} alt={img.title} />
              <div className="gallery-overlay">
                <span>{img.title}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {index !== null && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lightbox-overlay"
            onClick={() => setIndex(null)}
          >
            <button className="lightbox-close" onClick={() => setIndex(null)}>
              <X size={24} />
            </button>
            <button className="lightbox-nav prev" onClick={handlePrev}>
              <ChevronLeft size={32} />
            </button>
            <motion.img 
              key={index}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              src={GALLERY_IMAGES[index].src} 
              alt={GALLERY_IMAGES[index].title} 
              className="lightbox-img"
            />
            <button className="lightbox-nav next" onClick={handleNext}>
              <ChevronRight size={32} />
            </button>
            <div className="lightbox-title">{GALLERY_IMAGES[index].title}</div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .gallery-section {
          padding: 100px 0;
        }
        .gallery-grid-layout {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          grid-template-rows: repeat(2, 220px);
          gap: 20px;
        }
        .gallery-card-item {
          border-radius: 20px;
          overflow: hidden;
          position: relative;
          cursor: pointer;
          border: 1px solid rgba(14, 124, 134, 0.08);
        }
        .gallery-card-item.large-item {
          grid-column: span 2;
          grid-row: span 2;
        }
        .gallery-card-item img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.5s ease;
        }
        .gallery-card-item:hover img {
          transform: scale(1.04);
        }
        .gallery-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(11,30,33,0.7) 0%, transparent 60%);
          display: flex;
          align-items: flex-end;
          padding: 20px;
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        .gallery-card-item:hover .gallery-overlay {
          opacity: 1;
        }
        .gallery-overlay span {
          color: #FFFFFF;
          font-weight: 700;
          font-size: 0.9rem;
        }

        /* Lightbox overlay styles */
        .lightbox-overlay {
          position: fixed;
          inset: 0;
          background: rgba(11, 30, 33, 0.92);
          backdrop-filter: blur(8px);
          z-index: 10000;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .lightbox-img {
          max-width: 85vw;
          max-height: 80vh;
          border-radius: 16px;
          object-fit: contain;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5);
        }
        .lightbox-close {
          position: absolute;
          top: 24px;
          right: 24px;
          background: rgba(255, 255, 255, 0.1);
          border: none;
          color: #FFFFFF;
          width: 44px;
          height: 44px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background 0.3s;
        }
        .lightbox-close:hover {
          background: rgba(255, 255, 255, 0.2);
        }
        .lightbox-nav {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          background: rgba(255, 255, 255, 0.08);
          border: none;
          color: #FFFFFF;
          width: 54px;
          height: 54px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s;
        }
        .lightbox-nav:hover {
          background: #0E7C86;
        }
        .lightbox-nav.prev { left: 24px; }
        .lightbox-nav.next { right: 24px; }
        .lightbox-title {
          position: absolute;
          bottom: 24px;
          color: #FFFFFF;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-weight: 600;
          font-size: 1.1rem;
        }

        @media (max-width: 900px) {
          .gallery-grid-layout {
            grid-template-columns: repeat(2, 1fr);
            grid-template-rows: auto;
          }
          .gallery-card-item {
            height: 180px;
          }
          .gallery-card-item.large-item {
            grid-column: span 2;
            grid-row: span 1;
            height: 240px;
          }
        }
        @media (max-width: 500px) {
          .gallery-grid-layout {
            grid-template-columns: 1fr;
          }
          .gallery-card-item.large-item {
            grid-column: span 1;
            height: 180px;
          }
        }
      `}</style>
    </section>
  )
}
