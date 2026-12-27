import { Link } from 'react-router-dom'
import { PhoneCall } from 'lucide-react'

const DEFAULT_TEXT = "Tell us your site type and what you need. We'll call you to fix a time for an engineer to visit."

// Shared last section for inner pages. One action for new work, the phone
// for people who would rather talk, and a quiet route for existing faults.
export default function ClosingCTA({ title = 'Planning a new installation?', text = DEFAULT_TEXT }) {
  return (
    <section className="cc" aria-labelledby="closing-cta-title">
      <div>
        <h2 id="closing-cta-title" className="cc-title">{title}</h2>
        <p className="cc-text">{text}</p>
      </div>
      <div className="cc-actions">
        <Link to="/get-help" className="btn-primary">Book a site visit</Link>
        <a href="tel:+917217715296" className="btn-secondary">
          <PhoneCall size={15} aria-hidden="true" /> Call +91 72177 15296
        </a>
      </div>
      <p className="cc-fault">
        Something already installed has stopped working? <Link to="/complaint">Report a fault</Link>
      </p>
    </section>
  )
}
