import { Clock, Shield, Wrench, CheckCircle2, AlertCircle, Zap, FileCheck, PhoneCall } from 'lucide-react'
import ServicePageLayout from '../../components/ServiceShared'
import { images } from '../../assets/imageMap'

const benefits = [
  {
    icon: Shield,
    title: 'Fewer breakdowns',
    desc: 'Regular visits catch dust, wear and power faults before the system stops.',
  },
  {
    icon: Clock,
    title: 'Priority visits',
    desc: 'AMC customers get a direct number and go first in the breakdown queue.',
  },
  {
    icon: Wrench,
    title: 'Cleaning every quarter',
    desc: 'We clean lenses and sensors, tighten Krone terminals and dust the server rack every quarter.',
  },
  {
    icon: Zap,
    title: 'Power and UPS checks',
    desc: 'We test power supplies, PoE ports and UPS batteries so recording does not stop.',
  },
  {
    icon: FileCheck,
    title: 'Signed report every visit',
    desc: 'You get a signed report on recording days, line voltages and equipment condition.',
  },
  {
    icon: CheckCircle2,
    title: 'Fixed yearly cost',
    desc: 'One yearly fee, no surprise repair bills, and spares at a discount.',
  },
]

const capabilities = [
  'Comprehensive AMC: labour, breakdowns and spares',
  'Non-comprehensive AMC: labour and breakdowns, spares extra',
  'Four scheduled visits a year',
  'CCTV cleaning, realignment and hard disk checks',
  'EPABX line tests, dial tone and Krone re-punching',
  'Biometric sensor cleaning, lock checks, user backup',
  'VDP audio, video, lock power and wiring checks',
  'Cabling port tests and rack fan servicing',
  'Breakdown visits across Delhi-NCR',
  'Firmware updates for NVRs and access controllers',
  'Asset tagging and equipment list at the start',
  'Online complaint desk with service history',
]

const process = [
  {
    step: '01',
    title: 'Site survey and equipment list',
    desc: 'We check every camera, recorder, exchange, reader and cable you have.',
  },
  {
    step: '02',
    title: 'Fix existing faults',
    desc: 'We test everything, repair old faults and wiring, and note what works.',
  },
  {
    step: '03',
    title: 'Tagging and contract',
    desc: 'Each unit gets an asset tag, we sign the contract and support starts.',
  },
  {
    step: '04',
    title: 'Quarterly visits',
    desc: 'Technicians follow a checklist: cleaning, power tests and firmware checks.',
  },
  {
    step: '05',
    title: 'Breakdown visits',
    desc: 'When something fails, we send a technician as per the contract and log the fix.',
  },
]

const considerations = [
  {
    title: 'Which AMC type',
    desc: 'Non-comprehensive covers labour and unlimited calls, spares extra; comprehensive also covers spare parts.',
  },
  {
    title: 'Age and existing faults',
    desc: 'We check the system first and fix old faults before the AMC starts.',
  },
  {
    title: 'How fast you need us',
    desc: 'Factories and busy commercial sites can get priority breakdown scheduling.',
  },
  {
    title: 'Spares on hand',
    desc: 'A good AMC provider keeps common spares like NVR adapters and EM lock coils ready.',
  },
]

const applications = [
  { label: 'Offices and business parks', desc: 'Cameras recording, attendance working and server room access in order.' },
  { label: 'Societies and high-rises', desc: 'Gate intercom, boundary cameras, boom barriers and door phones.' },
  { label: 'Factories', desc: 'Camera cleaning in dusty areas, conduit checks and shift biometrics.' },
  { label: 'Shops and showrooms', desc: 'Cash counter cameras, recording checks and billing network points.' },
  { label: 'Warehouses', desc: 'Boundary cameras, loading docks and high-ceiling cameras.' },
  { label: 'Hospitals and schools', desc: 'Campus security, emergency intercom lines and nurse call checks.' },
]

const faqs = [
  {
    q: 'What is an AMC for security systems?',
    a: 'It is a yearly service contract. We service your CCTV, EPABX, biometrics, VDP and network on a schedule and fix them when they fail. You pay one fee instead of separate repair bills.',
  },
  {
    q: 'What is the difference between comprehensive and non-comprehensive AMC?',
    a: 'Non-comprehensive covers quarterly visits, breakdown labour and support; spare parts are billed at cost. Comprehensive also covers repair or replacement of faulty parts, within the contract terms.',
  },
  {
    q: 'What do you do on a quarterly visit?',
    a: 'We clean camera lenses and domes, tighten connectors, check hard disk health and recording days, test power supplies and UPS batteries, clean biometric sensors, back up users and check EPABX lines. You get a signed report at the end.',
  },
  {
    q: 'How quickly do you respond to a breakdown in Delhi-NCR?',
    a: 'AMC customers go first. For outages like a dead NVR or gate intercom, we send a technician on priority across Delhi, Noida, Gurgaon, Ghaziabad and Faridabad.',
  },
  {
    q: 'Can you take over the AMC for a system someone else installed?',
    a: 'Yes, a large part of our AMC work is on systems fitted by other vendors. We check the cables, equipment and power first, fix existing faults, then start the AMC.',
  },
  {
    q: 'How do I report a fault under AMC?',
    a: 'Use the "Report a fault" page on this site, call +91 72177 15296 or message us on WhatsApp, any time. Each complaint gets a reference number and status updates until it is fixed.',
  },
]

export default function AmcPage() {
  return (
    <ServicePageLayout
      seo={{
        title: 'Security System AMC & Maintenance Contracts Delhi-NCR | Om Communication Work',
        description: 'Comprehensive and non-comprehensive AMC for CCTV, EPABX, biometrics and networks in Delhi, Noida, Gurgaon and Ghaziabad.',
        canonical: '/services/amc',
      }}
      breadcrumbs={[
        { label: 'Services', href: '/services' },
        { label: 'Annual Maintenance Contracts' },
      ]}
      hero={{
        eyebrow: 'Annual Maintenance Contracts (AMC)',
        h1: "Security doesn't end<br /><span class=\"gradient-text\">at installation.</span>",
        sub: 'Quarterly servicing, priority breakdown visits, lens cleaning and power checks across Delhi-NCR.',
        image: images.services.amc.technician,
        imageAlt: 'Security system maintenance technician inspecting server rack and NVR during preventive AMC visit by Om Communication Work',
      }}
      overview="Dust, power surges, rusty connectors and worn hard disks are the usual reasons footage goes missing. We run yearly maintenance contracts for offices, housing societies and factories across Delhi-NCR."
      whyNeeded={{
        title: 'Why regular servicing beats waiting for a breakdown',
        text: 'If you wait for a failure, you may have no footage or intercom on the day you need it. An AMC gives you:',
        points: [
          'Cameras and intercoms checked every quarter',
          'A technician on priority when something breaks',
          'Longer equipment life from regular cleaning and power tests',
          'One fixed yearly cost, with no surprise labour bills',
        ],
      }}
      benefits={benefits}
      capabilities={capabilities}
      customProcess={process}
      considerations={considerations}
      applications={applications}
      faqs={faqs}
    />
  )
}
