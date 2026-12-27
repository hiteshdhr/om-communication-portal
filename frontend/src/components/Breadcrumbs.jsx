import { Link } from 'react-router-dom'
import { ChevronRight, Home } from 'lucide-react'

function normalise(items) {
  return (items || [])
    .map(item => ({ label: item.label, href: item.href || item.path }))
    .filter(item => item.href !== '/' && item.label !== 'Home')
}

export default function Breadcrumbs({ items: rawItems = [] }) {
  const items = normalise(rawItems)
  if (items.length === 0) return null

  // Build schema
  const schemaData = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://om-communication-portal.hiteshdheer155.workers.dev/',
      },
      ...items.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 2,
        name: item.label,
        item: item.href
          ? `https://om-communication-portal.hiteshdheer155.workers.dev${item.href}`
          : undefined,
      })),
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />
      <nav aria-label="Breadcrumb" className="bc">
        <ol className="bc-list">
          <li>
            <Link to="/" className="bc-link">
              <Home size={13} aria-hidden="true" />
              <span>Home</span>
            </Link>
          </li>
          {items.map((item, idx) => {
            const isLast = idx === items.length - 1
            return (
              <li key={idx}>
                <ChevronRight size={12} aria-hidden="true" className="bc-sep" />
                {isLast || !item.href ? (
                  <span aria-current={isLast ? 'page' : undefined} className="bc-current">{item.label}</span>
                ) : (
                  <Link to={item.href} className="bc-link">{item.label}</Link>
                )}
              </li>
            )
          })}
        </ol>
      </nav>
    </>
  )
}
