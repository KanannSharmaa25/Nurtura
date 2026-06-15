import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { fetchProfile, fetchBookings, cancelBooking } from '../services/api'
import './Dashboard.css'

interface Booking {
  _id: string
  hospitalId: string
  hospitalName: string
  roomType: string
  patientName: string
  checkIn: string
  checkOut?: string
  status: string
  type: string
  visitDate?: string
  visitTime?: string
  doctorName?: string
  notes?: string
  createdAt: string
}

interface Toast {
  message: string
  type: 'success' | 'error' | 'info'
}

const PREGNANCY_TIPS = [
  'Stay hydrated — drink 8-10 glasses of water daily for a healthy pregnancy',
  'Gentle walking for 20-30 minutes can boost your mood and reduce back pain',
  'Track your baby\'s movements daily in the third trimester',
  'Eat small, frequent meals to manage heartburn and nausea',
  'Sleep on your left side for optimal blood flow to your baby',
  'Practice Kegel exercises to strengthen pelvic floor muscles',
  'Pack your hospital bag by week 36 — keep it by the door',
  'Take your prenatal vitamins daily, especially folic acid and iron',
  'Attend all your prenatal checkups — early detection matters',
  'Time your contractions: 5-1-1 rule means go to the hospital',
]

const QUICK_EMERGENCY_TIPS = [
  { label: 'Water broke', action: 'Call hospital immediately', icon: '💧', color: 'var(--info)' },
  { label: 'Bleeding', action: 'Call 108 / Go to ER', icon: '🩸', color: 'var(--accent)' },
  { label: 'Fell / Injured', action: 'Get checked immediately', icon: '⚠️', color: 'var(--warning)' },
  { label: 'No movement', action: 'Go to hospital NOW', icon: '👶', color: 'var(--rose)' },
]

export default function Dashboard() {
  const navigate = useNavigate()
  const [profile, setProfile] = useState<any>(null)
  const [bookings, setBookings] = useState<Booking[]>([])
  const [loading, setLoading] = useState(true)
  const [cancelling, setCancelling] = useState<Record<string, boolean>>({})
  const [toast, setToast] = useState<Toast | null>(null)
  const [tipIndex, setTipIndex] = useState(0)

  const showToast = (message: string, type: Toast['type']) => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3500)
  }

  useEffect(() => {
    Promise.all([
      fetchProfile().catch(() => null),
      fetchBookings().catch(() => ({ bookings: [] })),
    ]).then(([profileRes, bookingsRes]) => {
      if (profileRes) setProfile(profileRes.user)
      if (bookingsRes) setBookings(bookingsRes.bookings)
    }).finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setTipIndex(prev => (prev + 1) % PREGNANCY_TIPS.length)
    }, 6000)
    return () => clearInterval(interval)
  }, [])

  const handleCancel = async (id: string) => {
    setCancelling(prev => ({ ...prev, [id]: true }))
    try {
      await cancelBooking(id)
      setBookings(prev => prev.map(b => b._id === id ? { ...b, status: 'cancelled' } : b))
      showToast('Booking cancelled successfully', 'success')
    } catch (err: any) {
      showToast(err.message || 'Failed to cancel booking', 'error')
    } finally {
      setCancelling(prev => ({ ...prev, [id]: false }))
    }
  }

  const bedBookings = bookings.filter(b => b.type === 'booking')
  const visitBookings = bookings.filter(b => b.type === 'visit')
  const uniqueHospitals = new Set(bookings.map(b => b.hospitalId)).size

  const nextVisit = visitBookings
    .filter(v => v.status !== 'cancelled' && v.status !== 'completed' && v.visitDate && new Date(v.visitDate) >= new Date(new Date().toDateString()))
    .sort((a, b) => new Date(a.visitDate!).getTime() - new Date(b.visitDate!).getTime())[0]

  const statusSummary = {
    pending: bookings.filter(b => b.status === 'pending').length,
    confirmed: bookings.filter(b => b.status === 'confirmed').length,
    cancelled: bookings.filter(b => b.status === 'cancelled').length,
    completed: bookings.filter(b => b.status === 'completed').length,
  }

  const totalActive = statusSummary.pending + statusSummary.confirmed

  const profileFields = ['bloodGroup', 'phone', 'medicalConditions', 'insuranceProvider', 'emergencyContact', 'allergies']
  const filledFields = profileFields.filter(f => profile?.[f] && profile[f] !== '')
  const profileProgress = Math.round((filledFields.length / profileFields.length) * 100)

  const statusClass = (status: string) => {
    switch (status) {
      case 'pending': return 'status-pending'
      case 'confirmed': return 'status-confirmed'
      case 'cancelled': return 'status-cancelled'
      case 'completed': return 'status-completed'
      default: return ''
    }
  }

  const roomIcon = (type: string) => {
    switch (type) {
      case 'shared': return '🛏️'
      case 'private': return '🚪'
      case 'deluxe': return '✨'
      default: return '🛏️'
    }
  }

  const formatDate = (d: string) => {
    if (!d) return ''
    return new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
  }

  const recentActivity = [...bookings]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5)

  return (
    <div className="dashboard-page">
      {toast && (
        <div className={`toast toast-${toast.type}`}>
          <span>{toast.message}</span>
          <button className="toast-close" onClick={() => setToast(null)}>&times;</button>
        </div>
      )}

      <nav className="dash-nav">
        <div className="container dash-nav-inner">
          <div className="logo" onClick={() => navigate('/dashboard')} style={{ cursor: 'pointer' }}>
            <span className="logo-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
              </svg>
            </span>
            <span className="logo-text">Nurtura</span>
          </div>
          <div className="dash-nav-links">
            <button className="btn btn-ghost btn-sm dash-nav-btn" onClick={() => navigate('/profile')}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
              </svg>
              Profile
            </button>
            <span className="dash-user">Hi, {profile?.name?.split(' ')[0] || 'Mother'} 👋</span>
            <button className="btn btn-outline btn-sm" onClick={() => { localStorage.clear(); navigate('/') }}>Sign Out</button>
          </div>
        </div>
      </nav>

      <div className="dash-content">
        <div className="container">
          {/* Welcome Banner */}
          <div className="dash-welcome-banner">
            <div className="welcome-text">
              <h1>Welcome back, {profile?.name?.split(' ')[0] || 'Mother'}!</h1>
              <p>Here's your pregnancy care overview</p>
            </div>
            <div className="welcome-decoration">
              <div className="welcome-circle-1" />
              <div className="welcome-circle-2" />
              <div className="welcome-circle-3" />
              <svg className="welcome-heart" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
              </svg>
            </div>
          </div>

          {/* Stats Row */}
          <div className="stats-row">
            <div className="stat-card animate-slide-up delay-1">
              <div className="stat-icon stat-icon-bookings">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                  <polyline points="14 2 14 8 20 8"/>
                  <line x1="16" y1="13" x2="8" y2="13"/>
                  <line x1="16" y1="17" x2="8" y2="17"/>
                </svg>
              </div>
              <div className="stat-info">
                <span className="stat-number">{loading ? '...' : bookings.length}</span>
                <span className="stat-label">Total Bookings</span>
              </div>
              {totalActive > 0 && <span className="stat-badge active">{totalActive} active</span>}
            </div>
            <div className="stat-card animate-slide-up delay-2">
              <div className="stat-icon stat-icon-visits">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                  <line x1="16" y1="2" x2="16" y2="6"/>
                  <line x1="8" y1="2" x2="8" y2="6"/>
                  <line x1="3" y1="10" x2="21" y2="10"/>
                </svg>
              </div>
              <div className="stat-info">
                <span className="stat-number">{loading ? '...' : visitBookings.length}</span>
                <span className="stat-label">Upcoming Visits</span>
              </div>
              {nextVisit && <span className="stat-badge info">Next: {formatDate(nextVisit.visitDate!)}</span>}
            </div>
            <div className="stat-card animate-slide-up delay-3">
              <div className="stat-icon stat-icon-hospitals">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                  <polyline points="9 22 9 12 15 12 15 22"/>
                </svg>
              </div>
              <div className="stat-info">
                <span className="stat-number">{loading ? '...' : uniqueHospitals}</span>
                <span className="stat-label">Hospitals Visited</span>
              </div>
            </div>
            <div className="stat-card animate-slide-up delay-4">
              <div className="stat-icon stat-icon-profile">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
                </svg>
              </div>
              <div className="stat-info">
                <span className="stat-number">{profileProgress}%</span>
                <span className="stat-label">Profile Complete</span>
              </div>
              <div className="stat-micro-bar">
                <div className="stat-micro-fill" style={{ width: `${profileProgress}%` }} />
              </div>
            </div>
          </div>

          {/* Main Two-Column Layout */}
          <div className="dash-grid-2col">
            {/* Left Column */}
            <div className="dash-col-left">
              {/* Quick Actions */}
              <div className="dash-section animate-slide-up delay-1">
                <div className="dash-section-header">
                  <h2>Quick Actions</h2>
                </div>
                <div className="dash-actions">
                  <button className="action-card primary" onClick={() => navigate('/hospitals')}>
                    <div className="action-icon gradient-primary">
                      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                        <polyline points="9 22 9 12 15 12 15 22"/>
                      </svg>
                    </div>
                    <div className="action-text">
                      <h3>Find a Hospital</h3>
                      <p>Search & compare maternity hospitals</p>
                    </div>
                    <svg className="action-arrow" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </button>

                  <button className="action-card secondary" onClick={() => navigate('/hospitals')}>
                    <div className="action-icon gradient-accent">
                      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M2 4v16"/>
                        <path d="M2 8h18a2 2 0 0 1 2 2v10"/>
                        <path d="M2 17h20"/>
                        <path d="M6 8v9"/>
                      </svg>
                    </div>
                    <div className="action-text">
                      <h3>Book a Maternity Bed</h3>
                      <p>Reserve with real-time availability</p>
                    </div>
                    <svg className="action-arrow" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </button>

                  <button className="action-card accent" onClick={() => navigate('/profile')}>
                    <div className="action-icon gradient-warning">
                      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
                      </svg>
                    </div>
                    <div className="action-text">
                      <h3>Update Profile</h3>
                      <p>Keep your medical info up to date</p>
                    </div>
                    <svg className="action-arrow" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </button>
                </div>
              </div>

              {/* Bed Bookings */}
              <div className="dash-section animate-slide-up delay-2">
                <div className="dash-section-header">
                  <h2>Bed Bookings</h2>
                  {bedBookings.length > 0 && (
                    <span className="dash-count">{bedBookings.length} booking{bedBookings.length !== 1 ? 's' : ''}</span>
                  )}
                </div>
                {loading ? (
                  <div className="loading-skeleton"><div className="skeleton-card" style={{ height: 120 }} /><div className="skeleton-card" style={{ height: 120 }} /></div>
                ) : bedBookings.length > 0 ? (
                  <div className="booking-cards">
                    {bedBookings.map((b, i) => (
                      <div
                        key={b._id}
                        className="booking-card fade-in"
                        style={{ animationDelay: `${i * 0.08}s` }}
                        onClick={() => navigate(`/hospitals/${b.hospitalId}`)}
                      >
                        <div className="booking-card-top">
                          <div className="booking-room-icon">{roomIcon(b.roomType)}</div>
                          <div className="booking-card-info">
                            <h3>{b.hospitalName}</h3>
                            <p className="booking-room-type">{b.roomType.charAt(0).toUpperCase() + b.roomType.slice(1)} Room</p>
                            <p className="booking-patient">Patient: {b.patientName}</p>
                          </div>
                          <span className={`booking-status ${statusClass(b.status)}`}>{b.status}</span>
                        </div>
                        <div className="booking-card-dates">
                          <div className="booking-date">
                            <span className="date-label">Check-in</span>
                            <span className="date-value">{formatDate(b.checkIn)}</span>
                          </div>
                          {b.checkOut && (
                            <div className="booking-date">
                              <span className="date-label">Check-out</span>
                              <span className="date-value">{formatDate(b.checkOut)}</span>
                            </div>
                          )}
                          <div className="booking-date">
                            <span className="date-label">Booked on</span>
                            <span className="date-value">{formatDate(b.createdAt)}</span>
                          </div>
                        </div>
                        {(b.status === 'pending' || b.status === 'confirmed') && (
                          <div className="booking-card-actions">
                            <button
                              className="btn btn-outline-accent btn-sm"
                              onClick={e => { e.stopPropagation(); handleCancel(b._id) }}
                              disabled={cancelling[b._id]}
                            >
                              {cancelling[b._id] ? 'Cancelling...' : 'Cancel Booking'}
                            </button>
                            <button
                              className="btn btn-ghost btn-sm"
                              onClick={e => { e.stopPropagation(); navigate(`/hospitals/${b.hospitalId}`) }}
                            >
                              View Hospital
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="empty-state">
                    <div className="empty-icon">
                      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/>
                      </svg>
                    </div>
                    <h3>No bed bookings yet</h3>
                    <p>Find a hospital and book your maternity bed</p>
                    <button className="btn btn-primary" onClick={() => navigate('/hospitals')}>
                      Find a Hospital
                    </button>
                  </div>
                )}
              </div>

              {/* Hospital Visits */}
              <div className="dash-section animate-slide-up delay-3">
                <div className="dash-section-header">
                  <h2>Hospital Visits</h2>
                  {visitBookings.length > 0 && (
                    <span className="dash-count">{visitBookings.length} visit{visitBookings.length !== 1 ? 's' : ''}</span>
                  )}
                </div>
                {loading ? (
                  <div className="loading-skeleton"><div className="skeleton-card" style={{ height: 80 }} /></div>
                ) : visitBookings.length > 0 ? (
                  <div className="visit-cards">
                    {visitBookings.map((v, i) => (
                      <div
                        key={v._id}
                        className={`visit-card fade-in ${v._id === nextVisit?._id ? 'visit-card-featured' : ''}`}
                        style={{ animationDelay: `${i * 0.08}s` }}
                        onClick={() => navigate(`/hospitals/${v.hospitalId}`)}
                      >
                        <div className="visit-card-left">
                          <div className="visit-date-box">
                            <span className="visit-date-day">{v.visitDate ? new Date(v.visitDate).getDate() : '--'}</span>
                            <span className="visit-date-month">{v.visitDate ? new Date(v.visitDate).toLocaleString('en-IN', { month: 'short' }) : ''}</span>
                          </div>
                        </div>
                        <div className="visit-card-info">
                          <h3>{v.hospitalName}</h3>
                          <p className="visit-time">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                            {v.visitTime || 'Time TBD'}
                            {v.doctorName && <span className="visit-doctor"> • Dr. {v.doctorName}</span>}
                          </p>
                          {v.notes && <p className="visit-notes">{v.notes}</p>}
                        </div>
                        {v.status !== 'cancelled' && v.status !== 'completed' && (
                          <div className="visit-card-actions">
                            <button
                              className="btn btn-ghost btn-sm"
                              onClick={e => { e.stopPropagation(); handleCancel(v._id) }}
                              disabled={cancelling[v._id]}
                            >
                              Cancel
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="empty-state">
                    <div className="empty-icon">
                      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                        <line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/>
                        <line x1="3" y1="10" x2="21" y2="10"/>
                      </svg>
                    </div>
                    <h3>No upcoming visits</h3>
                    <p>Schedule a visit to meet with a doctor</p>
                    <button className="btn btn-primary" onClick={() => navigate('/hospitals')}>
                      Browse Hospitals
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Right Column */}
            <div className="dash-col-right">
              {/* Featured Visit */}
              {nextVisit && (
                <div className="featured-visit animate-slide-up delay-1">
                  <div className="featured-visit-badge">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
                    </svg>
                    Next Upcoming Visit
                  </div>
                  <div className="featured-visit-body" onClick={() => navigate(`/hospitals/${nextVisit.hospitalId}`)}>
                    <div className="featured-visit-date">
                      <span className="fv-day">{new Date(nextVisit.visitDate!).getDate()}</span>
                      <span className="fv-month">{new Date(nextVisit.visitDate!).toLocaleString('en-IN', { month: 'short' })}</span>
                    </div>
                    <div className="featured-visit-info">
                      <h3>{nextVisit.hospitalName}</h3>
                      <p className="fv-time">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                        {nextVisit.visitTime || 'Time TBD'}
                      </p>
                      {nextVisit.doctorName && (
                        <p className="fv-doctor">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                          Dr. {nextVisit.doctorName}
                        </p>
                      )}
                    </div>
                    <svg className="featured-arrow" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </div>
                </div>
              )}

              {/* Pregnancy Wellness Tip */}
              <div className="tip-card animate-slide-up delay-2">
                <div className="tip-header">
                  <div className="tip-icon gradient-primary">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                    </svg>
                  </div>
                  <div>
                    <h3>Pregnancy Wellness Tip</h3>
                    <span className="tip-timer">Tip {tipIndex + 1} of {PREGNANCY_TIPS.length}</span>
                  </div>
                </div>
                <div className="tip-body animate-fade-in" key={tipIndex}>
                  <p>{PREGNANCY_TIPS[tipIndex]}</p>
                  <div className="tip-dots">
                    {PREGNANCY_TIPS.map((_, i) => (
                      <span key={i} className={`tip-dot ${i === tipIndex ? 'active' : ''}`} onClick={() => setTipIndex(i)} />
                    ))}
                  </div>
                </div>
              </div>

              {/* Emergency Quick Access */}
              <div className="emergency-sidebar animate-slide-up delay-3">
                <div className="emergency-header">
                  <div className="emergency-icon gradient-accent">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                    </svg>
                  </div>
                  <div>
                    <h3>Emergency Quick Guide</h3>
                    <span className="emergency-sub">What to do in common scenarios</span>
                  </div>
                </div>
                <div className="emergency-list">
                  {QUICK_EMERGENCY_TIPS.map((tip, i) => (
                    <div key={i} className="emergency-item" onClick={() => navigate('/hospitals')}>
                      <span className="emergency-item-icon" style={{ background: tip.color }}>{tip.icon}</span>
                      <div className="emergency-item-text">
                        <strong>{tip.label}</strong>
                        <span>{tip.action}</span>
                      </div>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14M12 5l7 7-7 7"/>
                      </svg>
                    </div>
                  ))}
                </div>
                <div className="emergency-call">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                  </svg>
                  <span>Emergency: 108 (Ambulance) or 112</span>
                </div>
              </div>

              {/* Recent Activity */}
              <div className="dash-section animate-slide-up delay-4">
                <div className="dash-section-header">
                  <h2>Recent Activity</h2>
                </div>
                {loading ? (
                  <div className="loading-skeleton"><div className="skeleton-card" style={{ height: 80 }} /></div>
                ) : recentActivity.length > 0 ? (
                  <div className="activity-feed">
                    {recentActivity.map((a, i) => (
                      <div key={a._id} className="activity-item fade-in" style={{ animationDelay: `${i * 0.08}s` }}>
                        <div className={`activity-dot ${statusClass(a.status)}`} />
                        <div className="activity-content">
                          <p className="activity-text">
                            <strong>{a.type === 'booking' ? 'Booked' : 'Visit to'}</strong> {a.hospitalName}
                          </p>
                          <span className="activity-time">{formatDate(a.createdAt)}</span>
                        </div>
                        <span className={`activity-status ${statusClass(a.status)}`}>{a.status}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="empty-state small">
                    <h3>No activity yet</h3>
                    <p>Your recent bookings and visits will appear here</p>
                  </div>
                )}
              </div>

              {/* Profile Summary */}
              <div className="profile-card animate-slide-up delay-5">
                <div className="profile-card-header">
                  <h3>Medical Profile</h3>
                  <button className="btn btn-ghost btn-sm" onClick={() => navigate('/profile')}>
                    {profileProgress < 100 ? 'Complete' : 'Edit'}
                  </button>
                </div>
                <div className="profile-progress-bar">
                  <div className="profile-progress-fill" style={{ width: `${profileProgress}%` }} />
                </div>
                <div className="profile-summary">
                  <div className="summary-item">
                    <span className="summary-label">Blood Group</span>
                    <span className="summary-value">{profile?.bloodGroup || '—'}</span>
                  </div>
                  <div className="summary-item">
                    <span className="summary-label">Phone</span>
                    <span className="summary-value">{profile?.phone || '—'}</span>
                  </div>
                  <div className="summary-item">
                    <span className="summary-label">Insurance</span>
                    <span className="summary-value">{profile?.insuranceProvider || '—'}</span>
                  </div>
                  <div className="summary-item">
                    <span className="summary-label">Medical Conditions</span>
                    <span className="summary-value">{profile?.medicalConditions || 'None reported'}</span>
                  </div>
                  <div className="summary-item">
                    <span className="summary-label">Allergies</span>
                    <span className="summary-value">{profile?.allergies || 'None reported'}</span>
                  </div>
                  <div className="summary-item">
                    <span className="summary-label">Emergency Contact</span>
                    <span className="summary-value">{profile?.emergencyContact || '—'}</span>
                  </div>
                </div>
                {profileProgress < 100 && (
                  <div className="profile-nudge">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--warning)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
                    </svg>
                    Complete your profile to help hospitals be better prepared for your care
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
