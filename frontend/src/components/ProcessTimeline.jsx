// The one process used across the site: homepage, installation page, service
// pages and Book a Service. Pages may pass `detailed` for the longer copy, or
// their own `steps` when the work is not an installation (AMC).
export const INSTALL_STEPS = [
  {
    name: 'Site visit',
    desc: 'We see the site, the cable routes and the power points before anything is quoted.',
    detail: 'An engineer walks the site and checks cable routes, power points and where each device will go.',
  },
  {
    name: 'System design',
    desc: 'We choose the hardware and plan the layout, then send an itemised quote.',
    detail: 'You get an itemised quote listing every camera, recorder, switch and length of conduit, with GST shown.',
  },
  {
    name: 'Installation',
    desc: 'Conduit, cabling and hardware fitted neatly, with no loose wires.',
    detail: 'We run ISI-marked conduit and cable through walls and shafts, then fit the cameras, phones and readers.',
  },
  {
    name: 'Configuration',
    desc: 'Recorders, extensions, access rights and phone viewing set up.',
    detail: 'We set up recording, motion alerts, intercom extensions, door access and viewing on your phone.',
  },
  {
    name: 'Testing',
    desc: 'Every camera, line and door checked by day and by night.',
    detail: 'We test every camera, line and door by day and by night before handing over.',
  },
  {
    name: 'Handover and support',
    desc: 'We show your staff how it works and stay on call for maintenance.',
    detail: 'We train your staff and guards, hand over the cable map, start the warranty and offer a yearly maintenance contract.',
  },
]

export default function ProcessTimeline({
  steps = INSTALL_STEPS,
  title = 'From site visit to support',
  intro = 'Every installation follows the same six steps, so you know what happens next and when.',
  detailed = false,
  bare = false,
  headingId = 'process-heading',
  tone,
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
    <section className={tone === 'dark' ? 'pt pt-section pt-section--dark' : 'pt pt-section'} aria-labelledby={headingId}>
      <div className="pt-inner">{body}</div>
    </section>
  )
}
