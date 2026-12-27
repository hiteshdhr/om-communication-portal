import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  CheckCircle2, ChevronDown, Phone, Building2, Factory, GraduationCap, Home, Hotel,
  Landmark, MapPin, Stethoscope, Store, Warehouse, Car, Server,
} from 'lucide-react'
import Navbar from './Navbar'
import Footer from './Footer'
import SEO from './SEO'
import Breadcrumbs from './Breadcrumbs'
import ProcessTimeline from './ProcessTimeline'
import ClosingCTA from './ClosingCTA'

const SITE_URL = 'https://om-communication-portal.hiteshdheer155.workers.dev'

function FAQItem({ q, a, index }) {
  const [open, setOpen] = useState(false)
  const id = `sp-faq-q-${index}`
  const panelId = `sp-faq-p-${index}`

  return (
    <div className="sp-faq-item">
      <button
        className="sp-faq-q"
        onClick={() => setOpen(o => !o)}
        aria-expanded={open}
        aria-controls={panelId}
        id={id}
      >
        <span>{q}</span>
        <ChevronDown size={18} aria-hidden="true" className={open ? 'is-open' : undefined} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={id}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            style={{ overflow: 'hidden' }}
          >
            <p className="sp-faq-a">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function buildSchemas(seo, hero, faqs) {
  const service = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: hero?.eyebrow || 'Security & Telecommunication Engineering',
    provider: {
      '@type': 'LocalBusiness',
      name: 'Om Communication Work',
      telephone: '+917217715296',
      address: { '@type': 'PostalAddress', addressLocality: 'Delhi-NCR', addressCountry: 'IN' },
    },
    areaServed: { '@type': 'AdministrativeArea', name: 'Delhi-NCR (Delhi, Noida, Gurgaon, Ghaziabad, Faridabad)' },
    description: seo?.description || hero?.sub,
    url: `${SITE_URL}${seo?.canonical || ''}`,
  }
  const faq = faqs?.length ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  } : null
  return [service, faq].filter(Boolean)
}

// Picks a tile icon from the words in an application label.
const USE_ICONS = [
  [/school|college|institut|campus|coaching/i, GraduationCap],
  [/hospital|clinic|medical|health/i, Stethoscope],
  [/warehouse|godown|logistic|cold storage/i, Warehouse],
  [/factor|industr|plant|manufactur/i, Factory],
  [/hotel|guest|restaurant|banquet/i, Hotel],
  [/bank|government|office of/i, Landmark],
  [/shop|retail|store|showroom|mall|market/i, Store],
  [/parking|gate|entry/i, Car],
  [/server|data|it /i, Server],
  [/societ|residen|apartment|home|villa|flat|rwa/i, Home],
  [/office|corporate|business|cowork/i, Building2],
]

function iconFor(label) {
  const hit = USE_ICONS.find(([re]) => re.test(label))
  return hit ? hit[1] : MapPin
}

function Hero({ hero, crumbs, ctaText }) {
  return (
    <header className="sp-hero">
      <Breadcrumbs items={crumbs} />
      <div className={hero.image ? 'sp-hero-grid' : undefined}>
        <div>
          <h1 id="sp-h1" className="sp-h1" dangerouslySetInnerHTML={{ __html: hero.h1 }} />
          <p className="sp-sub">{hero.sub}</p>
          <div className="sp-actions">
            <Link to="/get-help" className="btn-primary">{ctaText || 'Book a site visit'}</Link>
            <a href="tel:+917217715296" className="btn-secondary">
              <Phone size={14} aria-hidden="true" /> Call +91 72177 15296
            </a>
          </div>
        </div>
        {hero.image && (
          <img className="sp-hero-img" src={hero.image} alt={hero.imageAlt || hero.eyebrow} loading="eager" />
        )}
      </div>
    </header>
  )
}

// Section 1: what the system is, why it matters, and where it is used.
function Overview({ overview, whyNeeded, applications }) {
  if (!overview && !whyNeeded) return null
  return (
    <section className="sp-section band-tint" aria-labelledby="sp-overview">
      <h2 id="sp-overview" className="sp-h2">What it is and why it matters</h2>
      {overview && <div className="sp-lead">{typeof overview === 'string' ? <p>{overview}</p> : overview}</div>}
      {whyNeeded && (
        <>
          <h3 className="sp-h3">{whyNeeded.title || 'Why a business needs it'}</h3>
          <p className="sp-text">{whyNeeded.text}</p>
          {whyNeeded.points?.length > 0 && (
            <ul className="sp-checks">
              {whyNeeded.points.map(pt => (
                <li key={pt}><CheckCircle2 size={16} aria-hidden="true" />{pt}</li>
              ))}
            </ul>
          )}
        </>
      )}
      {applications?.length > 0 && (
        <>
          <h3 className="sp-h3">Where it is used</h3>
          <ul className="use-grid" role="list">
            {applications.map(app => <UseTile key={app.label} app={app} />)}
          </ul>
        </>
      )}
    </section>
  )
}

function UseTile({ app }) {
  const Icon = iconFor(app.label)
  return (
    <li className="use-tile">
      <span className="icon-badge icon-badge--sm"><Icon size={17} aria-hidden="true" /></span>
      <div>
        <strong>{app.label}</strong>
        <span>{app.desc}</span>
      </div>
    </li>
  )
}

// Section 2: benefits, in a grid sized to the number of items.
function Benefits({ benefits }) {
  if (!benefits?.length) return null
  return (
    <section className="sp-section" aria-labelledby="sp-benefits">
      <h2 id="sp-benefits" className="sp-h2">What you get</h2>
      <div className="sg" data-count={benefits.length}>
        {benefits.map(b => (
          <div key={b.title} className="sp-card">
            {b.icon && (
              <span className="icon-badge sp-card-icon"><b.icon size={20} aria-hidden="true" /></span>
            )}
            <h3>{b.title}</h3>
            <p>{b.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

// Section 3: what we supply and what to plan before installation.
function Scope({ capabilities, considerations }) {
  if (!capabilities?.length && !considerations?.length) return null
  return (
    <section className="sp-section band-tint" aria-labelledby="sp-scope">
      <h2 id="sp-scope" className="sp-h2">What we install and what to plan for</h2>
      {capabilities?.length > 0 && (
        <ul className="sp-checks sp-checks--three">
          {capabilities.map(cap => (
            <li key={cap}><CheckCircle2 size={15} aria-hidden="true" />{cap}</li>
          ))}
        </ul>
      )}
      {considerations?.length > 0 && (
        <>
          <h3 className="sp-h3">Before you install</h3>
          <div className="sg" data-count={considerations.length}>
            {considerations.map(c => (
              <div key={c.title} className="sp-card sp-card--soft">
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  )
}

function FAQs({ faqs }) {
  if (!faqs?.length) return null
  return (
    <section className="sp-section band-tint" aria-labelledby="sp-faq">
      <h2 id="sp-faq" className="sp-h2">Common questions</h2>
      <div className="sp-faq">
        {faqs.map((faq, i) => <FAQItem key={faq.q} q={faq.q} a={faq.a} index={i} />)}
      </div>
    </section>
  )
}

function MoreStrip({ maintenanceInfo, relatedLinks }) {
  return (
    <aside className="sp-more" aria-label="Maintenance, coverage and related systems">
      <p>
        {maintenanceInfo?.text || 'We cover Delhi, Noida, Greater Noida, Gurugram, Ghaziabad and Faridabad.'}{' '}
        <Link to={maintenanceInfo?.amcLink || '/services/amc'}>See maintenance contracts</Link>
      </p>
      {relatedLinks?.length > 0 && (
        <nav className="sp-related" aria-label="Related systems">
          <span>Related systems:</span>
          {relatedLinks.map(rl => <Link key={rl.href} to={rl.href}>{rl.label}</Link>)}
        </nav>
      )}
    </aside>
  )
}

export default function ServicePageLayout({
  seo,
  breadcrumbs,
  hero,
  overview,
  whyNeeded,
  benefits,
  capabilities,
  customProcess,
  considerations,
  maintenanceInfo,
  applications,
  faqs,
  relatedLinks,
  ctaHeadline,
  ctaSub,
  ctaText,
  children,
}) {
  const crumbs = breadcrumbs || [{ label: 'Services', href: '/services' }, { label: hero?.eyebrow || 'Service' }]
  const steps = customProcess?.map(p => ({ name: p.title, desc: p.desc }))

  return (
    <div className="page-root">
      <SEO title={seo.title} description={seo.description} canonical={seo.canonical} />
      {buildSchemas(seo, hero, faqs).map(schema => (
        <script key={schema['@type']} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
      <Navbar />

      <div className="inner-page sp-page">
        <Hero hero={hero} crumbs={crumbs} ctaText={ctaText} />
        <Overview overview={overview} whyNeeded={whyNeeded} applications={applications} />
        <Benefits benefits={benefits} />
        <Scope capabilities={capabilities} considerations={considerations} />
        <section className="sp-section" aria-labelledby="sp-process">
          <ProcessTimeline
            bare
            headingId="sp-process"
            steps={steps}
            title={steps ? 'How the contract works' : 'How we install it'}
            intro={steps ? null : 'The same six steps on every job, from the first visit to handover.'}
          />
        </section>
        {children}
        <FAQs faqs={faqs} />
        <MoreStrip maintenanceInfo={maintenanceInfo} relatedLinks={relatedLinks} />
        <ClosingCTA title={ctaHeadline} text={ctaSub} />
      </div>
      <Footer />
    </div>
  )
}
