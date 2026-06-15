import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import L from 'leaflet'
import { hospitalDetails as localDetails } from '../data/hospitals'
import { fetchHospital, createBooking, bookVisit } from '../services/api'
import type { HospitalDetail as HospitalDetailType } from '../data/hospitals'
import 'leaflet/dist/leaflet.css'
import './HospitalDetail.css'

delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
})

function haversineDistance(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371
  const dLat = (lat2 - lat1) * Math.PI / 180
  const dLng = (lng2 - lng1) * Math.PI / 180
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLng/2) * Math.sin(dLng/2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a))
  return R * c
}

export default function HospitalDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [hospital, setHospital] = useState<HospitalDetailType | undefined>(localDetails[id || ''])
  const [userLocation, setUserLocation] = useState<{lat: number; lng: number} | null>(null)

  useEffect(() => {
    if (!id) return
    fetchHospital(id).then(data => {
      setHospital(data.hospital as HospitalDetailType)
    }).catch(() => {
      if (!hospital) setHospital(localDetails[id])
    })
    const stored = localStorage.getItem('nurtura_user_location')
    if (stored) {
      try {
        setUserLocation(JSON.parse(stored))
      } catch {}
    } else if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const coords = { lat: position.coords.latitude, lng: position.coords.longitude }
          setUserLocation(coords)
          localStorage.setItem('nurtura_user_location', JSON.stringify(coords))
        },
        () => {},
        { enableHighAccuracy: true, timeout: 8000 }
      )
    }
  }, [id])
  const [activeTab, setActiveTab] = useState<'overview' | 'rooms' | 'doctors' | 'emergency' | 'reviews'>('overview')
  const [selectedDoctor, setSelectedDoctor] = useState<string | null>(null)
  const [showBooking, setShowBooking] = useState(false)
  const [showVisitForm, setShowVisitForm] = useState(false)
  const [bookingStep, setBookingStep] = useState(1)
  const [bookingError, setBookingError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [bookingData, setBookingData] = useState({
    roomType: '', checkIn: '', checkOut: '', name: '', age: '', bloodGroup: '',
    medications: '', medicalConditions: '', doctor: '', insuranceProvider: '',
    insuranceNumber: '', insuranceExpiry: '',
  })
  const [visitData, setVisitData] = useState({
    doctor: '', date: '', time: '', reason: '',
  })

  if (!hospital) {
    return (
      <div className="detail-page">
        <div className="container" style={{ textAlign: 'center', padding: '100px 0' }}>
          <h1>Hospital not found</h1>
          <button className="btn btn-primary" onClick={() => navigate('/hospitals')}>Back to Search</button>
        </div>
      </div>
    )
  }

  const distance = userLocation
    ? `${haversineDistance(userLocation.lat, userLocation.lng, hospital.lat, hospital.lng).toFixed(1)} km away`
    : null

  const updateBooking = (field: string, value: string) => {
    setBookingData(prev => ({ ...prev, [field]: value }))
  }

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault()
    setBookingError('')
    setSubmitting(true)
    try {
      await createBooking({
        hospitalId: hospital.id,
        hospitalName: hospital.name,
        roomType: bookingData.roomType,
        patientName: bookingData.name,
        patientAge: Number(bookingData.age),
        bloodGroup: bookingData.bloodGroup,
        medications: bookingData.medications,
        medicalConditions: bookingData.medicalConditions,
        doctorId: bookingData.doctor || undefined,
        checkIn: bookingData.checkIn,
        checkOut: bookingData.checkOut || undefined,
        insuranceProvider: bookingData.insuranceProvider || undefined,
        insuranceNumber: bookingData.insuranceNumber || undefined,
      })
      setShowBooking(false)
      setBookingStep(1)
      setBookingData({ roomType: '', checkIn: '', checkOut: '', name: '', age: '', bloodGroup: '', medications: '', medicalConditions: '', doctor: '', insuranceProvider: '', insuranceNumber: '', insuranceExpiry: '' })
      navigate('/dashboard')
    } catch (err: any) {
      setBookingError(err.message || 'Failed to submit booking. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const handleVisitBooking = async (e: React.FormEvent) => {
    e.preventDefault()
    setBookingError('')
    setSubmitting(true)
    try {
      await bookVisit({
        hospitalId: hospital.id,
        hospitalName: hospital.name,
        doctorName: hospital.doctors.find((d: any) => d.id === visitData.doctor)?.name,
        visitDate: visitData.date,
        visitTime: visitData.time,
        notes: visitData.reason || undefined,
      })
      setShowVisitForm(false)
      setVisitData({ doctor: '', date: '', time: '', reason: '' })
      navigate('/dashboard')
    } catch (err: any) {
      setBookingError(err.message || 'Failed to book visit. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const maxAvailablePrivate = hospital.roomsAvailable.private.total - hospital.roomsAvailable.private.booked
  const maxAvailableShared = hospital.roomsAvailable.shared.total - hospital.roomsAvailable.shared.booked
  const maxAvailableDeluxe = hospital.roomsAvailable.deluxe.total - hospital.roomsAvailable.deluxe.booked

  return (
    <div className="detail-page">
      <nav className="detail-nav">
        <div className="container detail-nav-inner">
          <button className="btn btn-outline" onClick={() => navigate('/hospitals')}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7"/>
            </svg>
            Back to Results
          </button>
          <div className="logo">
            <span className="logo-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
              </svg>
            </span>
            <span className="logo-text">Nurtura</span>
          </div>
        </div>
      </nav>

      <div className="detail-hero">
        <img src={hospital.image} alt={hospital.name} className="detail-hero-img" />
        <div className="detail-hero-overlay">
          <div className="container">
            <div className="detail-hero-content">
              <div className="rating-badge">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                </svg>
                {hospital.rating}
                <span>({hospital.reviewCount} reviews)</span>
              </div>
              <h1>{hospital.name}</h1>
              <p className="detail-address">{hospital.address}</p>
              {distance && <p className="detail-distance"><strong>{distance}</strong> from your location</p>}
              <div className="detail-hero-actions">
                <a href={`tel:${hospital.phone}`} className="btn btn-white">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                  </svg>
                  Call Hospital
                </a>
                <button className="btn btn-accent" onClick={() => { setShowBooking(true); setBookingError('') }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
                  </svg>
                  Book a Bed
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container detail-content">
        <div className="detail-tabs">
          <button className={`detail-tab ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => setActiveTab('overview')}>Overview</button>
          <button className={`detail-tab ${activeTab === 'rooms' ? 'active' : ''}`} onClick={() => setActiveTab('rooms')}>Rooms & Prices</button>
          <button className={`detail-tab ${activeTab === 'doctors' ? 'active' : ''}`} onClick={() => setActiveTab('doctors')}>Doctors</button>
          <button className={`detail-tab ${activeTab === 'emergency' ? 'active' : ''}`} onClick={() => setActiveTab('emergency')}>Emergency</button>
          <button className={`detail-tab ${activeTab === 'reviews' ? 'active' : ''}`} onClick={() => setActiveTab('reviews')}>Reviews</button>
        </div>

        {activeTab === 'overview' && (
          <div className="tab-content">
            <section className="detail-section">
              <h2>About the Hospital</h2>
              <p>{hospital.about}</p>
              <div className="info-grid">
                <div className="info-item"><strong>Established:</strong> {hospital.established}</div>
                <div className="info-item"><strong>Total Beds:</strong> {hospital.beds}</div>
                <div className="info-item"><strong>Doctors:</strong> {hospital.doctorCount}+</div>
                <div className="info-item"><strong>Location:</strong> {hospital.city}, {hospital.state}</div>
                {distance && <div className="info-item"><strong>Distance:</strong> {distance}</div>}
                <div className="info-item"><strong>Ambulance:</strong> {hospital.ambulance.available ? `Available (Response: ${hospital.ambulance.responseTime})` : 'Not Available'}</div>
                <div className="info-item"><strong>Blood Bank:</strong> {hospital.bloodBank.available ? `${hospital.bloodBank.name} (${hospital.bloodBank.units} units)` : 'Not available on-site'}</div>
              </div>
            </section>

            <section className="detail-section">
              <h2>Location Map</h2>
              <div className="detail-map-container">
                <MapContainer
                  center={[hospital.lat, hospital.lng]}
                  zoom={14}
                  className="detail-map"
                  scrollWheelZoom={false}
                >
                  <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />
                  <Marker position={[hospital.lat, hospital.lng]}>
                    <Popup>{hospital.name}</Popup>
                  </Marker>
                  {userLocation && (
                    <Marker position={[userLocation.lat, userLocation.lng]}>
                      <Popup>Your Location</Popup>
                    </Marker>
                  )}
                </MapContainer>
              </div>
            </section>

            <section className="detail-section">
              <h2>Facilities & Technology</h2>
              <div className="facilities-list">
                <div className="facility-item">
                  <div className="facility-icon blood-icon">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2a8 8 0 0 0-8 8c0 5.4 8 12 8 12s8-6.6 8-12a8 8 0 0 0-8-8z"/></svg>
                  </div>
                  <div><strong>Blood Bank</strong><p>{hospital.bloodBank.available ? `${hospital.bloodBank.name} — ${hospital.bloodBank.units} units available` : 'Not available on-site. Coordinates with nearby banks.'}</p></div>
                </div>
                <div className="facility-item">
                  <div className="facility-icon tech-icon">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
                  </div>
                  <div><strong>Modern Technology</strong><p>{hospital.technology}</p></div>
                </div>
                <div className="facility-item">
                  <div className="facility-icon med-icon">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10.5 4.5a7.5 7.5 0 0 0-7.5 7.5c0 4.5 4.5 9 7.5 9s7.5-4.5 7.5-9a7.5 7.5 0 0 0-7.5-7.5z"/><line x1="10.5" y1="7.5" x2="10.5" y2="13.5"/><line x1="7.5" y1="10.5" x2="13.5" y2="10.5"/></svg>
                  </div>
                  <div><strong>Medicines</strong><p>{hospital.medicines}</p></div>
                </div>
                <div className="facility-item">
                  <div className="facility-icon staff-icon">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                  </div>
                  <div><strong>Staff</strong><p>{hospital.staffInfo}</p></div>
                </div>
              </div>
            </section>

            <section className="detail-section">
              <h2>Room Conditions</h2>
              <p>{hospital.rooms}</p>
            </section>

            <section className="detail-section">
              <h2>Delivery Rooms</h2>
              <p>{hospital.deliveryRooms}</p>
            </section>
          </div>
        )}

        {activeTab === 'rooms' && (
          <div className="tab-content">
            <h2>Room Types & Pricing</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>All rooms include nursing care, meals, and basic amenities. Prices are per day.</p>

            <div className="room-cards">
              <div className="room-card">
                <div className="room-badge available">{maxAvailableShared} available</div>
                <h3>Shared Ward</h3>
                <div className="room-price">₹{hospital.roomPrices.shared.perDay.toLocaleString()}<span>/day</span></div>
                <ul className="room-amenities">
                  {hospital.roomPrices.shared.amenities.split(', ').map((a: string, i: number) => (
                    <li key={i}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg>{a}</li>
                  ))}
                </ul>
                <button className="btn btn-primary btn-full" onClick={() => { setBookingData({...bookingData, roomType: 'shared'}); setShowBooking(true); setBookingError('') }}>Book Now</button>
              </div>

              <div className="room-card featured">
                <div className="room-badge popular">Most Popular</div>
                <div className="room-badge available">{maxAvailablePrivate} available</div>
                <h3>Private Room</h3>
                <div className="room-price">₹{hospital.roomPrices.private.perDay.toLocaleString()}<span>/day</span></div>
                <ul className="room-amenities">
                  {hospital.roomPrices.private.amenities.split(', ').map((a: string, i: number) => (
                    <li key={i}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg>{a}</li>
                  ))}
                </ul>
                <button className="btn btn-primary btn-full" onClick={() => { setBookingData({...bookingData, roomType: 'private'}); setShowBooking(true); setBookingError('') }}>Book Now</button>
              </div>

              <div className="room-card">
                <div className="room-badge available">{maxAvailableDeluxe} available</div>
                <h3>Deluxe Suite</h3>
                <div className="room-price">₹{hospital.roomPrices.deluxe.perDay.toLocaleString()}<span>/day</span></div>
                <ul className="room-amenities">
                  {hospital.roomPrices.deluxe.amenities.split(', ').map((a: string, i: number) => (
                    <li key={i}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg>{a}</li>
                  ))}
                </ul>
                <button className="btn btn-primary btn-full" onClick={() => { setBookingData({...bookingData, roomType: 'deluxe'}); setShowBooking(true); setBookingError('') }}>Book Now</button>
              </div>
            </div>

            <section className="detail-section" style={{ marginTop: '32px' }}>
              <h2>C-Section & Operation Costs</h2>
              <div className="cost-cards">
                <div className="cost-card">
                  <h4>C-Section Delivery</h4>
                  <p className="cost-amount">{hospital.cSectionDetails.cost}</p>
                  <p className="cost-detail">{hospital.cSectionDetails.description}</p>
                  <p className="cost-detail"><strong>Stay Required:</strong> {hospital.cSectionDetails.stayRequired}</p>
                </div>
                <div className="cost-card">
                  <h4>General Operation</h4>
                  <p className="cost-amount">{hospital.operationCost}</p>
                  <p className="cost-detail">Includes OT charges, anaesthesia, and basic consumables. Excludes doctor fees.</p>
                </div>
              </div>
            </section>
          </div>
        )}

        {activeTab === 'doctors' && (
          <div className="tab-content">
            <h2>Our Doctors</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>Select your preferred doctor for delivery. You can also book a visit to meet them.</p>

            <div className="doctor-list">
              {hospital.doctors.map((doc: any) => (
                <div
                  key={doc.id}
                  className={`doctor-card ${selectedDoctor === doc.id ? 'selected' : ''}`}
                  onClick={() => setSelectedDoctor(doc.id)}
                >
                  <div className="doctor-avatar">
                    {doc.name.split(' ')[1]?.charAt(0) || doc.name.charAt(0)}
                  </div>
                  <div className="doctor-info">
                    <h3>{doc.name}</h3>
                    <p className="doc-spec">{doc.specialization}</p>
                    <p className="doc-edu">{doc.education}</p>
                    <p className="doc-exp">{doc.experience} experience</p>
                    <div className="doc-available">
                      <span>Available: </span>
                      {doc.available.map((d: string) => (
                        <span key={d} className="day-tag">{d}</span>
                      ))}
                    </div>
                  </div>
                  <div className="doctor-fee">
                    <span className="fee-amount">₹{doc.fee}</span>
                    <span className="fee-label">per visit</span>
                    <button className="btn btn-outline btn-sm" onClick={(e) => { e.stopPropagation(); setShowVisitForm(true); setBookingError('') }}>Book Visit</button>
                  </div>
                </div>
              ))}
            </div>

            <div className="doctor-note">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
              <p>Doctor fees are separate from room charges. You can select your preferred doctor during the booking process at no extra charge.</p>
            </div>
          </div>
        )}

        {activeTab === 'emergency' && (
          <div className="tab-content">
            <h2>Emergency Preparedness</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>How we handle critical situations to ensure the safety of mother and baby.</p>

            <div className="emergency-banner">
              <div className="emergency-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 17v-3a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v3"/><path d="M12 12V4a2 2 0 0 1 2-2h4"/><rect x="2" y="17" width="20" height="4" rx="2"/><circle cx="7" cy="19" r="1"/><circle cx="17" cy="19" r="1"/></svg>
              </div>
              <div>
                <h3>Ambulance Service</h3>
                <p>{hospital.ambulance.available ? `24/7 ambulance available. Call ${hospital.ambulance.phone}. Average response time: ${hospital.ambulance.responseTime}.` : 'Ambulance service not available. Nearest emergency center will be contacted.'}</p>
              </div>
            </div>

            <h3 style={{ marginTop: '32px', marginBottom: '16px' }}>Emergency Protocol</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '24px', lineHeight: 1.7 }}>{hospital.emergencyProtocol}</p>

            <h3 style={{ marginBottom: '16px' }}>Scenario-Based Emergency Response</h3>
            <div className="scenario-list">
              {[
                { title: 'Water breaks before due date', key: 'waterBreakEarly' },
                { title: 'Miscarriage', key: 'miscarriage' },
                { title: 'Injury during pregnancy', key: 'injury' },
                { title: 'Baby born malnourished', key: 'malnutrition' },
                { title: 'Still birth', key: 'stillBirth' },
                { title: 'Risk to mother\'s life', key: 'maternalRisk' },
                { title: 'Risk to child\'s life', key: 'childRisk' },
              ].map(scenario => (
                <div key={scenario.key} className="scenario-card">
                  <div className="scenario-header">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                    <h4>{scenario.title}</h4>
                  </div>
                  <p>{hospital.emergencyScenarios[scenario.key]}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'reviews' && (
          <div className="tab-content">
            <div className="reviews-header">
              <div>
                <h2>Patient Reviews</h2>
                <p>{hospital.reviewCount} verified reviews</p>
              </div>
              <div className="overall-rating">
                <span className="rating-number">{hospital.rating}</span>
                <div className="rating-stars">
                  {[1,2,3,4,5].map(s => (
                    <svg key={s} width="18" height="18" viewBox="0 0 24 24" fill={s <= Math.floor(hospital.rating) ? 'var(--primary)' : 'none'} stroke="var(--primary)" strokeWidth="2">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                    </svg>
                  ))}
                </div>
              </div>
            </div>

            <div className="review-list">
              {hospital.reviews.map((r: any) => (
                <div key={r.id} className="review-card">
                  <div className="review-avatar">{r.user.charAt(0)}</div>
                  <div className="review-content">
                    <div className="review-top">
                      <strong>{r.user}</strong>
                      <span className="review-date">{r.date}</span>
                    </div>
                    <div className="review-stars">
                      {[1,2,3,4,5].map(s => (
                        <svg key={s} width="14" height="14" viewBox="0 0 24 24" fill={s <= r.rating ? '#f59e0b' : 'none'} stroke="#f59e0b" strokeWidth="2">
                          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                        </svg>
                      ))}
                    </div>
                    <p>{r.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="detail-contact">
          <h3>Need Help?</h3>
          <div className="contact-buttons">
            <a href={`tel:${hospital.phone}`} className="btn btn-primary">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              Call {hospital.phone}
            </a>
            <a href={`mailto:${hospital.email}`} className="btn btn-outline">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              Email Hospital
            </a>
            <button className="btn btn-outline" onClick={() => { setShowVisitForm(true); setBookingError('') }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
              Book a Visit
            </button>
          </div>
        </div>
      </div>

      {showBooking && (
        <div className="modal-overlay" onClick={() => { setShowBooking(false); setBookingError('') }}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => { setShowBooking(false); setBookingError('') }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
            <h2>Book a Maternity Bed</h2>

            {bookingError && <div className="form-error">{bookingError}</div>}

            {bookingStep === 1 && (
              <div className="booking-form animate-in">
                <div className="form-group">
                  <label>Select Room Type</label>
                  <select value={bookingData.roomType} onChange={e => updateBooking('roomType', e.target.value)} required>
                    <option value="">Choose room type</option>
                    <option value="shared">Shared Ward - ₹{hospital.roomPrices.shared.perDay}/day ({maxAvailableShared} available)</option>
                    <option value="private">Private Room - ₹{hospital.roomPrices.private.perDay}/day ({maxAvailablePrivate} available)</option>
                    <option value="deluxe">Deluxe Suite - ₹{hospital.roomPrices.deluxe.perDay}/day ({maxAvailableDeluxe} available)</option>
                  </select>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Check-in Date</label>
                    <input type="date" value={bookingData.checkIn} onChange={e => updateBooking('checkIn', e.target.value)} required />
                  </div>
                  <div className="form-group">
                    <label>Check-out Date</label>
                    <input type="date" value={bookingData.checkOut} onChange={e => updateBooking('checkOut', e.target.value)} required />
                  </div>
                </div>
                <div className="form-nav">
                  <button type="button" className="btn btn-primary" onClick={() => setBookingStep(2)}>
                    Next: Patient Details
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                  </button>
                </div>
              </div>
            )}

            {bookingStep === 2 && (
              <form onSubmit={handleBooking} className="booking-form animate-in">
                <h3>Patient Medical Information</h3>
                <div className="form-row">
                  <div className="form-group">
                    <label>Full Name</label>
                    <input type="text" value={bookingData.name} onChange={e => updateBooking('name', e.target.value)} placeholder="Patient's full name" required />
                  </div>
                  <div className="form-group">
                    <label>Age</label>
                    <input type="number" value={bookingData.age} onChange={e => updateBooking('age', e.target.value)} placeholder="Age" required />
                  </div>
                </div>
                <div className="form-group">
                  <label>Blood Group</label>
                  <select value={bookingData.bloodGroup} onChange={e => updateBooking('bloodGroup', e.target.value)} required>
                    <option value="">Select blood group</option>
                    <option value="A+">A+</option><option value="A-">A-</option><option value="B+">B+</option>
                    <option value="B-">B-</option><option value="AB+">AB+</option><option value="AB-">AB-</option>
                    <option value="O+">O+</option><option value="O-">O-</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Current Medications</label>
                  <textarea value={bookingData.medications} onChange={e => updateBooking('medications', e.target.value)} placeholder="List any medications being taken" />
                </div>
                <div className="form-group">
                  <label>Medical Conditions</label>
                  <textarea value={bookingData.medicalConditions} onChange={e => updateBooking('medicalConditions', e.target.value)} placeholder="Any existing medical conditions" />
                </div>
                <div className="form-group">
                  <label>Preferred Doctor (Optional)</label>
                  <select value={bookingData.doctor} onChange={e => updateBooking('doctor', e.target.value)}>
                    <option value="">No preference</option>
                    {hospital.doctors.map((d: any) => (
                      <option key={d.id} value={d.id}>{d.name} - {d.specialization}</option>
                    ))}
                  </select>
                </div>
                <div className="form-section-divider"><h3>Insurance (Optional)</h3></div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Insurance Provider</label>
                    <input type="text" value={bookingData.insuranceProvider} onChange={e => updateBooking('insuranceProvider', e.target.value)} placeholder="Insurance company" />
                  </div>
                  <div className="form-group">
                    <label>Policy Number</label>
                    <input type="text" value={bookingData.insuranceNumber} onChange={e => updateBooking('insuranceNumber', e.target.value)} placeholder="Policy number" />
                  </div>
                </div>
                <div className="form-group">
                  <label>Insurance Expiry Date</label>
                  <input type="date" value={bookingData.insuranceExpiry} onChange={e => updateBooking('insuranceExpiry', e.target.value)} />
                </div>
                <div className="form-nav">
                  <button type="button" className="btn btn-outline" onClick={() => setBookingStep(1)}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
                    Previous
                  </button>
                  <button type="submit" className="btn btn-accent" disabled={submitting}>{submitting ? 'Booking...' : 'Confirm Booking'}</button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {showVisitForm && (
        <div className="modal-overlay" onClick={() => { setShowVisitForm(false); setBookingError('') }}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => { setShowVisitForm(false); setBookingError('') }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
            <h2>Book a Hospital Visit</h2>
            {bookingError && <div className="form-error">{bookingError}</div>}
            <form onSubmit={handleVisitBooking} className="booking-form">
              <div className="form-group">
                <label>Select Doctor</label>
                <select value={visitData.doctor} onChange={e => setVisitData(prev => ({ ...prev, doctor: e.target.value }))} required>
                  <option value="">Choose a doctor</option>
                  {hospital.doctors.map((d: any) => (
                    <option key={d.id} value={d.id}>{d.name} - {d.specialization} (₹{d.fee})</option>
                  ))}
                </select>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Preferred Date</label>
                  <input type="date" value={visitData.date} onChange={e => setVisitData(prev => ({ ...prev, date: e.target.value }))} required />
                </div>
                <div className="form-group">
                  <label>Preferred Time</label>
                  <select value={visitData.time} onChange={e => setVisitData(prev => ({ ...prev, time: e.target.value }))} required>
                    <option value="">Select time</option>
                    <option value="9:00 AM">9:00 AM</option>
                    <option value="10:00 AM">10:00 AM</option>
                    <option value="11:00 AM">11:00 AM</option>
                    <option value="2:00 PM">2:00 PM</option>
                    <option value="3:00 PM">3:00 PM</option>
                    <option value="4:00 PM">4:00 PM</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label>Reason for Visit (Optional)</label>
                <textarea placeholder="Briefly describe your concern" value={visitData.reason} onChange={e => setVisitData(prev => ({ ...prev, reason: e.target.value }))} rows={3} />
              </div>
              <button type="submit" className="btn btn-primary btn-full" disabled={submitting}>{submitting ? 'Booking...' : 'Book Visit'}</button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
