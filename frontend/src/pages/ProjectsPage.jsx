import { Building2, Factory, Home, ShoppingBag, CheckCircle2 } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import SEO from '../components/SEO'
import PageHeader from '../components/PageHeader'
import ClosingCTA from '../components/ClosingCTA'
import { images } from '../assets/imageMap'

const projects = [
  {
    title: '84-Floor Multi-Tower Residential Complex',
    sector: 'Residential High-Rise Society',
    location: 'Ghaziabad, Uttar Pradesh',
    photo: images.projects.telecomCabinet,
    alt: 'Multi-tower vertical riser shaft telephone cabling and Krone module overhaul',
    icon: Home,
    requirement: 'Complex was suffering from extensive intercom line noise, cross-talk, and failed extensions across vertical shafts.',
    solution: 'Engineered a complete vertical riser shaft overhaul with fresh multi-pair telephone cabling, replaced rusted Krone distribution modules on every floor, and integrated an updated central security console.',
    servicesDeployed: ['Riser Shaft Cabling', 'Krone Module Distribution Overhaul', 'Multi-Line EPABX Network', 'Dedicated Guard Console'],
    outcome: '100% flat-to-gate communication restored across all towers with active preventative AMC.'
  },
  {
    title: 'Heavy Industrial Manufacturing Plant',
    sector: 'Industrial & Manufacturing',
    location: 'Delhi-NCR',
    photo: images.projects.factory,
    alt: 'Heavy industrial manufacturing factory perimeter CCTV surveillance and biometric attendance',
    icon: Factory,
    requirement: 'Need for high-definition 24/7 boundary surveillance, perimeter intrusion monitoring, and shift-based workforce time-attendance.',
    solution: 'Deployed a 48-channel IP surveillance network with 4MP smart infrared bullet cameras, industrial surge-suppressed server racks, and biometric attendance terminals.',
    servicesDeployed: ['4MP IP CCTV Surveillance', 'Perimeter IR Night Vision', 'Biometric Attendance Terminals', 'Heavy-Duty Metallic Conduit Wiring'],
    outcome: 'Continuous recording reliability maintained over 3+ consecutive years on AMC contract.'
  },
  {
    title: 'Multi-Story Corporate Headquarters',
    sector: 'Commercial Office',
    location: 'Noida, Uttar Pradesh',
    photo: images.projects.networkRack,
    alt: 'Corporate server room structured CAT6 network rack and patch panel installation',
    icon: Building2,
    requirement: 'Executive intercom communication across multiple departmental floors, smart biometric glass door access, and aesthetic concealed cabling.',
    solution: 'Installed a multi-extension office PABX with auto-attendant routing, electromagnetic glass-door lock brackets with RFID/fingerprint readers, and structured CAT6 cabling throughout workstation zones.',
    servicesDeployed: ['Multi-Extension Office PABX', 'Frameless Glass Door Access Control', 'Structured CAT6 Cabling', 'Server Rack Integration'],
    outcome: 'Seamless departmental communication and strict access control for executive zones.'
  },
  {
    title: '24-Channel IP Surveillance Network for Gated Society',
    sector: 'Residential RWA',
    location: 'Delhi-NCR',
    photo: images.industries.residential.cctv,
    alt: 'Perimeter and gate surveillance camera deployment for residential gated society',
    icon: Home,
    requirement: 'Upgrading aged analog cameras with blindspots at society perimeter gates, parks, basement parking, and clubhouse.',
    solution: 'Designed and installed a high-speed 24-channel IP camera network with dedicated PoE switches, high-capacity NVR storage for 30+ days recording, and central security guard monitoring.',
    servicesDeployed: ['24-Ch IP CCTV Network', 'PoE Network Infrastructure', 'High-Capacity NVR Server', 'Security Room Video Setup'],
    outcome: 'Complete elimination of vehicular and pedestrian blindspots at society access gates.'
  },
  {
    title: 'Multi-Location Commercial Retail Outlets',
    sector: 'Retail Chains & Outlets',
    location: 'NCR Region',
    photo: images.industries.commercial.monitoring,
    alt: 'Commercial retail store high-detail surveillance and POS monitoring setup',
    icon: ShoppingBag,
    requirement: 'High-detail billing counter monitoring, staff attendance logging, and centralized remote mobile viewing across multiple store branches.',
    solution: 'Installed compact dome IP cameras with specialized focal lenses on POS cash counters, employee biometric terminals at staff entries, and centralized multi-site remote feeds for executive management.',
    servicesDeployed: ['POS Counter Detail CCTV', 'Staff Biometric Terminals', 'Centralized Mobile Remote Feeds', 'Preventative Store AMC'],
    outcome: 'Real-time multi-branch visibility and enhanced transaction dispute resolution.'
  },
]

export default function ProjectsPage() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-white)', color: 'var(--text-primary)' }}>
      <SEO
        title="Featured Projects & Infrastructure Deployments | OM Communication"
        description="Explore verified case studies of turnkey security, CCTV surveillance, EPABX society intercom overhauls, and access control deployments across Delhi-NCR."
        canonical="/projects"
        schema={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://om-communication-portal.hiteshdheer155.workers.dev/' },
            { '@type': 'ListItem', position: 2, name: 'Projects', item: 'https://om-communication-portal.hiteshdheer155.workers.dev/projects' }
          ]
        }}
      />
      <Navbar />

      <div className="inner-page">
        <PageHeader
          crumbs={[{ label: "Projects" }]}
          title="Featured Deployments & Field Case Studies"
          lede="Verified on-site engineering projects demonstrating how OM Communication delivers turnkey surveillance, intercom overhauls, biometric access, and structured cabling across Delhi-NCR."
        />

        {/* Turnkey Project Team Primary Showcase */}
        <div style={{
          borderRadius: 16,
          overflow: 'hidden',
          border: '1px solid var(--border-light)',
          marginBottom: 48,
          position: 'relative',
          background: '#17191D',
          maxHeight: 380,
        }}>
          <img
            src={images.projects.hero}
            alt="Turnkey project execution engineering team on-site at commercial facility deployment"
            style={{ width: '100%', height: 360, objectFit: 'cover', objectPosition: 'center 30%', opacity: 0.85 }}
            loading="eager"
          />
          <div style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to top, rgba(23,25,29,0.95) 0%, rgba(23,25,29,0.3) 50%, transparent 100%)',
          }} />
          <div style={{
            position: 'absolute',
            bottom: 24,
            left: 28,
            right: 28,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: 16
          }}>
            <div>
              <div style={{ color: '#FFFFFF', fontWeight: 800, fontSize: '1.3rem' }}>
                End-to-End Survey, System Design, Conduit Installation, Commissioning & Handover
              </div>
            </div>
            <div style={{
              background: 'rgba(255,255,255,0.12)',
              backdropFilter: 'blur(8px)',
              border: '1px solid rgba(255,255,255,0.2)',
              borderRadius: 8,
              padding: '8px 16px',
              color: '#FFFFFF',
              fontSize: '0.8125rem',
              fontWeight: 600
            }}>
              Zero Subcontractors • 100% In-House Technical Team
            </div>
          </div>
        </div>

        {/* Project Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 32, marginBottom: 60 }}>
          {projects.map((p, idx) => (
            <div
              key={p.title}
              style={{
                background: 'var(--bg-card)',
                borderRadius: 14,
                border: '1px solid var(--border-color)',
                boxShadow: '0 4px 16px rgba(0,0,0,0.03)',
                padding: '32px',
                transition: 'all 0.2s ease'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12, marginBottom: 20 }}>
                <div>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--red-primary)', fontSize: '0.8125rem', fontWeight: 700, marginBottom: 6 }}>
                    <p.icon size={15} /> {p.sector} • {p.location}
                  </div>
                  <h2 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--text-primary)', margin: 0, letterSpacing: '-0.01em' }}>
                    {p.title}
                  </h2>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24, marginBottom: 20, alignItems: 'center' }}>
                <div style={{
                  borderRadius: 10,
                  overflow: 'hidden',
                  height: 200,
                  border: '1px solid var(--border-light)',
                  position: 'relative'
                }}>
                  <img
                    src={p.photo}
                    alt={p.alt}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center' }}
                    loading="lazy"
                  />
                </div>

                <div>
                  <div style={{ marginBottom: 16 }}>
                    <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>
                      The Requirement & Site Challenge:
                    </div>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6, margin: 0 }}>
                      {p.requirement}
                    </p>
                  </div>

                  <div>
                    <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--red-primary)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>
                      The OM Communication Solution:
                    </div>
                    <p style={{ color: 'var(--text-primary)', fontSize: '0.9rem', lineHeight: 1.6, margin: 0, fontWeight: 500 }}>
                      {p.solution}
                    </p>
                  </div>
                </div>
              </div>

              <div style={{
                background: 'var(--bg-surface)',
                borderRadius: 10,
                padding: '16px 20px',
                border: '1px solid var(--border-color)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 16
              }}>
                <div>
                  <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 6 }}>
                    Services Deployed:
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {p.servicesDeployed.map(s => (
                      <span key={s} style={{
                        background: 'var(--bg-card)',
                        border: '1px solid var(--border-light)',
                        color: 'var(--text-primary)',
                        fontSize: '0.78rem',
                        fontWeight: 600,
                        padding: '3px 10px',
                        borderRadius: 6
                      }}>
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div style={{ fontSize: '0.85rem', color: '#059669', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <CheckCircle2 size={16} color="#059669" /> {p.outcome}
                </div>
              </div>
            </div>
          ))}
        </div>

        <ClosingCTA
          title="Have a similar requirement?"
          text="Our engineers will look at your site layout and cable routes, then send a proposal with clear pricing."
        />
      </div>

      <Footer />
    </div>
  )
}
