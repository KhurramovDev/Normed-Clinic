import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { 
  Users, Calendar, CheckCircle2, Phone, LogOut, RefreshCw, 
  Trash2, Plus, Edit, PlusCircle, Check, X, ShieldAlert, BarChart3
} from 'lucide-react'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'

export default function AdminView() {
  const [activeTab, setActiveTab] = useState('appointments') // appointments | doctors | analytics
  const [appointments, setAppointments] = useState([])
  const [doctors, setDoctors] = useState([])
  const [loading, setLoading] = useState(false)
  const [token, setToken] = useState('')
  const [user, setUser] = useState(null)
  const [filterStatus, setFilterStatus] = useState('ALL') // ALL | NEW | CALLED | DONE

  // Doctor Form Modal State
  const [showDocModal, setShowDocModal] = useState(false)
  const [editingDocId, setEditingDocId] = useState(null)
  const [docForm, setDocForm] = useState({
    fullName: '',
    specialty: '',
    phone: '',
    bio: '',
    imageUrl: '',
    workDays: 'Dushanba - Shanba',
    workHours: '08:00 - 17:00',
    active: true,
    sortOrder: 1
  })

  // Protect route & check session on mount
  useEffect(() => {
    const savedToken = localStorage.getItem('normed_token')
    const savedUser = localStorage.getItem('normed_user')
    if (!savedToken) {
      window.location.href = '/login'
      return
    }
    setToken(savedToken)
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
  }, [])

  // Fetch Data (Appointments & Doctors)
  const fetchData = async () => {
    const savedToken = localStorage.getItem('normed_token')
    if (!savedToken) return

    setLoading(true)
    const config = {
      headers: { Authorization: `Bearer ${savedToken}` }
    }

    try {
      // Get appointments
      const apptsRes = await axios.get('http://localhost:8080/api/appointments', config)
      setAppointments(apptsRes.data)

      // Get doctors (all of them, active & inactive)
      const docsRes = await axios.get('http://localhost:8080/api/doctors?all=true', config)
      setDoctors(docsRes.data)
    } catch (err) {
      console.error('Ma\'lumotlarni yuklashda xatolik:', err)
      if (err.response?.status === 401 || err.response?.status === 403) {
        // Logout if token expired
        handleLogout()
      }
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const savedToken = localStorage.getItem('normed_token')
    if (savedToken) {
      fetchData()
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('normed_token')
    localStorage.removeItem('normed_user')
    window.location.href = '/login'
  }

  // Appointment Actions
  const handleUpdateStatus = async (id, status) => {
    const config = { headers: { Authorization: `Bearer ${token}` } }
    try {
      await axios.put(`http://localhost:8080/api/appointments/${id}/status`, { status }, config)
      fetchData() // Refresh
    } catch (err) {
      console.error('Status yangilashda xatolik:', err)
    }
  }

  const handleDeleteAppointment = async (id) => {
    if (!window.confirm("Arizani ro'yxatdan butkul o'chirmoqchimisiz?")) return
    const config = { headers: { Authorization: `Bearer ${token}` } }
    try {
      await axios.delete(`http://localhost:8080/api/appointments/${id}`, config)
      fetchData()
    } catch (err) {
      console.error('Arizani o\'chirishda xatolik:', err)
    }
  }

  // Doctor CRUD Actions
  const handleOpenDocModal = (doc = null) => {
    if (doc) {
      setEditingDocId(doc.id)
      setDocForm({
        fullName: doc.fullName || '',
        specialty: doc.specialty || '',
        phone: doc.phone || '',
        bio: doc.bio || '',
        imageUrl: doc.imageUrl || '',
        workDays: doc.workDays || 'Dushanba - Shanba',
        workHours: doc.workHours || '08:00 - 17:00',
        active: doc.active !== undefined ? doc.active : true,
        sortOrder: doc.sortOrder || 1
      })
    } else {
      setEditingDocId(null)
      setDocForm({
        fullName: '',
        specialty: '',
        phone: '',
        bio: '',
        imageUrl: '',
        workDays: 'Dushanba - Shanba',
        workHours: '08:00 - 17:00',
        active: true,
        sortOrder: doctors.length + 1
      })
    }
    setShowDocModal(true)
  }

  const handleDocSubmit = async (e) => {
    e.preventDefault()
    const config = { headers: { Authorization: `Bearer ${token}` } }

    try {
      if (editingDocId) {
        // Edit existing doctor
        await axios.put(`http://localhost:8080/api/doctors/${editingDocId}`, docForm, config)
      } else {
        // Add new doctor
        await axios.post('http://localhost:8080/api/doctors', docForm, config)
      }
      setShowDocModal(false)
      fetchData()
    } catch (err) {
      console.error('Shifokorni saqlashda xatolik:', err)
      alert("Xatolik yuz berdi. Iltimos shifokor ma'lumotlarini tekshiring.")
    }
  }

  const handleDeleteDoctor = async (id) => {
    if (!window.confirm("Shifokorni butkul o'chirmoqchimisiz?")) return
    const config = { headers: { Authorization: `Bearer ${token}` } }
    try {
      await axios.delete(`http://localhost:8080/api/doctors/${id}`, config)
      fetchData()
    } catch (err) {
      console.error('Shifokorni o\'chirishda xatolik:', err)
    }
  }

  // Analytics Helpers
  const getAnalyticsData = () => {
    // Generate analytics based on real appointments count for charting
    // We group by status and specialty
    const specialtyCounts = {}
    appointments.forEach(app => {
      const spec = app.specialty || 'Boshqa'
      specialtyCounts[spec] = (specialtyCounts[spec] || 0) + 1
    })

    const data = Object.keys(specialtyCounts).map(spec => ({
      name: spec.split(' ')[0], // short name
      Arizalar: specialtyCounts[spec]
    }))

    // Fallback data if appointments are empty
    if (data.length === 0) {
      return [
        { name: 'Kardio', Arizalar: 4 },
        { name: 'Nevro', Arizalar: 6 },
        { name: 'Uro', Arizalar: 3 },
        { name: 'Ginek', Arizalar: 5 },
        { name: 'LOR', Arizalar: 2 }
      ]
    }
    return data
  }

  // Filtered Appointments
  const filteredAppointments = appointments.filter(app => {
    if (filterStatus === 'ALL') return true
    return app.status === filterStatus
  })

  // Stat calculations
  const totalAppts = appointments.length
  const newAppts = appointments.filter(a => a.status === 'NEW').length
  const calledAppts = appointments.filter(a => a.status === 'CALLED').length
  const completedAppts = appointments.filter(a => a.status === 'DONE').length

  return (
    <div className="admin-dashboard-page">
      {/* Header bar */}
      <header className="admin-dash-header glass-panel">
        <div className="header-left">
          <span className="logo-text">normed<span className="logo-plus">+</span></span>
          <span className="admin-badge-label">Secure Admin Console</span>
        </div>
        <div className="header-right">
          <span className="user-fullname">👤 {user?.fullName || 'Administrator'}</span>
          <button onClick={handleLogout} className="btn-logout">
            <LogOut size={16} /> Chiqish
          </button>
        </div>
      </header>

      <div className="admin-dash-container">
        {/* Statistics Metric Cards */}
        <div className="metrics-row-cards">
          <div className="metric-card glass-panel">
            <span className="metric-num text-gradient-cyan">{totalAppts}</span>
            <span className="metric-label">Jami Arizalar</span>
          </div>
          <div className="metric-card glass-panel">
            <span className="metric-num" style={{ color: '#0E7C86' }}>{newAppts}</span>
            <span className="metric-label">Yangi (Kutilmoqda)</span>
          </div>
          <div className="metric-card glass-panel">
            <span className="metric-num" style={{ color: '#F2A33D' }}>{calledAppts}</span>
            <span className="metric-label">Bog'lanildi / Jarayonda</span>
          </div>
          <div className="metric-card glass-panel">
            <span className="metric-num" style={{ color: '#2BB3A3' }}>{doctors.length}</span>
            <span className="metric-label">Jami Shifokorlar</span>
          </div>
        </div>

        {/* Tab Controls */}
        <div className="dashboard-tabs-bar">
          <button 
            className={`tab-btn ${activeTab === 'appointments' ? 'active' : ''}`}
            onClick={() => setActiveTab('appointments')}
          >
            <Calendar size={16} /> Arizalar Navbati
          </button>
          <button 
            className={`tab-btn ${activeTab === 'doctors' ? 'active' : ''}`}
            onClick={() => setActiveTab('doctors')}
          >
            <Users size={16} /> Shifokorlar CRUD
          </button>
          <button 
            className={`tab-btn ${activeTab === 'analytics' ? 'active' : ''}`}
            onClick={() => setActiveTab('analytics')}
          >
            <BarChart3 size={16} /> Analitika & Grafik
          </button>

          <button onClick={fetchData} disabled={loading} className="btn-refresh glass-panel">
            <RefreshCw size={14} className={loading ? 'spin' : ''} /> Yangilash
          </button>
        </div>

        {/* Tab 1: Appointments List */}
        {activeTab === 'appointments' && (
          <div className="appointments-tab-content glass-panel">
            <div className="filter-controls-row">
              <button className={`filter-btn ${filterStatus === 'ALL' ? 'active' : ''}`} onClick={() => setFilterStatus('ALL')}>Barchasi ({totalAppts})</button>
              <button className={`filter-btn ${filterStatus === 'NEW' ? 'active' : ''}`} onClick={() => setFilterStatus('NEW')}>Yangi ({newAppts})</button>
              <button className={`filter-btn ${filterStatus === 'CALLED' ? 'active' : ''}`} onClick={() => setFilterStatus('CALLED')}>Qo'ng'iroq qilingan ({calledAppts})</button>
              <button className={`filter-btn ${filterStatus === 'DONE' ? 'active' : ''}`} onClick={() => setFilterStatus('DONE')}>Bajarildi ({completedAppts})</button>
            </div>

            <div className="table-responsive-wrapper">
              <table className="admin-data-table">
                <thead>
                  <tr>
                    <th>Bemor ismi</th>
                    <th>Telefon raqam</th>
                    <th>Mutaxassislik / Izoh</th>
                    <th>Holat</th>
                    <th>Sana</th>
                    <th>Amallar</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredAppointments.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="empty-row-text">Hozircha arizalar topilmadi.</td>
                    </tr>
                  ) : (
                    filteredAppointments.map((app) => (
                      <tr key={app.id} className={`status-row-${app.status?.toLowerCase()}`}>
                        <td className="bold-text">{app.fullName}</td>
                        <td>
                          <a href={`tel:${app.phone}`} className="phone-table-link">{app.phone}</a>
                        </td>
                        <td className="desc-cell">
                          <span className="table-spec-tag">{app.specialty}</span>
                          <p className="table-comment-text">{app.message || '— Izoh qoldirilmagan —'}</p>
                        </td>
                        <td>
                          <span className={`status-badge badge-${app.status?.toLowerCase()}`}>
                            {app.status === 'NEW' ? 'Yangi' : app.status === 'CALLED' ? 'Bog\'lanildi' : 'Bajarildi'}
                          </span>
                        </td>
                        <td className="sana-text">{new Date(app.createdAt).toLocaleDateString()}</td>
                        <td className="actions-cell">
                          {app.status === 'NEW' && (
                            <button 
                              onClick={() => handleUpdateStatus(app.id, 'CALLED')} 
                              className="btn-action-done called" 
                              title="Qo'ng'iroq qilindi holatiga o'tkazish"
                            >
                              📞 Bog'lanish
                            </button>
                          )}
                          {app.status !== 'DONE' && (
                            <button 
                              onClick={() => handleUpdateStatus(app.id, 'DONE')} 
                              className="btn-action-done check" 
                              title="Bajarildi deb belgilash"
                            >
                              <Check size={14} /> Bajarildi
                            </button>
                          )}
                          <button 
                            onClick={() => handleDeleteAppointment(app.id)} 
                            className="btn-action-delete"
                            title="O'chirish"
                          >
                            <Trash2 size={14} />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 2: Doctors Management (CRUD) */}
        {activeTab === 'doctors' && (
          <div className="doctors-tab-content glass-panel">
            <div className="doctors-tab-header">
              <h3>Shifokorlar Ma'lumotlar Bazasi</h3>
              <button onClick={() => handleOpenDocModal()} className="btn-premium">
                <Plus size={16} /> Yangi shifokor qo'shish
              </button>
            </div>

            <div className="table-responsive-wrapper">
              <table className="admin-data-table">
                <thead>
                  <tr>
                    <th>Shifokor</th>
                    <th>Mutaxassislik</th>
                    <th>Telefon</th>
                    <th>Ish vaqti / Kunlari</th>
                    <th>Faollik</th>
                    <th>Amallar</th>
                  </tr>
                </thead>
                <tbody>
                  {doctors.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="empty-row-text">Hech qanday shifokor qo'shilmagan.</td>
                    </tr>
                  ) : (
                    doctors.map((doc) => (
                      <tr key={doc.id}>
                        <td className="bold-text">
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <img 
                              src={doc.imageUrl || 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=300&auto=format&fit=crop'} 
                              alt={doc.fullName} 
                              style={{ width: '36px', height: '36px', borderRadius: '50%', objectFit: 'cover' }}
                            />
                            <span>{doc.fullName}</span>
                          </div>
                        </td>
                        <td><span className="table-spec-tag">{doc.specialty}</span></td>
                        <td>{doc.phone || '—'}</td>
                        <td>
                          <span style={{ fontSize: '0.8rem', display: 'block' }}>{doc.workDays}</span>
                          <span style={{ fontSize: '0.75rem', color: '#8AA4A8' }}>{doc.workHours}</span>
                        </td>
                        <td>
                          <span className={`status-badge ${doc.active ? 'badge-done' : 'badge-new'}`}>
                            {doc.active ? 'Faol' : 'Faol emas'}
                          </span>
                        </td>
                        <td className="actions-cell">
                          <button onClick={() => handleOpenDocModal(doc)} className="btn-action-edit">
                            <Edit size={14} />
                          </button>
                          <button onClick={() => handleDeleteDoctor(doc.id)} className="btn-action-delete">
                            <Trash2 size={14} />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 3: Analytics */}
        {activeTab === 'analytics' && (
          <div className="analytics-tab-content glass-panel">
            <h3>Klinika Arizalar Statistikasi</h3>
            <p className="analytics-subtitle">Yo'nalishlar bo'yicha kelib tushgan arizalar analitikasi</p>

            <div className="charts-grid-layout">
              {/* Recharts Area Chart */}
              <div className="chart-wrapper glass-panel">
                <h4>Arizalar Taqsiboti (Grafik)</h4>
                <div style={{ width: '100%', height: '300px' }}>
                  <ResponsiveContainer>
                    <AreaChart data={getAnalyticsData()} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorArizalar" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#0E7C86" stopOpacity={0.8}/>
                          <stop offset="95%" stopColor="#0E7C86" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                      <XAxis dataKey="name" stroke="#8AA4A8" />
                      <YAxis stroke="#8AA4A8" allowDecimals={false} />
                      <Tooltip contentStyle={{ background: 'rgba(255, 255, 255, 0.95)', border: '1px solid rgba(14, 124, 134, 0.1)', borderRadius: '12px' }} />
                      <Area type="monotone" dataKey="Arizalar" stroke="#0E7C86" fillOpacity={1} fill="url(#colorArizalar)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Recharts Bar Chart */}
              <div className="chart-wrapper glass-panel">
                <h4>Hajm solishtiruvi (Bar)</h4>
                <div style={{ width: '100%', height: '300px' }}>
                  <ResponsiveContainer>
                    <BarChart data={getAnalyticsData()}>
                      <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                      <XAxis dataKey="name" stroke="#8AA4A8" />
                      <YAxis stroke="#8AA4A8" allowDecimals={false} />
                      <Tooltip contentStyle={{ background: 'rgba(255, 255, 255, 0.95)', border: '1px solid rgba(14, 124, 134, 0.1)', borderRadius: '12px' }} />
                      <Bar dataKey="Arizalar" fill="#2BB3A3" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Doctor CRUD Modal Form */}
      {showDocModal && (
        <div className="success-modal-overlay" onClick={() => setShowDocModal(false)}>
          <div className="doc-modal-content glass-panel" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header-row">
              <h3>{editingDocId ? 'Tahrirlash' : 'Yangi Shifokor Qo\'shish'}</h3>
              <button className="btn-close-modal" onClick={() => setShowDocModal(false)}>
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleDocSubmit} className="doc-modal-form">
              <div className="form-grid-modal">
                <div className="form-group">
                  <label>To'liq ismi-sharifi *</label>
                  <input
                    type="text"
                    value={docForm.fullName}
                    onChange={(e) => setDocForm({ ...docForm, fullName: e.target.value })}
                    required
                    placeholder="Masalan: Rustam O'ktamov"
                  />
                </div>
                <div className="form-group">
                  <label>Mutaxassisligi (Kardiolog va h.k.) *</label>
                  <input
                    type="text"
                    value={docForm.specialty}
                    onChange={(e) => setDocForm({ ...docForm, specialty: e.target.value })}
                    required
                    placeholder="Masalan: Kardiologiya"
                  />
                </div>
                <div className="form-group">
                  <label>Telefon raqami</label>
                  <input
                    type="text"
                    value={docForm.phone}
                    onChange={(e) => setDocForm({ ...docForm, phone: e.target.value })}
                    placeholder="Telefon raqam"
                  />
                </div>
                <div className="form-group">
                  <label>Ish kunlari *</label>
                  <input
                    type="text"
                    value={docForm.workDays}
                    onChange={(e) => setDocForm({ ...docForm, workDays: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Ish vaqtlari *</label>
                  <input
                    type="text"
                    value={docForm.workHours}
                    onChange={(e) => setDocForm({ ...docForm, workHours: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Rasm URL manzili</label>
                  <input
                    type="text"
                    value={docForm.imageUrl}
                    onChange={(e) => setDocForm({ ...docForm, imageUrl: e.target.value })}
                    placeholder="Rasm havolasi"
                  />
                </div>
                <div className="form-group span-2">
                  <label>Qisqacha biografiyasi (Tarjimai hol)</label>
                  <textarea
                    value={docForm.bio}
                    onChange={(e) => setDocForm({ ...docForm, bio: e.target.value })}
                    rows={3}
                    placeholder="Shifokor haqida qisqacha ma'lumot..."
                  />
                </div>
                <div className="form-group check-group">
                  <label className="checkbox-label-wrap">
                    <input
                      type="checkbox"
                      checked={docForm.active}
                      onChange={(e) => setDocForm({ ...docForm, active: e.target.checked })}
                    />
                    <span>Shifokor faol (Saytda ko'rsatilsin)</span>
                  </label>
                </div>
                <div className="form-group">
                  <label>Tartib tartibi (Sort Order)</label>
                  <input
                    type="number"
                    value={docForm.sortOrder}
                    onChange={(e) => setDocForm({ ...docForm, sortOrder: parseInt(e.target.value) || 1 })}
                  />
                </div>
              </div>

              <div className="form-modal-footer">
                <button type="button" className="btn-secondary-glass" onClick={() => setShowDocModal(false)}>
                  Bekor qilish
                </button>
                <button type="submit" className="btn-premium">
                  Saqlash
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <style>{`
        .admin-dashboard-page {
          min-height: 100vh;
          background: #F8FBFB;
          background-image: radial-gradient(circle at 80% 20%, rgba(0, 229, 255, 0.03) 0%, rgba(14, 124, 134, 0.01) 40%, #F8FBFB 100%);
          padding: 24px;
          font-family: 'Inter', sans-serif;
        }
        .admin-dash-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 32px;
          border-radius: 16px;
          margin-bottom: 24px;
          background: rgba(255, 255, 255, 0.85);
        }
        .admin-badge-label {
          background: rgba(14, 124, 134, 0.06);
          border: 1px solid rgba(14, 124, 134, 0.15);
          color: #0E7C86;
          font-size: 0.72rem;
          font-weight: 700;
          padding: 4px 12px;
          border-radius: 50px;
          margin-left: 14px;
        }
        .header-right {
          display: flex;
          align-items: center;
          gap: 24px;
        }
        .user-fullname {
          font-size: 0.9rem;
          font-weight: 600;
          color: #0B1E21;
        }
        .btn-logout {
          background: none;
          border: 1px solid rgba(255, 82, 82, 0.2);
          color: #FF5252;
          padding: 8px 18px;
          border-radius: 50px;
          font-size: 0.82rem;
          font-weight: 700;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 6px;
          transition: all 0.3s;
        }
        .btn-logout:hover {
          background: rgba(255, 82, 82, 0.05);
          border-color: #FF5252;
        }
        
        .admin-dash-container {
          max-width: 1280px;
          margin: 0 auto;
        }
        .metrics-row-cards {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
          margin-bottom: 24px;
        }
        .metric-card {
          padding: 24px;
          border-radius: 18px;
          text-align: center;
          background: rgba(255, 255, 255, 0.75);
        }
        .metric-num {
          font-size: 2.2rem;
          font-weight: 800;
          font-family: 'Plus Jakarta Sans', sans-serif;
          display: block;
          line-height: 1.1;
        }
        .metric-label {
          font-size: 0.78rem;
          color: #4A6064;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-top: 6px;
          display: block;
        }

        /* Tabs bar */
        .dashboard-tabs-bar {
          display: flex;
          gap: 10px;
          margin-bottom: 20px;
          align-items: center;
          flex-wrap: wrap;
        }
        .tab-btn {
          background: rgba(255, 255, 255, 0.65);
          border: 1px solid rgba(14, 124, 134, 0.08);
          color: #4A6064;
          padding: 10px 20px;
          border-radius: 50px;
          font-weight: 600;
          font-size: 0.88rem;
          cursor: pointer;
          transition: all 0.3s;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .tab-btn:hover {
          background: rgba(255, 255, 255, 0.85);
          border-color: rgba(14, 124, 134, 0.15);
        }
        .tab-btn.active {
          background: #0E7C86;
          color: #FFFFFF;
          border-color: #0E7C86;
          box-shadow: 0 4px 12px rgba(14, 124, 134, 0.25);
        }
        .btn-refresh {
          margin-left: auto;
          background: rgba(255, 255, 255, 0.65);
          border: 1px solid rgba(14, 124, 134, 0.08);
          padding: 10px 20px;
          border-radius: 50px;
          font-size: 0.82rem;
          font-weight: 600;
          cursor: pointer;
          color: #4A6064;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .btn-refresh:hover {
          background: #FFFFFF;
        }
        .spin {
          animation: spinAnim 1s linear infinite;
        }
        
        /* Appointments tab */
        .appointments-tab-content, .doctors-tab-content, .analytics-tab-content {
          padding: 32px;
          border-radius: 20px;
          background: rgba(255, 255, 255, 0.8);
        }
        .filter-controls-row {
          display: flex;
          gap: 10px;
          margin-bottom: 24px;
          flex-wrap: wrap;
        }
        .filter-btn {
          background: rgba(255, 255, 255, 0.5);
          border: 1px solid rgba(14, 124, 134, 0.1);
          color: #4A6064;
          padding: 8px 16px;
          border-radius: 50px;
          font-size: 0.82rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s;
        }
        .filter-btn:hover, .filter-btn.active {
          background: rgba(14, 124, 134, 0.05);
          border-color: #0E7C86;
          color: #0E7C86;
        }
        
        /* Table Styles */
        .table-responsive-wrapper {
          overflow-x: auto;
          border-radius: 12px;
          border: 1px solid rgba(14, 124, 134, 0.08);
        }
        .admin-data-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
          font-size: 0.9rem;
        }
        .admin-data-table th {
          background: rgba(14, 124, 134, 0.03);
          padding: 14px 18px;
          font-weight: 700;
          color: #4A6064;
          text-transform: uppercase;
          font-size: 0.75rem;
          letter-spacing: 0.5px;
          border-bottom: 1px solid rgba(14, 124, 134, 0.08);
        }
        .admin-data-table td {
          padding: 16px 18px;
          border-bottom: 1px solid rgba(14, 124, 134, 0.04);
          color: #0B1E21;
        }
        .admin-data-table tr:last-child td {
          border-bottom: none;
        }
        .admin-data-table tr:hover td {
          background: rgba(14, 124, 134, 0.01);
        }
        .bold-text {
          font-weight: 700;
        }
        .phone-table-link {
          color: #0E7C86;
          text-decoration: none;
          font-weight: 600;
        }
        .table-spec-tag {
          background: rgba(14, 124, 134, 0.05);
          color: #0E7C86;
          font-size: 0.72rem;
          font-weight: 700;
          padding: 4px 10px;
          border-radius: 50px;
          display: inline-block;
          margin-bottom: 4px;
        }
        .table-comment-text {
          font-size: 0.8rem;
          color: #4A6064;
          max-width: 250px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        
        /* Status badges */
        .status-badge {
          display: inline-flex;
          align-items: center;
          font-size: 0.72rem;
          font-weight: 700;
          padding: 4px 12px;
          border-radius: 50px;
        }
        .badge-new {
          background: rgba(14, 124, 134, 0.08);
          color: #0E7C86;
        }
        .badge-called {
          background: rgba(242, 163, 61, 0.08);
          color: #F2A33D;
        }
        .badge-done {
          background: rgba(43, 179, 163, 0.08);
          color: #2BB3A3;
        }

        /* Row styling based on status */
        .status-row-new td {
          border-left: 3px solid #0E7C86;
        }
        .status-row-called td {
          border-left: 3px solid #F2A33D;
        }
        .status-row-done td {
          border-left: 3px solid #2BB3A3;
        }
        
        .actions-cell {
          display: flex;
          gap: 6px;
        }
        .btn-action-done {
          border: none;
          background: #2BB3A3;
          color: #FFFFFF;
          padding: 6px 12px;
          border-radius: 6px;
          font-size: 0.75rem;
          font-weight: 700;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 4px;
          transition: all 0.3s;
        }
        .btn-action-done.called {
          background: #F2A33D;
        }
        .btn-action-done:hover {
          opacity: 0.9;
        }
        .btn-action-delete {
          border: 1px solid rgba(255, 82, 82, 0.2);
          background: none;
          color: #FF5252;
          padding: 6px 10px;
          border-radius: 6px;
          cursor: pointer;
          transition: all 0.3s;
        }
        .btn-action-delete:hover {
          background: rgba(255, 82, 82, 0.05);
        }
        .btn-action-edit {
          border: 1px solid rgba(14, 124, 134, 0.2);
          background: none;
          color: #0E7C86;
          padding: 6px 10px;
          border-radius: 6px;
          cursor: pointer;
          transition: all 0.3s;
        }
        .btn-action-edit:hover {
          background: rgba(14, 124, 134, 0.05);
        }

        /* Doctor CRUD Header */
        .doctors-tab-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
        }
        .doctors-tab-header h3 {
          font-size: 1.25rem;
          font-weight: 800;
          color: #0B1E21;
        }

        /* Analytics Tab */
        .analytics-tab-content h3 {
          font-size: 1.25rem;
          font-weight: 800;
          color: #0B1E21;
        }
        .analytics-subtitle {
          font-size: 0.85rem;
          color: #4A6064;
          margin-bottom: 24px;
        }
        .charts-grid-layout {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
        }
        .chart-wrapper {
          padding: 24px;
          border-radius: 18px;
          background: #FFFFFF;
        }
        .chart-wrapper h4 {
          font-size: 0.95rem;
          font-weight: 700;
          color: #0B1E21;
          margin-bottom: 20px;
        }

        /* Modal Styles */
        .modal-header-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
          border-bottom: 1px solid rgba(14, 124, 134, 0.08);
          padding-bottom: 14px;
        }
        .modal-header-row h3 {
          font-size: 1.2rem;
          font-weight: 800;
          color: #0B1E21;
        }
        .btn-close-modal {
          background: none;
          border: none;
          cursor: pointer;
          color: #8AA4A8;
        }
        .btn-close-modal:hover {
          color: #FF5252;
        }
        .doc-modal-content {
          max-width: 620px;
          width: 100%;
          background: #FFFFFF;
          padding: 32px;
          border-radius: 20px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
        }
        .doc-modal-form .form-grid-modal {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }
        .doc-modal-form .form-group {
          margin-bottom: 16px;
        }
        .doc-modal-form .span-2 {
          grid-column: span 2;
        }
        .doc-modal-form label {
          font-size: 0.8rem;
          font-weight: 600;
          color: #0B1E21;
          margin-bottom: 6px;
          display: block;
        }
        .doc-modal-form input,
        .doc-modal-form select,
        .doc-modal-form textarea {
          width: 100%;
          border: 1px solid rgba(14, 124, 134, 0.15);
          border-radius: 8px;
          padding: 10px 14px;
          outline: none;
          font-size: 0.9rem;
          background: rgba(245, 250, 250, 0.5);
        }
        .doc-modal-form input:focus,
        .doc-modal-form select:focus,
        .doc-modal-form textarea:focus {
          border-color: #0E7C86;
          background: #FFFFFF;
        }
        .checkbox-label-wrap {
          display: flex !important;
          align-items: center;
          gap: 8px;
          cursor: pointer;
        }
        .checkbox-label-wrap input {
          width: auto !important;
        }
        .form-modal-footer {
          display: flex;
          justify-content: flex-end;
          gap: 10px;
          margin-top: 24px;
          border-top: 1px solid rgba(14, 124, 134, 0.08);
          padding-top: 18px;
        }

        @keyframes spinAnim {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        @media (max-width: 992px) {
          .metrics-row-cards {
            grid-template-columns: 1fr 1fr;
          }
          .charts-grid-layout {
            grid-template-columns: 1fr;
          }
        }
        @media (max-width: 600px) {
          .metrics-row-cards {
            grid-template-columns: 1fr;
          }
          .doc-modal-form .form-grid-modal {
            grid-template-columns: 1fr;
          }
          .doc-modal-form .span-2 {
            grid-column: span 1;
          }
        }
      `}</style>
    </div>
  )
}
