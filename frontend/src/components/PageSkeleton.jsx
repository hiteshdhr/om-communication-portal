// Shown for the split second a page's code is downloading, so visitors see
// the shape of the page instead of a blank white screen.
export default function PageSkeleton() {
  return (
    <div className="page-skeleton" role="status" aria-live="polite">
      <span className="visually-hidden">Loading page…</span>
      <div className="page-skeleton__bar" />
      <div className="page-skeleton__hero">
        <div className="skeleton-block" style={{ width: '45%', height: 18 }} />
        <div className="skeleton-block" style={{ width: '70%', height: 40 }} />
        <div className="skeleton-block" style={{ width: '55%', height: 16 }} />
      </div>
      <div className="page-skeleton__grid">
        <div className="skeleton-block" />
        <div className="skeleton-block" />
        <div className="skeleton-block" />
      </div>
    </div>
  )
}
