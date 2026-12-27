// The one process used across the site: homepage, installation page, service
// pages and Book a Service. Pages may pass `detailed` for the longer copy, or
// their own `steps` when the work is not an installation (AMC).
export const INSTALL_STEPS = [
  {
    name: 'Site visit',
    desc: 'We see the site, the cable routes and the power points before anything is quoted.',
    detail: 'An engineer visits your premises to check cable routes, riser shafts, power sources, mounting points and camera viewing angles.',
  },
  {
    name: 'System design',
    desc: 'We choose the hardware and plan the layout, then send an itemised quote.',
    detail: 'We prepare an itemised bill of materials: camera types, recorder channels, intercom modules, PoE switches and conduit lengths, with GST shown.',
  },
  {
    name: 'Installation',
    desc: 'Conduit, cabling and hardware fitted neatly, with no loose wires.',
    detail: 'ISI-marked conduit, multi-pair telephone wire and CAT6 cable are laid through shafts and walls, then cameras, junction boxes, EPABX units, readers and racks are mounted.',
  },
  {
    name: 'Configuration',
    desc: 'Recorders, extensions, access rights and phone viewing set up.',
    detail: 'IP addressing, recording settings, motion zones, intercom extension mapping, access permissions and remote viewing on your phone.',
  },
  {
    name: 'Testing',
    desc: 'Every camera, line and door checked by day and by night.',
    detail: 'Day and night testing of every camera, line and reader, including focus, coverage, recording retention and call routing.',
  },
  {
    name: 'Handover and support',
    desc: 'We show your staff how it works and stay on call for maintenance.',
    detail: 'Staff and guard training, cable maps and documentation handed over, warranty activated, and the option of an annual maintenance contract.',
  },
]

export default function ProcessTimeline({
  steps = INSTALL_STEPS,
  title = 'From site visit to support',
  intro = 'Every installation follows the same six steps, so you know what happens next and when.',
  detailed = false,
  bare = false,
  headingId = 'process-heading',
}) {
  const body = (
    <>
      <div className="pt-head">
        <h2 id={headingId} className="pt-title">{title}</h2>
        {intro && <p className="pt-intro">{intro}</p>}
      </div>
      <ol className="pt-list" style={{ '--pt-cols': steps.length }}>
        {steps.map((step, i) => (
          <li key={step.name} className="pt-step">
            <span className="pt-num" aria-hidden="true">{i + 1}</span>
            <h3 className="pt-name">{step.name}</h3>
            <p className="pt-desc">{detailed && step.detail ? step.detail : step.desc}</p>
          </li>
        ))}
      </ol>
    </>
  )

  if (bare) return <div className="pt">{body}</div>

  return (
    <section className="pt pt-section" aria-labelledby={headingId}>
      <div className="pt-inner">{body}</div>
    </section>
  )
}
