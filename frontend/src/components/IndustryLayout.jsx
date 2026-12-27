import { Link } from 'react-router-dom'
import { Phone, CircleAlert } from 'lucide-react'
import Navbar from './Navbar'
import Footer from './Footer'
import SEO from './SEO'
import Breadcrumbs from './Breadcrumbs'
import ClosingCTA from './ClosingCTA'

// Shared page for one kind of site (societies, factories, offices, shops,
// schools). White hero, tinted problems band, white setup cards, an optional
// recent job on a tinted band, then the dark closing panel.
function Hero({ crumb, hero }) {
  return (
    <header className="sp-hero">
      <Breadcrumbs items={[{ label: 'Industries', path: '/industries' }, { label: crumb }]} />
      <div className="sp-hero-grid">
        <div>
          <h1 className="sp-h1">{hero.title}</h1>
          <p className="sp-sub">{hero.lede}</p>
          <div className="sp-actions">
            <Link to="/get-help" className="btn-primary">Book a site visit</Link>
            <a href="tel:+917217715296" className="btn-secondary">
              <Phone size={14} aria-hidden="true" /> Call +91 72177 15296
            </a>
          </div>
        </div>
        <img className="sp-hero-img" src={hero.image} alt={hero.imageAlt} loading="eager" />
      </div>
    </header>
  )
}

function Problems({ problems }) {
  return (
    <section className="sp-section band-tint" aria-labelledby="ind-problems">
      <h2 id="ind-problems" className="sp-h2">What usually goes wrong</h2>
      <p className="sp-lead">The problems we see most on sites like yours.</p>
      <ul className="use-grid ind-problems" role="list">
        {problems.map(p => (
          <li key={p} className="use-tile">
            <span className="icon-badge icon-badge--sm"><CircleAlert size={17} aria-hidden="true" /></span>
            <div><strong>{p}</strong></div>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Setup({ setup }) {
  return (
    <section className="sp-section" aria-labelledby="ind-setup">
      <h2 id="ind-setup" className="sp-h2">What we set up</h2>
      <div className="sg" data-count={setup.length}>
        {setup.map(s => (
          <Link key={s.title} to={s.href} className="sp-card ind-card">
            <span className="icon-badge sp-card-icon"><s.icon size={20} aria-hidden="true" /></span>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
          </Link>
        ))}
      </div>
    </section>
  )
}

function RecentJob({ job }) {
  if (!job) return null
  return (
    <section className="sp-section band-tint" aria-labelledby="ind-job">
      <h2 id="ind-job" className="sp-h2">A recent job</h2>
      <article className="ind-job">
        <h3>{job.title}</h3>
        <p>{job.desc}</p>
        <dl>
          {job.facts.map(([k, v]) => (
            <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>
      </article>
    </section>
  )
}

export default function IndustryLayout({ seo, crumb, hero, problems, setup, job, cta }) {
  return (
    <div className="page-root">
      <SEO title={seo.title} description={seo.description} canonical={seo.canonical} />
      <Navbar />
      <div className="inner-page sp-page">
        <Hero crumb={crumb} hero={hero} />
        <Problems problems={problems} />
        <Setup setup={setup} />
        <RecentJob job={job} />
        <ClosingCTA title={cta.title} text={cta.text} />
      </div>
      <Footer />
    </div>
  )
}
