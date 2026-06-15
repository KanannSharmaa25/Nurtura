import { useNavigate } from 'react-router-dom'
import { useState, useEffect, useRef, useCallback } from 'react'
import './Landing.css'

const statsData = [
  { label: 'Hospitals Listed', value: 500, suffix: '+' },
  { label: 'Happy Mothers', value: 10000, suffix: '+' },
  { label: 'Satisfaction Rate', value: 98, suffix: '%' },
  { label: 'Emergency Support', value: 247, suffix: '', prefix: '24/' },
]

const testimonials = [
  {
    text: '"Nurtura made finding a hospital so easy. I was able to compare facilities, book a bed, and even get emergency support when my water broke early. A lifesaver!"',
    name: 'Priya S.',
    tag: 'Delivered at 36 weeks',
    initial: 'P',
    gradient: 'gradient-primary',
  },
  {
    text: '"The AI chatbot answered all my pregnancy questions instantly. From morning sickness to labor signs — it felt like having a doctor on call 24/7. Highly recommended!"',
    name: 'Ananya R.',
    tag: 'First-time mother',
    initial: 'A',
    gradient: 'gradient-accent',
  },
  {
    text: '"I had a high-risk pregnancy and Nurtura helped me find a hospital with NICU facilities and the right specialists. The dashboard kept all my bookings organized. Thank you!"',
    name: 'Meera K.',
    tag: 'High-risk pregnancy',
    initial: 'M',
    gradient: 'gradient-secondary',
  },
  {
    text: '"The hospital comparison feature is incredible. I could filter by budget, see real-time bed availability, and read reviews from other mothers. Made my decision so much easier."',
    name: 'Neha V.',
    tag: 'Second-time mother',
    initial: 'N',
    gradient: 'gradient-warning',
  },
  {
    text: '"As a working mom-to-be, Nurtura\'s dashboard kept everything organized. Appointments, hospital documents, emergency contacts — all in one place. Absolute peace of mind."',
    name: 'Ritu M.',
    tag: 'Working mother',
    initial: 'R',
    gradient: 'gradient-info',
  },
]

const faqs = [
  {
    q: 'How do I search for maternity hospitals?',
    a: 'Simply use our Hospital Search page. You can filter by city, budget range, required facilities, and rating. Each hospital listing shows detailed information including available rooms, doctor profiles, and emergency readiness.',
  },
  {
    q: 'Can I book a bed in advance?',
    a: 'Yes! You can book private or shared maternity rooms in advance. Select your preferred dates, choose room type, and confirm your booking. You can manage all bookings from your personal dashboard.',
  },
  {
    q: 'Is the AI chatbot reliable for medical advice?',
    a: 'Our AI chatbot provides general pregnancy information and hospital-related guidance. While it uses advanced AI, it is not a replacement for professional medical advice. Always consult your doctor for medical concerns.',
  },
  {
    q: 'How does emergency support work?',
    a: 'In case of an emergency, our platform helps you quickly locate nearby hospitals with available beds and ambulance services. Your emergency contacts and medical history are readily accessible to healthcare providers.',
  },
  {
    q: 'Is my medical data secure?',
    a: 'Absolutely. We use industry-standard encryption for all your data. Your medical history, personal information, and bookings are stored securely and never shared without your explicit consent.',
  },
]

function useInView(threshold = 0.15): [React.RefObject<HTMLDivElement | null>, boolean] {
  const ref = useRef<HTMLDivElement | null>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); observer.unobserve(el) } },
      { threshold }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])

  return [ref, inView]
}

function AnimatedStat({ value, suffix, label, prefix, inView }: { value: number; suffix: string; label: string; prefix?: string; inView: boolean }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!inView) return
    let start = 0
    const duration = 2000
    const step = Math.ceil(value / (duration / 16))
    const timer = setInterval(() => {
      start += step
      if (start >= value) { setCount(value); clearInterval(timer) }
      else setCount(start)
    }, 16)
    return () => clearInterval(timer)
  }, [inView, value])

  return (
    <div className="hero-stat">
      <span className="hero-stat-number">{prefix}{count}{suffix}</span>
      <span className="hero-stat-label">{label}</span>
    </div>
  )
}

export default function Landing() {
  const navigate = useNavigate()
  const [testimonialIdx, setTestimonialIdx] = useState(0)
  const [faqOpen, setFaqOpen] = useState<number | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const [showBackToTop, setShowBackToTop] = useState(false)
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 })
  const [scrollProgress, setScrollProgress] = useState(0)
  const heroRef = useRef<HTMLDivElement | null>(null)

  const [statsRef, statsInView] = useInView(0.3)
  const [featuresRef, featuresInView] = useInView(0.1)
  const [stepsRef, stepsInView] = useInView(0.1)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      setScrollProgress(docHeight > 0 ? Math.min(y / docHeight, 1) : 0)
      setScrolled(y > 60)
      setShowBackToTop(y > 600)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const timer = setInterval(() => {
      setTestimonialIdx(prev => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!heroRef.current) return
    const rect = heroRef.current.getBoundingClientRect()
    setMousePos({ x: (e.clientX - rect.left) / rect.width, y: (e.clientY - rect.top) / rect.height })
  }, [])

  return (
    <div className="landing">
      {/* Navbar */}
      <nav className={`landing-nav${scrolled ? ' landing-nav-scrolled' : ''}`}>
        <div className="container nav-inner">
          <div className="logo">
            <span className="logo-icon">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
              </svg>
            </span>
            <span className="logo-text">Nurtura</span>
          </div>
          <div className="nav-links">
            <a href="#features">Features</a>
            <a href="#faq">FAQ</a>
            <button className="btn btn-outline" onClick={() => navigate('/login')}>Sign In</button>
            <button className="btn btn-primary" onClick={() => navigate('/signup')}>Get Started</button>
          </div>
        </div>
        <div className={`nav-progress${scrolled ? ' visible' : ''}`} style={{ width: `${scrollProgress * 100}%` }} />
      </nav>

      {/* Hero */}
      <section className="hero" ref={heroRef} onMouseMove={handleMouseMove}>
        <div className="hero-mouse-gradient" style={{ background: `radial-gradient(600px at ${mousePos.x * 100}% ${mousePos.y * 100}%, rgba(var(--primary-rgb), 0.08), transparent)` }} />
        <div className="container hero-inner">
          <div className="hero-badge animate-slide-down">
            <span className="hero-badge-dot" />
            Trusted by 10,000+ expecting mothers
          </div>
          <h1 className="hero-title animate-slide-up delay-1">
            Your Journey to{' '}
            <span className="gradient-text">Safe Motherhood</span>
            {' '}Starts Here
          </h1>
          <p className="hero-subtitle animate-slide-up delay-2">
            Find the right hospital, book maternity beds, and get emergency support — 
            all in one place. Nurtura helps you make confident decisions for you and your baby.
          </p>
          <div className="hero-actions animate-slide-up delay-3">
            <button className="btn btn-accent btn-lg hero-cta" onClick={() => navigate('/signup')}>
              <span className="btn-text">Start Your Journey</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
              <span className="btn-ripple" />
            </button>
            <button className="btn btn-white btn-lg" onClick={() => navigate('/login')}>
              I have an account
            </button>
          </div>
          <div className={`hero-stats animate-slide-up delay-4${statsInView ? ' counted' : ''}`} ref={statsRef}>
            {statsData.map(s => (
              <AnimatedStat key={s.label} {...s} inView={statsInView} />
            ))}
          </div>
        </div>

        <div className="hero-bg-shape" />
        <div className="hero-deco-circle" style={{ top: '15%', left: '6%', width: 140, height: 140, animationDelay: '0s' }} />
        <div className="hero-deco-circle" style={{ bottom: '20%', right: '8%', width: 100, height: 100, animationDelay: '1s' }} />
        <div className="hero-deco-circle" style={{ top: '45%', left: '55%', width: 70, height: 70, animationDelay: '0.5s' }} />
        <div className="hero-deco-circle small" style={{ top: '10%', right: '25%', width: 30, height: 30, animationDelay: '1.2s' }} />
        <div className="hero-deco-circle small" style={{ bottom: '35%', left: '20%', width: 20, height: 20, animationDelay: '0.7s' }} />

        <div className="hero-floating-icon heart">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
          </svg>
        </div>
        <div className="hero-floating-icon plus">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
        </div>
        <div className="hero-floating-icon star">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
          </svg>
        </div>
        <div className="hero-floating-icon sparkle">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8z"/>
          </svg>
        </div>
      </section>

      {/* Trusted By */}
      <section className="trusted-section">
        <div className="container">
          <p className="trusted-label">Trusted by leading healthcare institutions</p>
          <div className="trusted-marquee">
            <div className="trusted-track">
              {[...Array(2)].map((_, i) => (
                <div className="trusted-logos" key={i}>
                  {['Apollo', 'Fortis', 'Max Care', 'Medanta', 'AIIMS', 'Narayana'].map(name => (
                    <div className="trusted-logo" key={`${i}-${name}`}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
                      </svg>
                      {name}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className={`section features-section${featuresInView ? ' in-view' : ''}`} ref={featuresRef}>
        <div className="container">
          <div className="section-header">
            <h2 className={`${featuresInView ? 'animate-slide-up' : ''}`}>Everything You Need for a Safe Pregnancy</h2>
            <p className={`${featuresInView ? 'animate-slide-up delay-1' : ''}`}>From hospital discovery to emergency support — we've got you covered</p>
          </div>
          <div className="features-grid">
            {[
              { icon: 'hospital', gradient: 'gradient-secondary', title: 'Hospital Discovery', desc: 'Find maternity hospitals near you. Filter by budget, facilities, ratings, and emergency readiness.' },
              { icon: 'bed', gradient: 'gradient-accent', title: 'Bed Booking', desc: 'Book private or shared maternity rooms with real-time availability. Choose your preferred date and duration.' },
              { icon: 'doctor', gradient: 'gradient-primary', title: 'Doctor Selection', desc: 'Browse doctors, check their specializations, and select your preferred OB-GYN for delivery.' },
              { icon: 'ambulance', gradient: 'gradient-warning', title: 'Emergency Support', desc: 'Get immediate ambulance services, emergency protocols, and hospital coordination during critical moments.' },
              { icon: 'chat', gradient: 'gradient-info', title: 'AI Chatbot', desc: 'Get instant answers to all your pregnancy and hospital-related questions through our smart assistant.' },
              { icon: 'shield', gradient: 'gradient-success', title: 'Safe & Secure', desc: 'Your medical data is encrypted and protected. We prioritize your privacy and security.' },
            ].map((f, i) => (
              <div className={`feature-card${featuresInView ? ` animate-slide-up delay-${(i % 3) + 1}` : ''}`} key={f.title}>
                <div className={`feature-icon ${f.gradient}`}>
                  {f.icon === 'hospital' && (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
                    </svg>
                  )}
                  {f.icon === 'bed' && (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/>
                    </svg>
                  )}
                  {f.icon === 'doctor' && (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
                    </svg>
                  )}
                  {f.icon === 'ambulance' && (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 17v-3a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v3"/><path d="M12 12V4a2 2 0 0 1 2-2h4"/><rect x="2" y="17" width="20" height="4" rx="2"/><circle cx="7" cy="19" r="1"/><circle cx="17" cy="19" r="1"/>
                    </svg>
                  )}
                  {f.icon === 'chat' && (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                    </svg>
                  )}
                  {f.icon === 'shield' && (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                    </svg>
                  )}
                </div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className={`section how-it-works${stepsInView ? ' in-view' : ''}`} ref={stepsRef}>
        <div className="container">
          <div className="section-header">
            <h2 className={`${stepsInView ? 'animate-slide-up' : ''}`}>How It Works</h2>
            <p className={`${stepsInView ? 'animate-slide-up delay-1' : ''}`}>Three simple steps to secure your maternity care</p>
          </div>
          <div className="steps-grid">
            {[
              { num: '1', title: 'Create Your Profile', desc: 'Sign up and add your details including medical history, preferences, and requirements.' },
              { num: '2', title: 'Find & Book', desc: 'Search hospitals by budget and location, compare options, and book your maternity bed.' },
              { num: '3', title: 'Stay Supported', desc: 'Access emergency support, contact hospitals, and manage your bookings from your dashboard.' },
            ].map((s, i) => (
              <div className="step-wrapper" key={s.num}>
                {i > 0 && <div className={`step-connector${stepsInView ? ' animate-fade-in' : ''}`}>
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </div>}
                <div className={`step-card${stepsInView ? ` animate-slide-up delay-${(i * 2) + 1}` : ''}`}>
                  <div className="step-number">{s.num}</div>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section testimonials-section">
        <div className="container">
          <div className="section-header">
            <h2>What Mothers Say</h2>
            <p>Hear from mothers who have used Nurtura for their pregnancy journey</p>
          </div>
          <div className="testimonials-carousel">
            <div className="testimonials-track" style={{ transform: `translateX(-${testimonialIdx * 100}%)` }}>
              {testimonials.map((t, i) => (
                <div className="testimonial-card" key={i}>
                  <div className="testimonial-stars">
                    {[...Array(5)].map((_, si) => (
                      <svg key={si} width="16" height="16" viewBox="0 0 24 24" fill="var(--warning)" stroke="var(--warning)" strokeWidth="2">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                      </svg>
                    ))}
                  </div>
                  <p className="testimonial-text">{t.text}</p>
                  <div className="testimonial-author">
                    <div className={`testimonial-avatar ${t.gradient}`}>{t.initial}</div>
                    <div>
                      <strong>{t.name}</strong>
                      <span>{t.tag}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="testimonials-dots">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  className={`testimonial-dot${i === testimonialIdx ? ' active' : ''}`}
                  onClick={() => setTestimonialIdx(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button className="testimonial-nav prev" onClick={() => setTestimonialIdx(prev => (prev - 1 + testimonials.length) % testimonials.length)} aria-label="Previous testimonial">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
            </button>
            <button className="testimonial-nav next" onClick={() => setTestimonialIdx(prev => (prev + 1) % testimonials.length)} aria-label="Next testimonial">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6"/></svg>
            </button>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="section faq-section">
        <div className="container">
          <div className="section-header">
            <h2>Frequently Asked Questions</h2>
            <p>Everything you need to know about Nurtura</p>
          </div>
          <div className="faq-list">
            {faqs.map((faq, i) => (
              <div className={`faq-item${faqOpen === i ? ' open' : ''}`} key={i}>
                <button className="faq-question" onClick={() => setFaqOpen(faqOpen === i ? null : i)}>
                  <span>{faq.q}</span>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 9l6 6 6-6"/>
                  </svg>
                </button>
                <div className="faq-answer">
                  <p>{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section cta-section">
        <div className="container">
          <div className="cta-card">
            <div className="cta-decoration">
              <div className="cta-circle-1" />
              <div className="cta-circle-2" />
              <div className="cta-circle-3" />
              <div className="cta-shape-1" />
              <div className="cta-shape-2" />
            </div>
            <h2 className="animate-slide-up">Ready to Secure Your Maternity Care?</h2>
            <p className="animate-slide-up delay-1">Join thousands of mothers who trust Nurtura for their pregnancy journey.</p>
            <button className="btn btn-accent btn-lg animate-slide-up delay-2" onClick={() => navigate('/signup')}>
              Create Free Account
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <div className="logo">
                <span className="logo-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                  </svg>
                </span>
                <span className="logo-text">Nurtura</span>
              </div>
              <p>AI-Powered Maternal Emergency & Hospital Intelligence Platform</p>
            </div>
            <div className="footer-links">
              <h4>Quick Links</h4>
              <a href="#features">Features</a>
              <a href="#faq">FAQ</a>
              <a href="/login">Sign In</a>
              <a href="/signup">Register</a>
            </div>
            <div className="footer-links">
              <h4>Support</h4>
              <a href="#">Help Center</a>
              <a href="#">Contact Us</a>
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2025 Nurtura. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Back to Top */}
      <button
        className={`back-to-top${showBackToTop ? ' visible' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 15l-6-6-6 6"/>
        </svg>
      </button>
    </div>
  )
}
