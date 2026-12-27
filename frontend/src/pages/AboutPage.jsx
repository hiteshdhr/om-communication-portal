import { Shield, Users, CheckCircle2 } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import SEO from '../components/SEO'
import PageHeader from '../components/PageHeader'
import ClosingCTA from '../components/ClosingCTA'
import { images } from '../assets/imageMap'

export default function AboutPage() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-white)', color: 'var(--text-primary)' }}>
      <SEO
        title="About Us | Om Communication Work — Enterprise Security & Infrastructure Solutions"
        description="Om Communication Work (OCW) installs and maintains CCTV, EPABX intercoms, video door phones, biometric access and cabling across Delhi-NCR."
        canonical="/about"
      />
      <Navbar />

      <div className="inner-page">
        <PageHeader
          crumbs={[{ label: 'About Us' }]}
          title="Security and phone systems, fitted by our own team"
          lede="We visit your site, plan the system, install it ourselves and look after it on an AMC. We work across Delhi-NCR."
        />

        {/* Real Consultation Showcase Visual */}
        <div style={{
          borderRadius: 14,
          overflow: 'hidden',
          border: '1px solid var(--border-color)',
          marginBottom: 48,
          position: 'relative',
          maxHeight: 380,
          boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
        }}>
          <img
            src={images.about.consultation}
            alt="OCW engineer discussing security and telecom installation requirements with client on-site"
            style={{ width: '100%', height: 380, objectFit: 'cover', objectPosition: 'center 35%' }}
            loading="eager"
          />
          <div style={{
            position: 'absolute',
            bottom: 16,
            left: 16,
            right: 16,
            background: 'rgba(23, 25, 29, 0.9)',
            backdropFilter: 'blur(8px)',
            borderRadius: 8,
            padding: '12px 18px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 12,
            color: '#FFFFFF',
          }}>
            <div>
              <div style={{ color: 'var(--text-on-dark-sub)', fontWeight: 700, fontSize: '0.8rem' }}>
                How we work
              </div>
              <div style={{ fontWeight: 800, fontSize: '1.05rem' }}>
                We see the site before we quote
              </div>
            </div>
            <div style={{
              background: '#22262C',
              border: '1px solid #2D323B',
              borderRadius: 6,
              padding: '6px 12px',
              fontSize: '0.78rem',
              fontWeight: 700,
              color: 'var(--text-on-dark-sub)',
            }}>
              15+ years in the field
            </div>
          </div>
        </div>

        {/* Story / Values Grid */}
        <div className="band-tint ov-band" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, marginBottom: 48 }}>
          <div className="clean-card" style={{ padding: 28 }}>
            <div style={{
              width: 42,
              height: 42,
              borderRadius: 8,
              background: 'var(--accent-subtle)',
              border: '1px solid rgba(180, 35, 60, 0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 16,
            }}>
              <Shield size={20} color="#B4233C" />
            </div>
            <h2 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: 8, color: 'var(--text-primary)' }}>
              We plan before we sell
            </h2>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.65, fontSize: '0.9rem', margin: 0 }}>
              We check camera angles, cable routes, line counts and power at your site first.
            </p>
          </div>

          <div className="clean-card" style={{ padding: 28 }}>
            <div style={{
              width: 42,
              height: 42,
              borderRadius: 8,
              background: 'var(--accent-subtle)',
              border: '1px solid rgba(180, 35, 60, 0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 16,
            }}>
              <Users size={20} color="#B4233C" />
            </div>
            <h2 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: 8, color: 'var(--text-primary)' }}>
              Our own technicians
            </h2>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.65, fontSize: '0.9rem', margin: 0 }}>
              Our own staff lay conduit, pull cable, terminate, set up and test every job.
            </p>
          </div>
        </div>

        {/* Technical Capabilities Checklist */}
        <div style={{
          background: 'var(--bg-section)',
          border: '1px solid var(--border-color)',
          borderRadius: 12,
          padding: 'clamp(24px, 4vw, 36px)',
          marginBottom: 48,
        }}>
          <h2 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: 16, color: 'var(--text-primary)' }}>
            What we install
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 12 }}>
            {[
              'IP and HD CCTV cameras',
              'EPABX and multi-line office intercoms',
              'Video door phones',
              'Biometric attendance and door access',
              'CAT6 cabling and server racks',
              'AMC with priority repair visits',
            ].map(item => (
              <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <CheckCircle2 size={16} color="#B4233C" />
                <span style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-primary)' }}>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <ClosingCTA
          title="Planning a new security or phone system?"
          text="Book a site visit and we will come and look at your property anywhere in Delhi-NCR."
        />
      </div>

      <Footer />
    </div>
  )
}
