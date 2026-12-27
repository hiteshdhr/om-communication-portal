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
    title: 'CCTV Surveillance Systems',
    href: '/services/cctv',
    cta: 'See CCTV options',
    desc: 'High-definition IP and analog video surveillance solutions engineered for 24/7 security monitoring, perimeter protection, and high-capacity recording.',
    features: ['IP, Dome, Bullet & PTZ Cameras', 'NVR/DVR Configuration & Storage Planning', 'Remote Mobile & Central Monitor Feeds', 'Preventative AMC Health Checks'],
    photo: images.services.cctv.dome,
    alt: 'Commercial dome CCTV security camera installation'
  },
  {
    icon: Phone,
    title: 'EPABX & Telecom Intercoms',
    href: '/services/epabx',
    cta: 'See EPABX options',
    desc: 'Enterprise PABX systems, multi-line intercoms, Krone module distributions, and riser shaft cabling for high-rises, offices, and factories.',
    features: ['Multi-Line & Auto-Attendant Setup', 'Society Riser Shaft & Krone Overhaul', 'Beetel Standard & Display Extensions', 'Seamless Flat-to-Gate Communication'],
    photo: images.services.epabx.hero,
    alt: 'Enterprise EPABX telecom rack and structured office telephone cabling'
  },
  {
    icon: DoorOpen,
    title: 'Video Door Phone (VDP) Systems',
    href: '/services/vdp',
    cta: 'See video door phone options',
    desc: 'Multi-apartment and villa VDP solutions with high-clarity video panels, two-way audio, and automated door latch integration.',
    features: ['Multi-Apartment IP Video Networks', 'Villa Entry Kits with 7-Inch Screens', 'Night-Vision Outdoor Calling Stations', 'Access Control Integration'],
    photo: images.services.vdp.hero,
    alt: 'Indoor video door phone access verification and communication touchscreen monitor'
  },
  {
    icon: Fingerprint,
    title: 'Biometric Access Control',
    href: '/services/biometrics',
    cta: 'See biometric options',
    desc: 'Multi-modal access control and time-attendance terminals utilizing biometric fingerprint, RFID cards, and verification logs.',
    features: ['Face Recognition & Fingerprint Readers', 'Automated Time & Attendance Logging', 'Magnetic Lock & Turnstile Integration', 'Audit Trail & Entry Permission Sets'],
    photo: images.services.biometrics.hero,
    alt: 'High-accuracy optical fingerprint and biometric access terminal'
  },
  {
    icon: Network,
    title: 'Networking & Structured Cabling',
    href: '/services/networking',
    cta: 'See networking options',
    desc: 'Enterprise CAT6 / CAT6A data & voice cabling, server rack assembly, patch panel dressing, and PoE network infrastructure.',
    features: ['D-Link / Schneider Certified Cabling', 'Server Rack & Patch Panel Dressing', 'PoE Switch & Managed Distribution', 'Fluke / Continuity Certified Testing'],
    photo: images.services.networking.rack,
    alt: 'Structured CAT6 network cabling and server rack installation'
  },
  {
    icon: Wrench,
    title: 'AMC & Maintenance Contracts',
    href: '/services/amc',
    cta: 'See AMC plans',
    desc: 'Comprehensive Annual Maintenance Contracts (AMC) with scheduled preventative audits, priority technician dispatch, and cabling health care.',
    features: ['Scheduled Preventative Audits', 'Prompt Technician Dispatch', 'Camera, NVR & PSU Health Diagnostics', 'Emergency Breakdown Repair'],
    photo: images.services.amc.rackMaintenance,
    alt: 'OM Communication technician conducting scheduled preventative maintenance on server rack'
  },
]

export default function ServicesOverviewPage() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-white)', color: 'var(--text-primary)' }}>
      <SEO
        title="Enterprise Security & Telecom Services | OM Communication"
        description="Explore our full spectrum of enterprise security solutions: CCTV surveillance, EPABX intercom networks, Video Door Phones, biometric access control, networking, and turnkey AMC maintenance in Delhi-NCR."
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

        <div className="sg ov-grid" data-count={services.length}>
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
