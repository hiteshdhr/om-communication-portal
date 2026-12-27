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

function ProjectCard({ p }) {
  return (
    <article className="pj-card">
      <img className="pj-img" src={p.photo} alt={p.alt} loading="lazy" />
      <div className="pj-body">
        <p className="pj-meta">
          <span className="icon-badge icon-badge--sm"><p.icon size={16} aria-hidden="true" /></span>
          {p.sector}, {p.location}
        </p>
        <h2 className="pj-title">{p.title}</h2>
        <dl className="pj-facts">
          <div><dt>What the site needed</dt><dd>{p.requirement}</dd></div>
          <div><dt>What we did</dt><dd>{p.solution}</dd></div>
        </dl>
        <ul className="pj-chips" aria-label="What we installed">
          {p.servicesDeployed.map(item => <li key={item}>{item}</li>)}
        </ul>
        <p className="pj-outcome"><CheckCircle2 size={16} aria-hidden="true" />{p.outcome}</p>
      </div>
    </article>
  )
}

export default function ProjectsPage() {
  return (
    <div className="page-root">
      <SEO
        title="Featured Projects & Infrastructure Deployments | OM Communication"
        description="CCTV, society intercom, access control and cabling jobs we have done across Delhi-NCR: what each site needed and what we installed."
        canonical="/projects"
      />
      <Navbar />

      <div className="inner-page">
        <PageHeader
          crumbs={[{ label: 'Projects' }]}
          title="Recent installations across Delhi-NCR"
          lede="A selection of real jobs: what the site needed, what we installed, and how it turned out."
        />

        <figure className="pg-figure pg-figure--dim">
          <img
            src={images.projects.hero}
            alt="OM Communication team working on site at a commercial building"
            loading="eager"
          />
          <figcaption>
            <span className="pg-figure-title">Survey, planning, wiring, testing and handover by one team</span>
            <span className="pg-figure-tag">Every job done by our own technicians, never subcontracted</span>
          </figcaption>
        </figure>

        <section className="sp-section band-tint" aria-label="Project list">
          <div className="pj-list">
            {projects.map(p => <ProjectCard key={p.title} p={p} />)}
          </div>
        </section>

        <ClosingCTA
          title="Have a similar requirement?"
          text="We will check your site and cable routes, then send you a written quote."
        />
      </div>

      <Footer />
    </div>
  )
}
