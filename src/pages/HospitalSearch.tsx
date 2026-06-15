import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import L from 'leaflet'
import { allHospitals as localHospitals, CITIES as localCities, BUDGET_RANGES as localBudgets } from '../data/hospitals'
import { fetchHospitals } from '../services/api'
import type { HospitalSummary } from '../data/hospitals'
import 'leaflet/dist/leaflet.css'
import './HospitalSearch.css'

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

export default function HospitalSearch() {
  const navigate = useNavigate()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCity, setSelectedCity] = useState('All Cities')
  const [selectedBudget, setSelectedBudget] = useState('Any Budget')
  const [useGps, setUseGps] = useState(false)
  const [gpsCity, setGpsCity] = useState('')
  const [userLocation, setUserLocation] = useState<{lat: number; lng: number} | null>(null)
  const [locationLoading, setLocationLoading] = useState(false)
  const [locationError, setLocationError] = useState('')
  const [hospitals, setHospitals] = useState<HospitalSummary[]>(localHospitals)
  const [cities, setCities] = useState<string[]>(localCities)
  const [budgetRanges] = useState<string[]>(localBudgets)
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list')

  useEffect(() => {
    fetchHospitals().then(data => {
      setHospitals(data.hospitals as HospitalSummary[])
      setCities(data.cities)
    }).catch(() => {
      setHospitals(localHospitals)
    })
    const stored = localStorage.getItem('nurtura_user_location')
    if (stored) {
      try {
        const loc = JSON.parse(stored)
        setUserLocation(loc)
      } catch {}
    }
  }, [])

  const handleUseMyLocation = () => {
    setUseGps(true)
    setSelectedCity('All Cities')
    setLocationLoading(true)
    setLocationError('')
    if (!navigator.geolocation) {
      setLocationError('Geolocation is not supported by your browser. Please select a city manually.')
      setLocationLoading(false)
      setUseGps(false)
      return
    }
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const coords = { lat: position.coords.latitude, lng: position.coords.longitude }
        setUserLocation(coords)
        localStorage.setItem('nurtura_user_location', JSON.stringify(coords))
        setLocationLoading(false)
        const nearest = [...hospitals].sort((a, b) => {
          const dA = haversineDistance(coords.lat, coords.lng, a.lat, a.lng)
          const dB = haversineDistance(coords.lat, coords.lng, b.lat, b.lng)
          return dA - dB
        })
        const nearestCity = nearest[0]?.city || ''
        setGpsCity(nearestCity)
        setSelectedCity(nearestCity)
      },
      (err) => {
        setLocationLoading(false)
        setLocationError(
          err?.code === 1
            ? 'Location permission denied. Please allow location access in your browser settings, or select a city manually.'
            : err?.code === 2
              ? 'Location unavailable. Please try again or select a city manually.'
              : 'Location request timed out. Please try again or select a city manually.'
        )
        setUseGps(false)
      },
      { enableHighAccuracy: true, timeout: 8000 }
    )
  }

  const filteredHospitals: HospitalSummary[] = hospitals
    .filter(h => {
      const matchesSearch = h.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        h.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
        h.city.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesCity = selectedCity === 'All Cities' || h.city === selectedCity
      let matchesBudget = true
      if (selectedBudget !== 'Any Budget') {
        const hBudget = parseInt(h.budget.replace(/[₹,]/g, ''))
        if (selectedBudget === 'Under ₹25,000') matchesBudget = hBudget < 25000
        else if (selectedBudget === '₹25,000 - ₹50,000') matchesBudget = hBudget >= 25000 && hBudget <= 50000
        else if (selectedBudget === '₹50,000 - ₹80,000') matchesBudget = hBudget > 50000 && hBudget <= 80000
        else if (selectedBudget === '₹80,000 - ₹1,20,000') matchesBudget = hBudget > 80000 && hBudget <= 120000
        else if (selectedBudget === 'Above ₹1,20,000') matchesBudget = hBudget > 120000
      }
      return matchesSearch && matchesCity && matchesBudget
    })
    .map(h => ({
      ...h,
      distance: userLocation
        ? `${haversineDistance(userLocation.lat, userLocation.lng, h.lat, h.lng).toFixed(1)} km`
        : h.distance,
    }))
    .sort((a, b) => {
      if (!userLocation) return 0
      const dA = parseFloat(a.distance)
      const dB = parseFloat(b.distance)
      return dA - dB
    })

  const centerCoords = filteredHospitals.length > 0
    ? [filteredHospitals[0].lat, filteredHospitals[0].lng]
    : [20.5937, 78.9629]

  return (
    <div className="search-page">
      <nav className="search-nav">
        <div className="container search-nav-inner">
          <button className="btn btn-outline" onClick={() => navigate('/dashboard')}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7"/>
            </svg>
            Back to Dashboard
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

      <div className="search-hero">
        <div className="container">
          <h1>Find Maternity Hospitals Across India</h1>
          <p>Discover the best hospitals for you and your baby in any city</p>

          <div className="search-bar">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"/>
              <path d="m21 21-4.3-4.3"/>
            </svg>
            <input
              type="text"
              placeholder="Search by hospital name, city, or area..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="location-controls">
            <div className="location-toggle">
              <button
                className={`toggle-btn ${useGps ? 'active' : ''}`}
                onClick={handleUseMyLocation}
                disabled={locationLoading}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2a8 8 0 0 0-8 8c0 5.4 8 12 8 12s8-6.6 8-12a8 8 0 0 0-8-8z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                {locationLoading ? 'Detecting...' : 'Use My Location'}
              </button>
              {locationError && <p className="location-error">{locationError}</p>}
              <button
                className={`toggle-btn ${!useGps ? 'active' : ''}`}
                onClick={() => { setUseGps(false); setSelectedCity('All Cities'); setGpsCity(''); setLocationError('') }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                Select City
              </button>
            </div>
            <select
              value={selectedCity}
              onChange={e => setSelectedCity(e.target.value)}
              className="location-select"
            >
              {cities.map(city => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>
            <select
              value={selectedBudget}
              onChange={e => setSelectedBudget(e.target.value)}
              className="budget-select"
            >
              {budgetRanges.map(range => (
                <option key={range} value={range}>{range}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="container search-results">
        <div className="results-header">
          <p>{filteredHospitals.length} hospitals found{selectedCity !== 'All Cities' ? ` in ${selectedCity}` : ' across India'}{userLocation && useGps ? ' — sorted by distance' : ''}</p>
          <div className="view-controls">
            <button className={`view-btn ${viewMode === 'list' ? 'active' : ''}`} onClick={() => setViewMode('list')}>List</button>
            <button className={`view-btn ${viewMode === 'map' ? 'active' : ''}`} onClick={() => setViewMode('map')}>Map</button>
          </div>
        </div>

        {viewMode === 'list' ? (
          <div className="hospital-grid">
            {filteredHospitals.map(hospital => (
              <div
                key={hospital.id}
                className="hospital-card"
                onClick={() => navigate(`/hospitals/${hospital.id}`)}
              >
                <div className="hospital-img">
                  <img src={hospital.image} alt={hospital.name} />
                  <div className="hospital-rating">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                    </svg>
                    {hospital.rating}
                    <span>({hospital.reviewCount})</span>
                  </div>
                </div>
                <div className="hospital-info">
                  <h3>{hospital.name}</h3>
                  <p className="hospital-address">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                      <circle cx="12" cy="10" r="3"/>
                    </svg>
                    {hospital.address}
                  </p>
                  <div className="hospital-meta">
                    <span className="distance">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 2a8 8 0 0 0-8 8c0 5.4 8 12 8 12s8-6.6 8-12a8 8 0 0 0-8-8z"/>
                        <circle cx="12" cy="10" r="3"/>
                      </svg>
                      {hospital.distance} away
                    </span>
                    <span className="budget">{hospital.budget}</span>
                  </div>
                  <div className="hospital-facilities">
                    {hospital.facilities.slice(0, 4).map(f => (
                      <span key={f} className="facility-tag">{f}</span>
                    ))}
                    {hospital.facilities.length > 4 && (
                      <span className="facility-tag more">+{hospital.facilities.length - 4}</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="map-view-container">
            <MapContainer
              center={centerCoords as [number, number]}
              zoom={5}
              className="hospital-map"
              scrollWheelZoom={true}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              {userLocation && (
                <Marker position={[userLocation.lat, userLocation.lng]}>
                  <Popup>Your Location</Popup>
                </Marker>
              )}
              {filteredHospitals.map(hospital => (
                <Marker
                  key={hospital.id}
                  position={[hospital.lat, hospital.lng]}
                  eventHandlers={{
                    click: () => navigate(`/hospitals/${hospital.id}`),
                  }}
                >
                  <Popup>
                    <div className="map-popup">
                      <strong>{hospital.name}</strong>
                      <p>{hospital.address}</p>
                      <p>{hospital.distance} away</p>
                      <p>⭐ {hospital.rating} ({hospital.reviewCount})</p>
                      <p>{hospital.budget}</p>
                    </div>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </div>
        )}

        {filteredHospitals.length === 0 && viewMode === 'list' && (
          <div className="empty-state">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"/>
              <path d="m21 21-4.3-4.3"/>
            </svg>
            <h3>No hospitals found</h3>
            <p>Try adjusting your filters or searching for a different city</p>
          </div>
        )}
      </div>
    </div>
  )
}
