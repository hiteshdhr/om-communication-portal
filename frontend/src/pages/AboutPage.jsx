import { Shield, Users, CheckCircle2 } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import SEO from '../components/SEO'
import PageHeader from '../components/PageHeader'
import ClosingCTA from '../components/ClosingCTA'
import { images } from '../assets/imageMap'

const VALUES = [
  { icon: Shield, title: 'We plan before we sell', desc: 'We check camera angles, cable routes, line counts and power at your site first.' },
  { icon: Users, title: 'Our own technicians', desc: 'Our own staff lay conduit, pull cable, terminate, set up and test every job.' },
]

const INSTALLS = [
  'IP and HD CCTV cameras',
  'EPABX and multi-line office intercoms',
  'Video door phones',
  'Biometric attendance and door access',
  'CAT6 cabling and server racks',
  'AMC with priority repair visits',
]

export default function AboutPage() {
  return (
    <div className="page-root">
      <SEO
        title="About Us | Om Communication Work, CCTV & Security Installers in Delhi-NCR"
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

        <figure className="pg-figure">
          <img
            src={images.about.consultation}
            alt="OCW engineer discussing security and telecom installation requirements with client on-site"
            loading="eager"
          />
          <figcaption>
            <span className="pg-figure-title">We see the site before we quote</span>
            <span className="pg-figure-tag">15+ years in the field</span>
          </figcaption>
        </figure>

        <section className="sp-section band-tint" aria-labelledby="about-how">
          <h2 id="about-how" className="sp-h2">How we work</h2>
          <div className="sg" data-count={VALUES.length}>
            {VALUES.map(v => (
              <div key={v.title} className="sp-card">
                <span className="icon-badge sp-card-icon"><v.icon size={20} aria-hidden="true" /></span>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="sp-section" aria-labelledby="about-installs">
          <h2 id="about-installs" className="sp-h2">What we install</h2>
          <ul className="sp-checks sp-checks--three about-checks">
            {INSTALLS.map(item => (
              <li key={item}><CheckCircle2 size={16} aria-hidden="true" />{item}</li>
            ))}
          </ul>
        </section>

        <ClosingCTA
          title="Planning a new security or phone system?"
          text="Book a site visit and we will come and look at your property anywhere in Delhi-NCR."
        />
      </div>

      <Footer />
    </div>
  )
}
