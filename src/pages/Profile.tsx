import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { updateProfile } from '../services/api'
import './Profile.css'

export default function Profile() {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [bookingFor, setBookingFor] = useState<'self' | 'family'>('self')
  const [saving, setSaving] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    bloodGroup: '',
    relation: '',
    medicalConditions: '',
    medications: '',
    allergies: '',
    pregnancyStage: '',
    dueDate: '',
    insuranceProvider: '',
    insuranceNumber: '',
    insuranceExpiry: '',
    address: '',
    phone: '',
    emergencyContact: '',
    emergencyPhone: '',
  })

  const updateField = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser.')
      return
    }
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const coords = { lat: position.coords.latitude, lng: position.coords.longitude }
        localStorage.setItem('nurtura_user_location', JSON.stringify(coords))
        alert('Location detected! Your location will be used to show hospital distances.')
      },
      () => {
        alert('Could not detect your location. You can still use city-based search.')
      },
      { enableHighAccuracy: true, timeout: 10000 }
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    try {
      await updateProfile({
        name: formData.name,
        phone: formData.phone,
        age: formData.age ? parseInt(formData.age) : undefined,
        bloodGroup: formData.bloodGroup,
        medicalConditions: formData.medicalConditions,
        medications: formData.medications,
        allergies: formData.allergies,
        address: formData.address,
        insuranceProvider: formData.insuranceProvider,
        insuranceNumber: formData.insuranceNumber,
        insuranceExpiry: formData.insuranceExpiry,
        emergencyContact: formData.emergencyContact,
        emergencyPhone: formData.emergencyPhone,
        bookingFor: bookingFor,
      })
    } catch {}
    handleGetLocation()
    navigate('/dashboard')
  }

  return (
    <div className="profile-page">
      <div className="profile-container">
        <div className="profile-header">
          <h1>Complete Your Profile</h1>
          <p>Help us provide the best maternity care recommendations for you</p>
        </div>

        <div className="progress-steps">
          <div className={`progress-step ${step >= 1 ? 'active' : ''}`}>
            <div className="step-indicator">1</div>
            <span>Basic Info</span>
          </div>
          <div className="progress-line" />
          <div className={`progress-step ${step >= 2 ? 'active' : ''}`}>
            <div className="step-indicator">2</div>
            <span>Medical History</span>
          </div>
          <div className="progress-line" />
          <div className={`progress-step ${step >= 3 ? 'active' : ''}`}>
            <div className="step-indicator">3</div>
            <span>Contact & Insurance</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="profile-form">
          {step === 1 && (
            <div className="form-section animate-in">
              <h2>Basic Information</h2>

              <div className="booking-for">
                <p className="form-label">Booking for:</p>
                <div className="radio-group">
                  <button
                    type="button"
                    className={`radio-btn ${bookingFor === 'self' ? 'selected' : ''}`}
                    onClick={() => setBookingFor('self')}
                  >
                    <div className="radio-circle" />
                    <span>Myself</span>
                  </button>
                  <button
                    type="button"
                    className={`radio-btn ${bookingFor === 'family' ? 'selected' : ''}`}
                    onClick={() => setBookingFor('family')}
                  >
                    <div className="radio-circle" />
                    <span>Family Member</span>
                  </button>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Full Name of Expecting Mother</label>
                  <input
                    type="text"
                    placeholder="Enter full name"
                    value={formData.name}
                    onChange={e => updateField('name', e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Age</label>
                  <input
                    type="number"
                    placeholder="Enter age"
                    value={formData.age}
                    onChange={e => updateField('age', e.target.value)}
                    required
                  />
                </div>
              </div>

              {bookingFor === 'family' && (
                <div className="form-group">
                  <label>Your Relation to the Expecting Mother</label>
                  <select
                    value={formData.relation}
                    onChange={e => updateField('relation', e.target.value)}
                    required
                  >
                    <option value="">Select relation</option>
                    <option value="husband">Husband</option>
                    <option value="mother">Mother</option>
                    <option value="father">Father</option>
                    <option value="sister">Sister</option>
                    <option value="brother">Brother</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              )}

              <div className="form-row">
                <div className="form-group">
                  <label>Blood Group</label>
                  <select
                    value={formData.bloodGroup}
                    onChange={e => updateField('bloodGroup', e.target.value)}
                    required
                  >
                    <option value="">Select blood group</option>
                    <option value="A+">A+</option>
                    <option value="A-">A-</option>
                    <option value="B+">B+</option>
                    <option value="B-">B-</option>
                    <option value="AB+">AB+</option>
                    <option value="AB-">AB-</option>
                    <option value="O+">O+</option>
                    <option value="O-">O-</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Pregnancy Stage (Weeks)</label>
                  <input
                    type="number"
                    placeholder="e.g. 28"
                    value={formData.pregnancyStage}
                    onChange={e => updateField('pregnancyStage', e.target.value)}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Expected Due Date</label>
                <input
                  type="date"
                  value={formData.dueDate}
                  onChange={e => updateField('dueDate', e.target.value)}
                />
              </div>

              <div className="form-nav">
                <button type="button" className="btn btn-primary" onClick={() => setStep(2)}>
                  Next Step
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="form-section animate-in">
              <h2>Medical History</h2>

              <div className="form-group">
                <label>Existing Medical Conditions</label>
                <textarea
                  placeholder="List any medical conditions (e.g., diabetes, high BP, thyroid issues). Leave blank if none."
                  value={formData.medicalConditions}
                  onChange={e => updateField('medicalConditions', e.target.value)}
                />
              </div>

              <div className="form-group">
                <label>Current Medications</label>
                <textarea
                  placeholder="List any medications you are currently taking"
                  value={formData.medications}
                  onChange={e => updateField('medications', e.target.value)}
                />
              </div>

              <div className="form-group">
                <label>Allergies</label>
                <textarea
                  placeholder="List any allergies (medications, food, etc.)"
                  value={formData.allergies}
                  onChange={e => updateField('allergies', e.target.value)}
                />
              </div>

              <div className="form-nav">
                <button type="button" className="btn btn-outline" onClick={() => setStep(1)}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M19 12H5M12 19l-7-7 7-7"/>
                  </svg>
                  Previous
                </button>
                <button type="button" className="btn btn-primary" onClick={() => setStep(3)}>
                  Next Step
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="form-section animate-in">
              <h2>Contact & Insurance</h2>

              <div className="form-row">
                <div className="form-group">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    placeholder="Enter phone number"
                    value={formData.phone}
                    onChange={e => updateField('phone', e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Home Address</label>
                  <input
                    type="text"
                    placeholder="Enter your home address"
                    value={formData.address}
                    onChange={e => updateField('address', e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="location-prompt">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2">
                  <path d="M12 2a8 8 0 0 0-8 8c0 5.4 8 12 8 12s8-6.6 8-12a8 8 0 0 0-8-8z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                <p>After saving, we'll ask for your location to show accurate distances to hospitals near you.</p>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Emergency Contact Name</label>
                  <input
                    type="text"
                    placeholder="Emergency contact name"
                    value={formData.emergencyContact}
                    onChange={e => updateField('emergencyContact', e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label>Emergency Contact Phone</label>
                  <input
                    type="tel"
                    placeholder="Emergency contact phone"
                    value={formData.emergencyPhone}
                    onChange={e => updateField('emergencyPhone', e.target.value)}
                  />
                </div>
              </div>

              <div className="form-section-divider">
                <h3>Insurance Details (Optional)</h3>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Insurance Provider</label>
                  <input
                    type="text"
                    placeholder="Insurance company name"
                    value={formData.insuranceProvider}
                    onChange={e => updateField('insuranceProvider', e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label>Policy Number</label>
                  <input
                    type="text"
                    placeholder="Policy number"
                    value={formData.insuranceNumber}
                    onChange={e => updateField('insuranceNumber', e.target.value)}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Insurance Expiry Date</label>
                <input
                  type="date"
                  value={formData.insuranceExpiry}
                  onChange={e => updateField('insuranceExpiry', e.target.value)}
                />
              </div>

              <div className="form-nav">
                <button type="button" className="btn btn-outline" onClick={() => setStep(2)}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M19 12H5M12 19l-7-7 7-7"/>
                  </svg>
                  Previous
                </button>
                <button type="submit" className="btn btn-accent" disabled={saving}>
                  {saving ? 'Saving...' : 'Complete Profile'}
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  )
}
