import { Phone, MessageCircle, CalendarCheck } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'

// Pages that already put a form in front of the visitor don't need the bar.
const FORM_PAGES = ['/contact', '/quote', '/get-help', '/complaint']

const WHATSAPP_URL = 'https://wa.me/917217715296?text=Hello%20Om%20Communication%20Work,%20I%20would%20like%20to%20book%20a%20site%20visit.'

export default function StickyMobileBar() {
  const { pathname } = useLocation()
  if (FORM_PAGES.some(p => pathname === p || pathname.startsWith(`${p}/`))) return null

  return (
    <nav className="mobile-sticky-bar" aria-label="Quick contact">
      <a href="tel:+917217715296" className="msb-item">
        <Phone size={17} aria-hidden="true" className="msb-icon-call" />
        <span>Call</span>
      </a>
      <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="msb-item">
        <MessageCircle size={17} aria-hidden="true" className="msb-icon-wa" />
        <span>WhatsApp</span>
      </a>
      <Link to="/get-help" className="msb-item msb-item--primary">
        <CalendarCheck size={17} aria-hidden="true" />
        <span>Book a site visit</span>
      </Link>
    </nav>
  )
}
