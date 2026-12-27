import Breadcrumbs from './Breadcrumbs'

// Shared opening for inner pages, modelled on the city pages: breadcrumb,
// one plain heading, one short paragraph. No band, no label above the title.
export default function PageHeader({ crumbs, title, lede }) {
  return (
    <header className="ph">
      <Breadcrumbs items={crumbs} />
      <h1 className="ph-title">{title}</h1>
      {lede && <p className="ph-lede">{lede}</p>}
    </header>
  )
}
