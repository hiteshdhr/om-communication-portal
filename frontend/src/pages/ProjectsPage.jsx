import { Building2, Factory, Home, ShoppingBag, CheckCircle2 } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import SEO from '../components/SEO'
import PageHeader from '../components/PageHeader'
import ClosingCTA from '../components/ClosingCTA'
import { images } from '../assets/imageMap'

const projects = [
  {
    title: '84-floor multi-tower residential complex',
    sector: 'High-rise housing society',
    location: 'Ghaziabad, Uttar Pradesh',
    photo: images.projects.telecomCabinet,
    alt: 'Riser shaft telephone cabling and Krone modules in a multi-tower society',
    icon: Home,
    requirement: 'Intercom lines across the towers had noise, cross-talk and dead extensions.',
    solution: 'We rewired the riser shafts with new multi-pair cable, replaced rusted Krone modules on every floor and fitted a new guard console.',
    servicesDeployed: ['Riser shaft cabling', 'Krone module replacement', 'Multi-line EPABX', 'Guard console'],
    outcome: 'Every flat can call the gate again, in all towers, now on AMC.'
  },
  {
    title: 'Manufacturing plant',
    sector: 'Factory',
    location: 'Delhi-NCR',
    photo: images.projects.factory,
    alt: 'Boundary CCTV cameras and biometric attendance at a manufacturing plant',
    icon: Factory,
    requirement: 'The plant needed 24/7 boundary cameras, intrusion checks and shift-wise attendance.',
    solution: 'We put in a 48-channel IP system with 4MP infrared bullet cameras, surge-protected racks and biometric attendance terminals.',
    servicesDeployed: ['4MP IP cameras', 'Night vision on the boundary', 'Biometric attendance', 'Metal conduit wiring'],
    outcome: 'Recording has run without breaks for 3+ years on AMC.'
  },
  {
    title: 'Multi-storey corporate head office',
    sector: 'Office',
    location: 'Noida, Uttar Pradesh',
    photo: images.projects.networkRack,
    alt: 'Server room CAT6 network rack and patch panel installation',
    icon: Building2,
    requirement: 'Intercom between department floors, biometric locks on glass doors and wiring kept out of sight.',
    solution: 'We installed an office PABX with auto-attendant, magnetic locks with RFID and fingerprint readers on the glass doors, and CAT6 cabling to the workstations.',
    servicesDeployed: ['Office PABX', 'Glass door access control', 'CAT6 cabling', 'Server rack'],
    outcome: 'Departments call each other easily and only approved staff enter executive areas.'
  },
  {
    title: '24-channel IP camera system for a gated society',
    sector: 'Housing society (RWA)',
    location: 'Delhi-NCR',
    photo: images.industries.residential.cctv,
    alt: 'Gate and boundary cameras at a gated housing society',
    icon: Home,
    requirement: 'Old analog cameras left blind spots at the gates, parks, basement parking and clubhouse.',
    solution: 'We fitted a 24-channel IP system with PoE switches, an NVR holding 30+ days of recording and a guard room monitor.',
    servicesDeployed: ['24-channel IP cameras', 'PoE switches', 'NVR storage', 'Guard room monitor'],
    outcome: 'No more blind spots for vehicles or people at the society gates.'
  },
  {
    title: 'Retail outlets in several locations',
    sector: 'Retail chain',
    location: 'NCR Region',
    photo: images.industries.commercial.monitoring,
    alt: 'Cameras over the billing counter in a retail store',
    icon: ShoppingBag,
    requirement: 'The owners wanted clear views of billing counters, staff attendance and phone access to every branch.',
    solution: 'We fitted dome IP cameras with the right lenses over the cash counters, biometric terminals at staff entries and one remote view for all branches.',
    servicesDeployed: ['Cash counter cameras', 'Staff biometric terminals', 'Phone view of all branches', 'Store AMC'],
    outcome: 'Owners see every branch live and can check billing disputes on video.'
  },
]

export default function ProjectsPage() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-white)', color: 'var(--text-primary)' }}>
      <SEO
        title="Featured Projects & Infrastructure Deployments | OM Communication"
        description="CCTV, society intercom, access control and cabling jobs we have done across Delhi-NCR: what each site needed and what we installed."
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
          title="Recent installations across Delhi-NCR"
          lede="A selection of real jobs: what the site needed, what we installed, and how it turned out."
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
            alt="OM Communication team working on site at a commercial building"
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
                Survey, planning, wiring, testing and handover by one team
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
              Every job done by our own technicians, never subcontracted
            </div>
          </div>
        </div>

        {/* Project Cards */}
        <div className="band-tint ov-band" style={{ display: 'flex', flexDirection: 'column', gap: 32, marginBottom: 60 }}>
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
                    <p.icon size={15} /> {p.sector}, {p.location}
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
                      What the site needed
                    </div>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6, margin: 0 }}>
                      {p.requirement}
                    </p>
                  </div>

                  <div>
                    <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--red-primary)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>
                      What we did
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
                    What we installed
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
          text="We will check your site and cable routes, then send you a written quote."
        />
      </div>

      <Footer />
    </div>
  )
}
