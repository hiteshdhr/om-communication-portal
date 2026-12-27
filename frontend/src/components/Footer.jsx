import { Link } from 'react-router-dom'
import { Phone, MapPin, Shield } from 'lucide-react'
import logo from '../assets/ocw-logo.webp'
import StickyMobileBar from './StickyMobileBar'
import { SERVICE_AREAS } from '../data/serviceAreas'

const SYSTEM_LINKS = [
  { to: '/services/cctv', label: 'CCTV cameras' },
  { to: '/services/epabx', label: 'EPABX and office intercom' },
  { to: '/services/vdp', label: 'Video door phones' },
  { to: '/services/biometrics', label: 'Biometric access control' },
  { to: '/services/networking', label: 'Structured cabling and LAN' },
  { to: '/services/amc', label: 'Maintenance contracts (AMC)' },
]

const SITE_LINKS = [
  { to: '/industries/offices', label: 'Offices' },
  { to: '/industries/factories', label: 'Factories and warehouses' },
  { to: '/industries/residential', label: 'Housing societies and flats' },
  { to: '/industries/retail', label: 'Shops and showrooms' },
  { to: '/industries/schools', label: 'Schools and colleges' },
  { to: '/projects', label: 'Recent installations' },
]

function LinkColumn({ title, links }) {
  return (
    <nav aria-label={title}>
      <h2 className="ft-heading">{title}</h2>
      <ul className="ft-list">
        {links.map(l => (
          <li key={l.to}><Link to={l.to} className="ft-link">{l.label}</Link></li>
        ))}
      </ul>
    </nav>
  )
}

export default function Footer() {
  return (
    <footer className="ft">
      <div className="ft-inner">
        <div className="ft-grid">
          <div>
            <div className="ft-brand">
              <img src={logo} alt="" width={36} height={36} loading="lazy" decoding="async" />
              <div>
                <div className="ft-brand-name">Om Communication Work</div>
                <div className="ft-brand-sub">Security and telecom engineering</div>
              </div>
            </div>
            <p className="ft-about">
              CCTV, EPABX intercoms, access control, structured cabling and maintenance contracts across Delhi-NCR.
            </p>
            <div className="ft-gst"><Shield size={12} aria-hidden="true" /> GSTIN: 07COSPS8901L2ZO</div>
          </div>

          <LinkColumn title="Systems" links={SYSTEM_LINKS} />
          <LinkColumn title="Sites we work on" links={SITE_LINKS} />

          <div>
            <h2 className="ft-heading">Get help</h2>
            <div className="ft-contact">
              <div className="ft-row">
                <MapPin size={15} aria-hidden="true" />
                <span>
                  Serving{' '}
                  {SERVICE_AREAS.map((a, i) => (
                    <span key={a.slug}>
                      {i > 0 && (i === SERVICE_AREAS.length - 1 ? ' & ' : ', ')}
                      <Link to={`/cctv-installation/${a.slug}`} className="ft-link ft-link--underline">
                        {a.name.replace(' (Gurgaon)', '')}
                      </Link>
                    </span>
                  ))}
                </span>
              </div>
              <div className="ft-row">
                <Phone size={15} aria-hidden="true" />
                <a href="tel:+917217715296" className="ft-link ft-phone">+91 72177 15296</a>
              </div>
              <Link to="/complaint" className="ft-link ft-fault">Report a fault</Link>
            </div>
          </div>
        </div>

        <div className="ft-bottom">
          <div>&copy; {new Date().getFullYear()} Om Communication Work. All rights reserved.</div>
          <div className="ft-bottom-links">
            <Link to="/about" className="ft-link">About us</Link>
            <Link to="/contact" className="ft-link">Contact</Link>
            <Link to="/admin/login" className="ft-link">Staff portal</Link>
          </div>
        </div>
      </div>
      <StickyMobileBar />
    </footer>
  )
}
