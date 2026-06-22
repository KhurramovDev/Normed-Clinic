import React, { useState, useEffect } from 'react'
import { Menu, X, ShieldAlert } from 'lucide-react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { label: 'Bosh sahifa', href: '#' },
    { label: 'Xizmatlar', href: '#services' },
    { label: 'Shifokorlar', href: '#doctors' },
    { label: 'Klinika xaritasi', href: '#tour' },
    { label: 'Nega aynan biz?', href: '#whyus' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Aloqa', href: '#contacts' }
  ]

  const handleLinkClick = (e, href) => {
    e.preventDefault()
    setMobileOpen(false)
    const element = document.querySelector(href === '#' ? 'body' : href)
    if (element) {
      const topOffset = 80
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - topOffset
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })
    }
  }

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        {/* Brand / Logo */}
        <a href="#" className="nav-logo" onClick={(e) => handleLinkClick(e, '#')}>
          <span className="logo-text">normed<span className="logo-plus">+</span></span>
          <span className="logo-sub">Tibbiyot Markazi</span>
        </a>

        {/* Links (Desktop) */}
        <ul className={`nav-links ${mobileOpen ? 'open' : ''}`}>
          {navLinks.map((link) => (
            <li key={link.label}>
              <a 
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
              >
                {link.label}
              </a>
            </li>
          ))}
          {/* Mobile Only CTA */}
          <li className="mobile-cta-item">
            <a 
              href="#appointment" 
              className="nav-cta"
              onClick={(e) => handleLinkClick(e, '#appointment')}
            >
              📅 Yozilish
            </a>
          </li>

        </ul>

        {/* Action Button (Desktop) */}
        <div className="nav-actions">
          <a 
            href="#appointment" 
            className="nav-cta"
            onClick={(e) => handleLinkClick(e, '#appointment')}
          >
            📅 Yozilish
          </a>
        </div>

        {/* Burger Button (Mobile) */}
        <button 
          className="burger" 
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menuni ochish"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Styled inline for quick integration of navbar specifics without polluting global */}
      <style>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          padding: 20px 0;
          background: rgba(255, 255, 255, 0.4);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(14, 124, 134, 0.05);
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .navbar.scrolled {
          padding: 12px 0;
          background: rgba(255, 255, 255, 0.85);
          box-shadow: 0 4px 30px rgba(14, 124, 134, 0.05);
          border-bottom-color: rgba(14, 124, 134, 0.12);
        }
        .nav-container {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .nav-logo {
          text-decoration: none;
          display: flex;
          flex-direction: column;
        }
        .logo-text {
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 1.6rem;
          font-weight: 800;
          color: #0B1E21;
          letter-spacing: -1px;
          line-height: 1;
        }
        .logo-plus {
          color: #0E7C86;
        }
        .logo-sub {
          font-size: 0.65rem;
          color: #4A6064;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          margin-top: 2px;
          font-weight: 600;
        }
        .nav-links {
          display: flex;
          gap: 28px;
          list-style: none;
        }
        .nav-links a {
          text-decoration: none;
          color: #4A6064;
          font-size: 0.92rem;
          font-weight: 500;
          transition: all 0.3s ease;
          position: relative;
          padding-bottom: 4px;
        }
        .nav-links a::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: #0E7C86;
          transform: scaleX(0);
          transition: transform 0.3s ease;
          border-radius: 2px;
        }
        .nav-links a:hover {
          color: #0E7C86;
        }
        .nav-links a:hover::after {
          transform: scaleX(1);
        }
        .nav-actions {
          display: flex;
          align-items: center;
          gap: 20px;
        }
        .nav-admin-link {
          text-decoration: none;
          color: #4A6064;
          font-size: 0.9rem;
          font-weight: 600;
          transition: all 0.3s;
        }
        .nav-admin-link:hover {
          color: #0E7C86;
        }
        .nav-cta {
          text-decoration: none;
          background: #F2A33D;
          color: #fff;
          padding: 10px 24px;
          border-radius: 50px;
          font-size: 0.88rem;
          font-weight: 700;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(242, 163, 61, 0.3);
          border: none;
          cursor: pointer;
        }
        .nav-cta:hover {
          background: #D9892A;
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(242, 163, 61, 0.4);
        }
        .burger {
          display: none;
          background: none;
          border: none;
          cursor: pointer;
          color: #0B1E21;
        }
        .mobile-cta-item {
          display: none;
        }

        @media (max-width: 1024px) {
          .nav-links {
            display: none;
            flex-direction: column;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: rgba(255, 255, 255, 0.96);
            backdrop-filter: blur(25px);
            border-bottom: 1px solid rgba(14, 124, 134, 0.08);
            padding: 32px 24px;
            gap: 20px;
            box-shadow: 0 10px 30px rgba(14, 124, 134, 0.05);
            text-align: center;
          }
          .nav-links.open {
            display: flex;
          }
          .nav-links a {
            font-size: 1.1rem;
            display: block;
          }
          .burger {
            display: block;
          }
          .nav-actions {
            display: none;
          }
          .mobile-cta-item {
            display: block;
            margin-top: 10px;
          }
          .mobile-cta-item .nav-cta {
            display: inline-block;
            width: 100%;
            padding: 12px;
          }
          .mobile-cta-item .nav-admin-link {
            display: block;
            margin-top: 10px;
            font-size: 1.05rem;
          }
        }
      `}</style>
    </nav>
  )
}
