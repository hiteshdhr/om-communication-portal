import { useState, useEffect, useRef } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import {
  AlertCircle, Search, CheckCircle2, Send, Phone, Camera, DoorOpen, Fingerprint,
  Network, CalendarCheck, Ellipsis, Copy, Check,
} from 'lucide-react'
import api from '../api'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import SEO from '../components/SEO'
import Breadcrumbs from '../components/Breadcrumbs'

const CATEGORIES = [
  { value: 'CCTV Surveillance', label: 'CCTV cameras', icon: Camera },
  { value: 'EPABX / Telecom', label: 'EPABX or intercom', icon: Phone },
  { value: 'Video Door Phone', label: 'Video door phone', icon: DoorOpen },
  { value: 'Biometric Access', label: 'Biometric or access', icon: Fingerprint },
  { value: 'Network / Wiring', label: 'Network or wiring', icon: Network },
  { value: 'AMC / Maintenance', label: 'AMC visit', icon: CalendarCheck },
  { value: 'Other', label: 'Something else', icon: Ellipsis },
]

const PRIORITIES = [
  { value: 'LOW', label: 'Can wait', hint: 'Minor fault, system still works' },
  { value: 'MEDIUM', label: 'Normal', hint: 'Needs a visit soon' },
  { value: 'HIGH', label: 'Urgent', hint: 'Part of the system is down' },
  { value: 'CRITICAL', label: 'System down', hint: 'Nothing is working' },
]
const PRIORITY_LABEL = Object.fromEntries(PRIORITIES.map(p => [p.value, p.label]))

const TICKET_STEPS = [
  { status: 'OPEN', label: 'Logged', next: 'Your complaint is logged. We will assign a technician and call you on the number you gave.' },
  { status: 'ASSIGNED', label: 'Technician assigned', next: 'A technician has been assigned and will call you to arrange the visit.' },
  { status: 'IN_PROGRESS', label: 'Work in progress', next: 'The technician is working on the fault.' },
  { status: 'RESOLVED', label: 'Resolved', next: 'This fault is marked as fixed. If the problem is back, report it again and mention this ticket number.' },
]

const INQUIRY_STATUS = {
  NEW: { label: 'Under review', next: 'Our team will review your request and contact you within one business day.' },
  CONTACTED: { label: 'Team in contact', next: 'We have called or emailed you. Please check your phone and email.' },
  SITE_SURVEY: { label: 'Site survey arranged', next: 'A site visit is being arranged. Our team will confirm the date with you.' },
  REQUIREMENT_CONFIRMED: { label: 'Requirements confirmed', next: 'Your requirements have been confirmed. A quotation is being prepared.' },
  QUOTATION_PREPARING: { label: 'Quotation in progress', next: 'We are preparing your quotation.' },
  QUOTED: { label: 'Quotation sent', next: 'We have sent you a quotation. Check it and tell us if it works for you.' },
  NEGOTIATION: { label: 'Under discussion', next: 'We are working through the final details with you.' },
  WON: { label: 'Order confirmed', next: 'The order has been confirmed. We will contact you to schedule the work.' },
  LOST: { label: 'Enquiry closed', next: 'This enquiry has been closed. Contact us to discuss further.' },
  CANCELLED: { label: 'Cancelled', next: 'This request has been cancelled. Submit a new request to start again.' },
  EXPIRED: { label: 'Expired', next: 'This enquiry has expired. Send a new request if you still need help.' },
}

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
const SUPPORT_PHONE = '+91 72177 15296'
const SUPPORT_TEL = 'tel:+917217715296'

const initialForm = {
  clientName: '', phone: '', installationId: '', issueCategory: '',
  priority: 'MEDIUM', description: '', installationAddress: '',
}

function formatDate(value) {
  return new Date(value).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
}

function trackErrorMessage(err, kind) {
  if (err.response?.status === 404) {
    return kind === 'ticket'
      ? 'No ticket has that number. Check it against your confirmation, for example OCW-1001.'
      : 'No enquiry has that reference. Copy the full code from your booking confirmation.'
  }
  if (err.response?.status === 429) return 'Too many checks in a short time. Wait a minute, then try again.'
  return 'The status could not be loaded. Check your connection and try again.'
}

function Field({ id, label, optional, children }) {
  return (
    <div className="cd-field">
      <label htmlFor={id} className="cd-label">
        {label}{optional && <span className="cd-optional"> (optional)</span>}
      </label>
      {children}
    </div>
  )
}

function CategoryPicker({ value, onChange }) {
  return (
    <fieldset className="cd-fieldset">
      <legend className="cd-label">What has stopped working?</legend>
      <div className="cd-chips">
        {CATEGORIES.map(({ value: v, label, icon: Icon }) => (
          <button key={v} type="button" className="cd-chip" aria-pressed={value === v}
            onClick={() => onChange(value === v ? '' : v)}>
            <Icon size={16} aria-hidden="true" /> {label}
          </button>
        ))}
      </div>
    </fieldset>
  )
}

function PriorityPicker({ value, onChange }) {
  return (
    <fieldset className="cd-fieldset">
      <legend className="cd-label">How urgent is it?</legend>
      <div className="cd-priorities">
        {PRIORITIES.map(p => (
          <label key={p.value} className="cd-priority" data-level={p.value}>
            <input type="radio" name="priority" value={p.value} checked={value === p.value}
              onChange={() => onChange(p.value)} />
            <span className="cd-priority-label">{p.label}</span>
            <span className="cd-priority-hint">{p.hint}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

function ReportForm({ form, setForm, onSubmit, loading, error }) {
  const set = key => e => setForm(f => ({ ...f, [key]: e.target.value }))
  return (
    <form onSubmit={onSubmit} className="cd-card cd-form" noValidate>
      <CategoryPicker value={form.issueCategory} onChange={v => setForm(f => ({ ...f, issueCategory: v }))} />

      <Field id="cd-description" label="Describe the problem">
        <textarea id="cd-description" className="form-input cd-textarea" rows={4} required
          placeholder="For example: 3 of 8 cameras show no video since Monday's power cut."
          value={form.description} onChange={set('description')} />
      </Field>

      <PriorityPicker value={form.priority} onChange={v => setForm(f => ({ ...f, priority: v }))} />

      {form.priority === 'CRITICAL' && (
        <p className="cd-callout">
          <AlertCircle size={16} aria-hidden="true" />
          <span>If the whole system is down, calling is faster: <a href={SUPPORT_TEL}>{SUPPORT_PHONE}</a>.</span>
        </p>
      )}

      <div className="cd-row">
        <Field id="cd-name" label="Your name or site name">
          <input id="cd-name" className="form-input" autoComplete="name" required
            value={form.clientName} onChange={set('clientName')} />
        </Field>
        <Field id="cd-phone" label="Phone number">
          <input id="cd-phone" className="form-input" type="tel" inputMode="tel" autoComplete="tel" required
            placeholder="98765 43210" value={form.phone} onChange={set('phone')} />
        </Field>
      </div>

      <Field id="cd-address" label="Site address" optional>
        <input id="cd-address" className="form-input" autoComplete="street-address"
          placeholder="Society, sector and city" value={form.installationAddress} onChange={set('installationAddress')} />
      </Field>

      <Field id="cd-invoice" label="Invoice or installation number" optional>
        <input id="cd-invoice" className="form-input" placeholder="Printed on your OCW invoice"
          value={form.installationId} onChange={set('installationId')} />
      </Field>

      {error && <p className="cd-error" role="alert"><AlertCircle size={16} aria-hidden="true" /> {error}</p>}

      <button type="submit" disabled={loading} className="btn-primary cd-submit">
        {loading ? 'Submitting complaint…' : <><Send size={16} aria-hidden="true" /> Submit complaint</>}
      </button>
    </form>
  )
}

function StatusRail({ status }) {
  const found = TICKET_STEPS.findIndex(s => s.status === status)
  const current = found === -1 ? TICKET_STEPS.length - 1 : found
  return (
    <ol className="cd-rail" aria-label="Repair progress">
      {TICKET_STEPS.map((step, i) => (
        <li key={step.status} className="cd-rail-step" data-state={i < current ? 'done' : i === current ? 'current' : 'todo'}
          aria-current={i === current ? 'step' : undefined}>
          <span className="cd-rail-dot" aria-hidden="true">{i < current && <Check size={12} />}</span>
          <span className="cd-rail-label">{step.label}</span>
        </li>
      ))}
    </ol>
  )
}

function Detail({ term, children }) {
  return (
    <div className="cd-detail">
      <dt>{term}</dt>
      <dd>{children}</dd>
    </div>
  )
}

function TicketResult({ ticket }) {
  const step = TICKET_STEPS.find(s => s.status === ticket.status) || TICKET_STEPS[TICKET_STEPS.length - 1]
  return (
    <section className="cd-result" aria-live="polite">
      <header className="cd-result-head">
        <h2 className="cd-ticket-no">{ticket.ticketNumber}</h2>
        <p className="cd-result-date">Reported on {formatDate(ticket.createdAt)}</p>
      </header>
      <StatusRail status={ticket.status} />
      <p className="cd-next">{step.next}</p>
      <dl className="cd-details">
        <Detail term="Name">{ticket.clientName}</Detail>
        <Detail term="System">{ticket.issueCategory || 'General'}</Detail>
        <Detail term="Urgency">{PRIORITY_LABEL[ticket.priority] || ticket.priority}</Detail>
        <Detail term="Technician">{ticket.assignedTechnician || 'Not assigned yet'}</Detail>
      </dl>
    </section>
  )
}

function InquiryResult({ inquiry }) {
  const cfg = INQUIRY_STATUS[inquiry.status] || { label: inquiry.status, next: '' }
  const services = inquiry.servicesRequired || []
  return (
    <section className="cd-result" aria-live="polite">
      <header className="cd-result-head">
        <h2 className="cd-inquiry-status">{cfg.label}</h2>
        <p className="cd-result-date">Enquiry sent on {formatDate(inquiry.createdAt)}</p>
      </header>
      {cfg.next && <p className="cd-next">{cfg.next}</p>}
      <dl className="cd-details">
        <Detail term="Reference"><span className="cd-ref">{inquiry.inquiryId}</span></Detail>
        {inquiry.facilityType && <Detail term="Property">{inquiry.facilityType}</Detail>}
        {services.length > 0 && <Detail term="Services">{services.join(', ')}</Detail>}
      </dl>
    </section>
  )
}

function TrackPanel({ value, onChange, onSubmit, loading, error, result }) {
  return (
    <div className="cd-card">
      <form onSubmit={onSubmit} className="cd-track-form">
        <Field id="cd-track" label="Ticket number or enquiry reference">
          <div className="cd-track-row">
            <input id="cd-track" className="form-input cd-track-input" placeholder="OCW-1001" autoCapitalize="characters"
              value={value} onChange={e => onChange(e.target.value)} />
            <button type="submit" disabled={loading || !value.trim()} className="btn-primary">
              <Search size={16} aria-hidden="true" /> {loading ? 'Checking…' : 'Check status'}
            </button>
          </div>
        </Field>
        <p className="cd-help">
          Repair tickets look like OCW-1001. For a booking or quote enquiry, paste the long reference code from your confirmation.
        </p>
      </form>
      {error && <p className="cd-error" role="alert"><AlertCircle size={16} aria-hidden="true" /> {error}</p>}
      {result?.kind === 'ticket' && <TicketResult ticket={result.data} />}
      {result?.kind === 'inquiry' && <InquiryResult inquiry={result.data} />}
    </div>
  )
}

function SubmittedCard({ ticketNumber, onTrack, onAnother }) {
  const [copied, setCopied] = useState(false)
  async function copy() {
    try {
      await navigator.clipboard.writeText(ticketNumber)
      setCopied(true)
    } catch {
      toast.error('Could not copy. Select the number and copy it manually.')
    }
  }
  return (
    <section className="cd-card cd-submitted" role="status">
      <p className="cd-submitted-flag"><CheckCircle2 size={18} aria-hidden="true" /> Complaint submitted</p>
      <h2 className="cd-submitted-title">Your ticket number</h2>
      <div className="cd-stub">
        <span className="cd-stub-no">{ticketNumber}</span>
        <button type="button" className="cd-copy" onClick={copy}>
          {copied ? <><Check size={14} aria-hidden="true" /> Copied</> : <><Copy size={14} aria-hidden="true" /> Copy number</>}
        </button>
      </div>
      <p className="cd-submitted-note">
        Save this number. You will need it to check the repair status, and our technician will quote it when they call.
      </p>
      <div className="cd-submitted-actions">
        <button type="button" className="btn-primary" onClick={onTrack}>Check this ticket's status</button>
        <button type="button" className="btn-secondary" onClick={onAnother}>Report another fault</button>
      </div>
    </section>
  )
}

function SupportAside() {
  return (
    <aside className="cd-aside" aria-label="How complaints are handled">
      <h2 className="cd-aside-title">What happens after you submit</h2>
      <ol className="cd-flow">
        <li><strong>You get a ticket number.</strong> It starts with OCW. Keep it to check progress.</li>
        <li><strong>A technician is assigned</strong> and calls the phone number you gave to arrange a visit.</li>
        <li><strong>The fault is fixed on site</strong> and the ticket is marked resolved.</li>
      </ol>
      <div className="cd-call">
        <p className="cd-call-lead">System completely down?</p>
        <a href={SUPPORT_TEL} className="cd-call-number"><Phone size={18} aria-hidden="true" /> {SUPPORT_PHONE}</a>
        <p className="cd-call-hours">Monday to Saturday, 9:00 AM to 7:30 PM</p>
      </div>
      <p className="cd-aside-foot">
        Want a new installation instead?
        <Link to="/get-help" className="cd-aside-link">Book a site visit</Link>
      </p>
    </aside>
  )
}

const TABS = [['submit', 'Report a fault'], ['track', 'Track a request']]

function Tabs({ tab, onChange }) {
  return (
    <div className="cd-tabs" role="tablist" aria-label="Support desk">
      {TABS.map(([id, label]) => (
        <button key={id} type="button" role="tab" aria-selected={tab === id} className="cd-tab" onClick={() => onChange(id)}>
          {label}
        </button>
      ))}
    </div>
  )
}

export default function ComplaintDesk() {
  const [searchParams] = useSearchParams()
  const [form, setForm] = useState(initialForm)
  const [loading, setLoading] = useState(false)
  const [formError, setFormError] = useState('')
  const [submitted, setSubmitted] = useState(null)
  const [tab, setTab] = useState('submit')

  const [trackId, setTrackId] = useState('')
  const [trackResult, setTrackResult] = useState(null)
  const [trackLoading, setTrackLoading] = useState(false)
  const [trackError, setTrackError] = useState('')
  const latestTrackReq = useRef(0)

  async function fetchStatus(rawId, forcedKind) {
    const id = rawId.trim()
    const kind = forcedKind || (UUID_PATTERN.test(id) ? 'inquiry' : 'ticket')
    const url = kind === 'ticket'
      ? `/tickets/${encodeURIComponent(id.toUpperCase())}`
      : `/leads/${encodeURIComponent(id)}`
    const reqId = ++latestTrackReq.current
    setTrackLoading(true)
    setTrackResult(null)
    setTrackError('')
    try {
      const { data } = await api.get(url)
      if (reqId !== latestTrackReq.current) return
      setTrackResult({ kind, data })
      if (kind === 'ticket') setTrackId(data.ticketNumber)
    } catch (err) {
      if (reqId === latestTrackReq.current) setTrackError(trackErrorMessage(err, kind))
    } finally {
      if (reqId === latestTrackReq.current) setTrackLoading(false)
    }
  }

  useEffect(() => {
    const trackParam = searchParams.get('track')
    if (!trackParam) return
    const kind = searchParams.get('type') === 'inquiry' ? 'inquiry' : 'ticket'
    setTab('track')
    setTrackId(kind === 'ticket' ? trackParam.toUpperCase() : trackParam)
    fetchStatus(trackParam, kind)
  }, [searchParams])

  async function handleSubmit(e) {
    e.preventDefault()
    if (!form.clientName.trim() || !form.phone.trim() || !form.description.trim()) {
      setFormError('Add a description of the problem, your name and a phone number so the technician can reach you.')
      return
    }
    setFormError('')
    setLoading(true)
    try {
      const { data } = await api.post('/tickets', form)
      setSubmitted(data)
      window.scrollTo({ top: 0 })
    } catch (err) {
      setFormError(err.response?.data?.error || 'The complaint was not sent. Check your connection and submit again.')
    } finally {
      setLoading(false)
    }
  }

  function handleTrack(e) {
    e.preventDefault()
    if (trackId.trim()) fetchStatus(trackId)
  }

  function trackSubmitted() {
    const number = submitted.ticketNumber
    setSubmitted(null)
    setForm(initialForm)
    setTab('track')
    setTrackId(number)
    fetchStatus(number, 'ticket')
  }

  function reportAnother() {
    setSubmitted(null)
    setForm(initialForm)
    setTab('submit')
  }

  return (
    <div className="cd-shell form-backdrop">
      <SEO
        title="Report a Fault or Track a Repair | OM Communication"
        description="Report a CCTV, EPABX, intercom or biometric fault to OM Communication, or check the status of a repair ticket or service enquiry in Delhi-NCR."
        canonical="/complaint"
      />
      <Navbar />

      <main className="cd-page">
        <Breadcrumbs items={[{ label: 'Support desk' }]} />
        <header className="cd-head">
          <h1 className="cd-h1">Report a fault or track a repair</h1>
          <p className="cd-lead">
            Tell us what has stopped working and we will send a technician. Already reported it? Check the status with your ticket number.
          </p>
        </header>

        <div className="cd-layout">
          <div className="cd-main">
            {submitted ? (
              <SubmittedCard ticketNumber={submitted.ticketNumber} onTrack={trackSubmitted} onAnother={reportAnother} />
            ) : (
              <>
                <Tabs tab={tab} onChange={setTab} />
                {tab === 'submit' ? (
                  <ReportForm form={form} setForm={setForm} onSubmit={handleSubmit} loading={loading} error={formError} />
                ) : (
                  <TrackPanel value={trackId} onChange={setTrackId} onSubmit={handleTrack}
                    loading={trackLoading} error={trackError} result={trackResult} />
                )}
              </>
            )}
          </div>
          <SupportAside />
        </div>
      </main>

      <Footer />
    </div>
  )
}
