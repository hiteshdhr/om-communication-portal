import { Link } from 'react-router-dom'

export default function TrustMetrics() {
  return (
    <section className="proof-band" aria-label="About Om Communication Work">
      <p className="proof-line">
        Installing and maintaining CCTV, intercoms and access control across Delhi-NCR since 2009,
        with the same in-house team from site visit to yearly maintenance.{' '}
        <Link to="/projects" className="proof-link">See recent installations</Link>
      </p>
    </section>
  )
}
