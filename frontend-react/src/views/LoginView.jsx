import React, { useState } from 'react'
import { Eye, EyeOff, Lock, User, ArrowLeft } from 'lucide-react'
import axios from 'axios'

export default function LoginView() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!username || !password) {
      setError("Iltimos, barcha maydonlarni to'ldiring")
      return
    }

    setLoading(true)
    setError('')
    try {
      const response = await axios.post('http://localhost:8080/api/auth/login', {
        username,
        password
      })
      const { token, fullName, role } = response.data
      
      // Save details to localStorage
      localStorage.setItem('normed_token', token)
      localStorage.setItem('normed_user', JSON.stringify({ fullName, role, username }))
      
      // Redirect to admin panel
      window.location.href = '/admin'
    } catch (err) {
      console.error('Login error:', err)
      if (err.response?.status === 401 || err.response?.status === 403) {
        setError("Login yoki parol noto'g'ri!")
      } else {
        setError("Tizimga ulanishda xatolik yuz berdi")
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-page-container">
      {/* Back to Home Button */}
      <a href="/" className="btn-back-home glass-panel">
        <ArrowLeft size={16} /> Bosh sahifa
      </a>

      <div className="login-card-wrapper glass-panel">
        <div className="login-header">
          <span className="logo-text">normed<span className="logo-plus">+</span></span>
          <p className="admin-subtitle">Admin Panelga Kirish</p>
        </div>

        {error && (
          <div className="login-error-alert">
            <span>⚠️ {error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label><User size={14} /> Foydalanuvchi nomi</label>
            <input
              type="text"
              placeholder="Foydalanuvchi nomi"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="form-group password-group">
            <label><Lock size={14} /> Maxfiy parol</label>
            <div className="password-input-wrapper">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Parolni kiriting"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button 
                type="button" 
                className="btn-toggle-eye"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <button type="submit" disabled={loading} className="btn-premium btn-login-submit">
            {loading ? '⏳ Kirilmoqda...' : '🔒 Tizimga kirish'}
          </button>
        </form>
      </div>

      <style>{`
        .login-page-container {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          background: radial-gradient(circle at 10% 20%, rgba(0, 229, 255, 0.05) 0%, rgba(14, 124, 134, 0.02) 40%, #FFFFFF 100%);
          padding: 24px;
        }
        .btn-back-home {
          position: absolute;
          top: 32px;
          left: 32px;
          display: flex;
          align-items: center;
          gap: 8px;
          text-decoration: none;
          color: #4A6064;
          font-weight: 600;
          font-size: 0.88rem;
          padding: 10px 20px;
          border-radius: 50px;
        }
        .btn-back-home:hover {
          color: #0E7C86;
        }
        .login-card-wrapper {
          width: 100%;
          max-width: 420px;
          padding: 44px 36px;
          box-shadow: 0 20px 60px rgba(14, 124, 134, 0.1);
        }
        .login-header {
          text-align: center;
          margin-bottom: 32px;
        }
        .admin-subtitle {
          font-size: 0.82rem;
          color: #4A6064;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          margin-top: 6px;
        }
        .login-error-alert {
          background: rgba(255, 82, 82, 0.08);
          border: 1px solid rgba(255, 82, 82, 0.2);
          border-radius: 10px;
          padding: 12px 16px;
          color: #FF5252;
          font-size: 0.85rem;
          font-weight: 600;
          margin-bottom: 24px;
        }
        .login-form .form-group {
          margin-bottom: 20px;
          display: flex;
          flex-direction: column;
        }
        .login-form label {
          font-size: 0.85rem;
          font-weight: 600;
          color: #0B1E21;
          margin-bottom: 8px;
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .login-form input {
          background: rgba(255, 255, 255, 0.65);
          border: 1px solid rgba(14, 124, 134, 0.15);
          border-radius: 10px;
          padding: 12px 16px;
          outline: none;
          font-size: 0.95rem;
          color: #0B1E21;
          transition: all 0.3s;
        }
        .login-form input:focus {
          border-color: #0E7C86;
          background: #FFFFFF;
          box-shadow: 0 0 0 3px rgba(14, 124, 134, 0.06);
        }
        .password-input-wrapper {
          position: relative;
          display: flex;
        }
        .password-input-wrapper input {
          width: 100%;
          padding-right: 48px;
        }
        .btn-toggle-eye {
          position: absolute;
          right: 14px;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          cursor: pointer;
          color: #8AA4A8;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .btn-toggle-eye:hover {
          color: #0E7C86;
        }
        .btn-login-submit {
          width: 100%;
          justify-content: center;
          padding: 14px;
          margin-top: 10px;
        }
      `}</style>
    </div>
  )
}
