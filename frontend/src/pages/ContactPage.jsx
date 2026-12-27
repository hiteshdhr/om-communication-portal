import { useState } from 'react'
import { Phone, MapPin, MessageCircle, Send, CheckCircle2, Clock } from 'lucide-react'
import toast from 'react-hot-toast'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import SEO from '../components/SEO'
import PageHeader from '../components/PageHeader'
import api from '../api'

const WHATSAPP_URL = 'https://wa.me/917217715296?text=Hello%20OM%20Communication,%20I%20would%20like%20to%20book%20a%20site%20visit.'
const MAP_URL = 'https://www.google.com/maps/search/?api=1&query=1%2F4007%20Ram%20Nagar%20Shahdara%20Delhi%20110032'

export default function ContactPage() {
  const [form, setForm] = useState({
    clientName: '',
    phone: '',
    email: '',
    companyName: '',
    facilityType: 'Residential Society',
    servicesRequired: ['CCTV Surveillance'],
    message: '',
  })
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const toggleService = (svc) => {
    setForm(f => ({
      ...f,
      servicesRequired: f.servicesRequired.includes(svc)
        ? f.servicesRequired.filter(s => s !== svc)
        : [...f.servicesRequired, svc]
    }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!form.clientName || !form.phone) {
      toast.error('Please provide your name and phone number.')
      return
    }
    setLoading(true)
    try {
      await api.post('/leads', form)
      setSubmitted(true)
      toast.success('Site visit requested. An engineer will call you to fix a time.')
    } catch (err) {
      toast.error(err.response?.data?.error || 'Submission failed. Please call us directly.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-white)', color: 'var(--text-primary)' }}>
      <SEO
        title="Contact Us & Book a Site Survey | OM Communication"
        description="Get in touch with OM Communication. Call +91 72177 15296, message via WhatsApp, or submit a request for an on-site security and intercom assessment across Delhi-NCR."
        canonical="/contact"
        schema={{
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          name: 'Contact OM Communication',
          description: 'Technical consultations and on-site engineering surveys for security, intercom, and networking systems in Delhi-NCR.'
        }}
      />
      <Navbar />

      <div className="inner-page">
        <PageHeader
          crumbs={[{ label: 'Contact' }]}
          title="Get in touch or book a site visit"
          lede="Speak directly with our technical team to schedule an on-site inspection or request an engineered proposal for your property in Delhi-NCR."
        />

        <div className="ct-grid">
          <aside className="ct-side" aria-label="Phone, WhatsApp and office address">
            <a href="tel:+917217715296" className="ct-channel ct-channel--phone">
              <span className="ct-icon"><Phone size={20} aria-hidden="true" /></span>
              <span>
                <span className="ct-label">Call us</span>
                <span className="ct-value">+91 72177 15296</span>
              </span>
            </a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="ct-channel ct-channel--wa">
              <span className="ct-icon"><MessageCircle size={20} aria-hidden="true" /></span>
              <span>
                <span className="ct-label">Message on WhatsApp</span>
                <span className="ct-value">+91 72177 15296</span>
              </span>
            </a>

            <section className="ct-office" aria-labelledby="ct-office-title">
              <a href={MAP_URL} target="_blank" rel="noopener noreferrer" className="ct-map" aria-label="Open our office location in Google Maps">
                <MapPin size={28} aria-hidden="true" />
                <span>Open in Google Maps</span>
              </a>
              <div className="ct-office-body">
                <h2 id="ct-office-title" className="ct-h2">Our office</h2>
                <address className="ct-address">
                  Om Communication Work<br />
                  1/4007, Ram Nagar, Shahdara<br />
                  Delhi 110032
                </address>
                <h3 className="ct-h3"><Clock size={15} aria-hidden="true" /> Working hours</h3>
                <p className="ct-text">Monday to Saturday, 9:00 AM to 7:30 PM. Sites on an AMC get emergency support outside these hours.</p>
                <h3 className="ct-h3">Areas we cover</h3>
                <p className="ct-text">Delhi, Noida, Greater Noida, Ghaziabad (Indirapuram, Vaishali, Vasundhara), Gurugram and Faridabad.</p>
              </div>
            </section>
          </aside>

          {/* Right Column: Contact / Site Survey Form */}
          <div style={{
            background: 'var(--bg-card)',
            borderRadius: 14,
            border: '1px solid var(--border-color)',
            boxShadow: '0 4px 16px rgba(0,0,0,0.03)',
            padding: 32
          }}>
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '40px 20px' }}>
                <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'rgba(22, 163, 74, 0.1)', border: '2px solid #16A34A', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
                  <CheckCircle2 size={32} color="#16A34A" />
                </div>
                <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: 10 }}>Site visit requested</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: 24 }}>
                  Thank you, <strong>{form.clientName}</strong>. An engineer will call you within one working day to fix a time for the visit.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="btn-secondary"
                >
                  Book another visit
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h2 style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: 6, letterSpacing: '-0.01em' }}>
                  Book a site visit
                </h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginBottom: 24 }}>
                  Fill out the form below and an engineer will schedule a site visit.
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 16 }}>
                  <div style={{ gridColumn: 'span 2' }}>
                    <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 6 }}>Full Name *</label>
                    <input
                      className="form-input"
                      placeholder="e.g. Rajesh Sharma"
                      value={form.clientName}
                      onChange={e => setForm(f => ({ ...f, clientName: e.target.value }))}
                      required
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 6 }}>Phone Number *</label>
                    <input
                      className="form-input"
                      placeholder="+91 98765 43210"
                      value={form.phone}
                      onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                      required
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 6 }}>Email Address</label>
                    <input
                      className="form-input"
                      type="email"
                      placeholder="you@company.com"
                      value={form.email}
                      onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                    />
                  </div>

                  <div style={{ gridColumn: 'span 2' }}>
                    <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 6 }}>Company / Society / RWA Name</label>
                    <input
                      className="form-input"
                      placeholder="e.g. Green Heights RWA or Industrial Plant"
                      value={form.companyName}
                      onChange={e => setForm(f => ({ ...f, companyName: e.target.value }))}
                    />
                  </div>
                </div>

                <div style={{ marginBottom: 16 }}>
                  <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 6 }}>Property / Facility Type</label>
                  <select
                    className="form-input"
                    value={form.facilityType}
                    onChange={e => setForm(f => ({ ...f, facilityType: e.target.value }))}
                  >
                    <option value="Residential Society">Residential Society / High-Rise RWA</option>
                    <option value="Factory / Industrial">Factory / Industrial Plant / Warehouse</option>
                    <option value="Commercial Office">Commercial / Corporate Office</option>
                    <option value="Retail Chain">Retail Chain / Commercial Showroom</option>
                    <option value="Independent Villa">Independent Villa / Kothi</option>
                    <option value="Other Facility">Other Facility</option>
                  </select>
                </div>

                <div style={{ marginBottom: 20 }}>
                  <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 6 }}>Services Required</label>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: 8 }}>
                    {['CCTV Surveillance', 'EPABX & Telecom', 'Video Door Phone', 'Biometric Access', 'AMC Maintenance', 'Structured Cabling'].map(svc => (
                      <button
                        type="button"
                        key={svc}
                        onClick={() => toggleService(svc)}
                        style={{
                          padding: '8px 10px',
                          borderRadius: 8,
                          textAlign: 'left',
                          fontSize: '0.78rem',
                          fontWeight: 600,
                          cursor: 'pointer',
                          background: form.servicesRequired.includes(svc) ? 'var(--bg-blush)' : 'var(--bg-surface)',
                          border: `1px solid ${form.servicesRequired.includes(svc) ? '#B4233C' : 'var(--border-light)'}`,
                          color: form.servicesRequired.includes(svc) ? '#B4233C' : 'var(--text-secondary)',
                          transition: 'all 0.15s'
                        }}
                      >
                        {form.servicesRequired.includes(svc) ? '✓ ' : '+ '}{svc}
                      </button>
                    ))}
                  </div>
                </div>

                <div style={{ marginBottom: 24 }}>
                  <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 6 }}>Project Details / Site Description</label>
                  <textarea
                    className="form-input"
                    rows={3}
                    placeholder="Briefly describe your site challenges, number of towers/entrances, or timeline..."
                    value={form.message}
                    onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                    style={{ resize: 'vertical' }}
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary"
                  style={{ width: '100%', justifyContent: 'center', padding: '12px' }}
                >
                  <Send size={16} /> {loading ? 'Submitting…' : 'Book a site visit'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
