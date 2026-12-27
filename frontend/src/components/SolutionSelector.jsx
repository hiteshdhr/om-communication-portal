import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Camera, DoorOpen, PhoneCall, Fingerprint, Network, Wrench, ArrowRight, CheckCircle2 } from 'lucide-react'

const NEEDS = [
  {
    num: '01',
    intent: 'Watch my premises',
    service: 'CCTV cameras',
    desc: 'HD cameras with night vision, on-site recording and live view on your phone.',
    href: '/services/cctv',
    icon: Camera,
    tags: ['IP cameras', 'Recorder', 'Night vision', 'Phone viewing'],
  },
  {
    num: '02',
    intent: 'Check visitors at the door',
    service: 'Video door phones and door locks',
    desc: 'See and talk to visitors, then open the door from the indoor screen.',
    href: '/services/vdp',
    icon: DoorOpen,
    tags: ['Door camera', 'Indoor screen', 'Door release', 'Multi-flat setup'],
  },
  {
    num: '03',
    intent: 'Connect my staff',
    service: 'EPABX and office intercom',
    desc: 'Phone exchanges that share your lines across desks, plus intercoms for societies.',
    href: '/services/epabx',
    icon: PhoneCall,
    tags: ['Phone exchange', 'Intercom', 'Riser cabling', 'Call menu'],
  },
  {
    num: '04',
    intent: 'Track staff attendance',
    service: 'Biometric attendance and access',
    desc: 'Face and fingerprint readers that open doors and keep attendance records for HR.',
    href: '/services/biometrics',
    icon: Fingerprint,
    tags: ['Face reader', 'Fingerprint', 'Magnetic locks', 'Shift reports'],
  },
  {
    num: '05',
    intent: 'Sort out my office network',
    service: 'Structured cabling and LAN',
    desc: 'CAT6 cabling, tidy server racks, patch panels and Gigabit PoE switches.',
    href: '/services/networking',
    icon: Network,
    tags: ['CAT6 cabling', 'Server racks', 'PoE switches', 'Conduit work'],
  },
  {
    num: '06',
    intent: 'Look after existing systems',
    service: 'Annual maintenance contracts (AMC)',
    desc: 'Scheduled check-ups, lens cleaning, power checks and priority breakdown visits.',
    href: '/services/amc',
    icon: Wrench,
    tags: ['Scheduled visits', 'Priority visits', 'Cleaning', 'Repairs'],
  },
]

export default function SolutionSelector() {
  const [selectedNum, setSelectedNum] = useState(NEEDS[0].num)
  const activeNeed = NEEDS.find(n => n.num === selectedNum) || NEEDS[0]

  return (
    <section
      aria-labelledby="solution-selector-heading"
      style={{
        padding: 'clamp(56px, 7vw, 88px) 0',
        background: 'var(--bg-white)',
        borderBottom: '1px solid var(--border-light)',
        transition: 'background-color 0.3s ease',
      }}
    >
      <div style={{ maxWidth: 1240, margin: '0 auto', padding: '0 clamp(16px, 4vw, 32px)' }}>
        {/* Header */}
        <motion.div
          style={{ marginBottom: 40 }}
        >
                    <h2
            id="solution-selector-heading"
            style={{
              fontFamily: "'Manrope', 'Inter', sans-serif",
              fontSize: 'clamp(1.8rem, 4vw, 3rem)',
              fontWeight: 900,
              color: 'var(--text-primary)',
              letterSpacing: '-0.03em',
              margin: '0 0 10px',
            }}
          >
            What does your business need?
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', margin: 0, maxWidth: 620 }}>
            Pick what you want to sort out and we’ll show the system that does it.
          </p>
        </motion.div>

        {/* Interactive Selector Layout */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.2fr 1fr',
          gap: 32,
          alignItems: 'stretch',
        }} className="selector-grid">
          
          {/* Left Column: Numbered List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {NEEDS.map((item) => {
              const isSelected = item.num === selectedNum
              return (
                <button
                  key={item.num}
                  onClick={() => setSelectedNum(item.num)}
                  aria-pressed={isSelected}
                  className="sel-option"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '14px 18px',
                    background: isSelected ? 'var(--red-light)' : 'var(--bg-card)',
                    border: `1px solid ${isSelected ? 'rgba(180, 35, 60, 0.35)' : 'var(--border-light)'}`,
                    borderLeft: `4px solid ${isSelected ? 'var(--red-primary)' : 'var(--border-light)'}`,
                    borderRadius: 8,
                    cursor: 'pointer',
                    textAlign: 'left',
                    transition: 'all 0.15s ease',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                    <div>
                      <div style={{
                        fontSize: '0.95rem',
                        fontWeight: isSelected ? 800 : 700,
                        color: isSelected ? 'var(--text-primary)' : 'var(--text-primary)',
                      }}>
                        {item.intent}
                      </div>
                      <div style={{
                        fontSize: '0.78rem',
                        color: isSelected ? 'var(--red-primary)' : 'var(--text-muted)',
                        fontWeight: isSelected ? 600 : 400,
                      }}>
                        {item.service}
                      </div>
                    </div>
                  </div>

                  <ArrowRight
                    size={16}
                    color={isSelected ? 'var(--red-primary)' : 'var(--text-muted)'}
                    style={{
                      transform: isSelected ? 'translateX(3px)' : 'none',
                      transition: 'transform 0.2s',
                    }}
                  />
                </button>
              )
            })}
          </div>

          {/* Right Column: Editorial Solution Preview Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeNeed.num}
              initial={{ opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              transition={{ duration: 0.2 }}
              style={{
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-light)',
                borderRadius: 12,
                padding: 'clamp(24px, 3.5vw, 36px)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '4px 10px',
                  borderRadius: 4,
                  background: 'var(--red-light)',
                  border: '1px solid rgba(180, 35, 60, 0.15)',
                  fontSize: '0.8rem',
                  fontWeight: 800,
                  color: 'var(--red-primary)',
                  marginBottom: 16,
                }}>
                  Recommended system
                </div>

                <h3 style={{
                  fontFamily: "'Manrope', 'Inter', sans-serif",
                  fontSize: '1.4rem',
                  fontWeight: 900,
                  color: 'var(--text-primary)',
                  margin: '0 0 12px',
                  letterSpacing: '-0.02em',
                }}>
                  {activeNeed.service}
                </h3>

                <p style={{
                  color: 'var(--text-secondary)',
                  fontSize: '0.95rem',
                  lineHeight: 1.65,
                  margin: '0 0 24px',
                }}>
                  {activeNeed.desc}
                </p>

                {/* Key Technical Highlights */}
                <div style={{ marginBottom: 28 }}>
                  <div style={{
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    color: 'var(--text-primary)',
                    marginBottom: 10,
                  }}>
                    What’s included
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {activeNeed.tags.map(tag => (
                      <span
                        key={tag}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 4,
                          padding: '4px 10px',
                          borderRadius: 4,
                          background: 'var(--bg-card)',
                          border: '1px solid var(--border-light)',
                          color: 'var(--text-primary)',
                          fontSize: '0.78rem',
                          fontWeight: 600,
                        }}
                      >
                        <CheckCircle2 size={13} color="var(--red-primary)" />
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <Link
                  to={activeNeed.href}
                  className="btn-primary"
                  style={{ flex: '1 1 180px' }}
                >
                  See this system
                </Link>
                <Link
                  to="/get-help"
                  className="btn-secondary"
                  style={{ flex: '1 1 120px' }}
                >
                  Book a site visit
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .selector-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
