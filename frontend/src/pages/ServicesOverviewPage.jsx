import { Link } from 'react-router-dom'
import { Camera, Phone, DoorOpen, Fingerprint, Network, Wrench, CheckCircle2 } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import SEO from '../components/SEO'
import PageHeader from '../components/PageHeader'
import ClosingCTA from '../components/ClosingCTA'
import { images } from '../assets/imageMap'

const services = [
  {
    icon: Camera,
    title: 'CCTV cameras',
    href: '/services/cctv',
    cta: 'See CCTV options',
    desc: 'IP and HD cameras that record round the clock and show live on your phone.',
    features: ['IP, dome, bullet and PTZ cameras', 'NVR/DVR setup and storage planning', 'Live view on phone and monitor', 'Routine checks under AMC'],
    photo: images.services.cctv.dome,
    alt: 'Dome CCTV camera fitted at a commercial site'
  },
  {
    icon: Phone,
    title: 'EPABX and intercom',
    href: '/services/epabx',
    cta: 'See EPABX options',
    desc: 'Office phone systems and society intercoms, including riser shaft and Krone wiring.',
    features: ['Multi-line and auto-attendant setup', 'Riser shaft and Krone rewiring', 'Beetel standard and display phones', 'Flat-to-gate calling that works'],
    photo: images.services.epabx.hero,
    alt: 'Office EPABX rack and telephone cabling'
  },
  {
    icon: DoorOpen,
    title: 'Video door phones',
    href: '/services/vdp',
    cta: 'See video door phone options',
    desc: 'See and talk to visitors at the door, then open the latch from inside.',
    features: ['IP video door phones for apartments', 'Villa kits with 7-inch screens', 'Night-vision outdoor call units', 'Links to door access control'],
    photo: images.services.vdp.hero,
    alt: 'Indoor video door phone screen'
  },
  {
    icon: Fingerprint,
    title: 'Biometric access control',
    href: '/services/biometrics',
    cta: 'See biometric options',
    desc: 'Fingerprint, face and card readers for attendance and door entry, with logs.',
    features: ['Face and fingerprint readers', 'Automatic attendance records', 'Magnetic locks and turnstiles', 'Entry logs and access rights'],
    photo: images.services.biometrics.hero,
    alt: 'Fingerprint access terminal on a wall'
  },
  {
    icon: Network,
    title: 'Networking and cabling',
    href: '/services/networking',
    cta: 'See networking options',
    desc: 'CAT6 and CAT6A cabling, server racks, patch panels and PoE switches.',
    features: ['D-Link and Schneider cabling', 'Rack and patch panel dressing', 'PoE and managed switches', 'Fluke or continuity testing'],
    photo: images.services.networking.rack,
    alt: 'CAT6 network cabling in a server rack'
  },
  {
    icon: Wrench,
    title: 'AMC and maintenance',
    href: '/services/amc',
    cta: 'See AMC plans',
    desc: 'A yearly contract with scheduled check-ups and priority visits when something breaks.',
    features: ['Scheduled check-up visits', 'Quick technician visits', 'Camera, NVR and power supply checks', 'Breakdown repairs'],
    photo: images.services.amc.rackMaintenance,
    alt: 'OM Communication technician doing a scheduled check on a server rack'
  },
]

export default function ServicesOverviewPage() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-white)', color: 'var(--text-primary)' }}>
      <SEO
        title="CCTV, EPABX, Access Control & Cabling Services in Delhi-NCR | OM Communication"
        description="CCTV, EPABX intercom, video door phones, biometric access, network cabling and AMC for homes, societies, offices and factories in Delhi-NCR."
        canonical="/services"
        schema={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://om-communication-portal.hiteshdheer155.workers.dev/' },
            { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://om-communication-portal.hiteshdheer155.workers.dev/services' }
          ]
        }}
      />
      <Navbar />

      <div className="inner-page">
        <PageHeader
          crumbs={[{ label: "Services" }]}
          title="Security, phone and network systems for your site"
          lede="We design, install and maintain CCTV, intercoms, access control and cabling for homes, housing societies, offices and factories across Delhi-NCR."
        />

        <div className="sg ov-grid band-tint ov-band" data-count={services.length}>
          {services.map(s => (
            <article key={s.title} className="ov-card">
              {s.photo && <img className="ov-img" src={s.photo} alt={s.alt} loading="lazy" />}
              <div className="ov-body">
                <h2 className="ov-title"><s.icon size={18} aria-hidden="true" />{s.title}</h2>
                <p className="ov-desc">{s.desc}</p>
                <ul className="ov-list">
                  {s.features.map(f => (
                    <li key={f}><CheckCircle2 size={14} aria-hidden="true" />{f}</li>
                  ))}
                </ul>
                <Link to={s.href} className="btn-secondary ov-cta">{s.cta}</Link>
              </div>
            </article>
          ))}
        </div>

        <ClosingCTA
          title="Need more than one system?"
          text="We install CCTV, intercoms, access control and cabling together, so one team is answerable for all of it."
        />
      </div>

      <Footer />
    </div>
  )
}
