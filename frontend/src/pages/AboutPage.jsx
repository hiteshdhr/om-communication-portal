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
        description="Learn about Om Communication Work (OCW), an enterprise security, CCTV surveillance, EPABX telecom, and turnkey infrastructure service provider serving Delhi-NCR."
        canonical="/about"
      />
      <Navbar />

      <div className="inner-page">
        <PageHeader
          crumbs={[{ label: 'About Us' }]}
          title="Security & Communication Infrastructure"
          lede="Om Communication Work is a full-lifecycle turnkey engineering provider specializing in on-site security assessment, system design, hardware installation, and long-term AMC maintenance across Delhi-NCR."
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
                Engineering Focus
              </div>
              <div style={{ fontWeight: 800, fontSize: '1.05rem' }}>
                On-Site Surveys &amp; Direct Field Execution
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
              15+ Years Field Track Record
            </div>
          </div>
        </div>

        {/* Story / Values Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, marginBottom: 48 }}>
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
              Solution-First Engineering
            </h2>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.65, fontSize: '0.9rem', margin: 0 }}>
              We do not sell boxed products blindly. Every installation begins with a detailed on-site assessment of viewing angles, conduit pathways, line counts, and power loads to engineer an optimal layout.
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
              Dedicated Field Teams
            </h2>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.65, fontSize: '0.9rem', margin: 0 }}>
              Our in-house technicians handle conduit laying, cable pulling, patch panel termination, device calibration, and testing directly, ensuring quality control from start to finish.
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
            Core Systems &amp; Disciplines
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 12 }}>
            {[
              'IP & HD Analog CCTV Surveillance Systems',
              'EPABX Intercom & Multi-Line Office Exchanges',
              'Video Door Phone (VDP) Entry Infrastructure',
              'Biometric Attendance & Access Control Terminals',
              'CAT6 Structured Cabling & Server Rack Dressing',
              'Annual Maintenance Contracts (AMC) with Priority Service Response',
            ].map(item => (
              <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <CheckCircle2 size={16} color="#B4233C" />
                <span style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-primary)' }}>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <ClosingCTA
          title="Ready to plan your security or telecom installation?"
          text="Contact our engineering team to schedule a physical site inspection anywhere in Delhi-NCR."
        />
      </div>

      <Footer />
    </div>
  )
}
