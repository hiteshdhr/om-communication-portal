import { PhoneCall, Building, Network, Shield, Zap, Layers, CheckCircle2 } from 'lucide-react'
import ServicePageLayout from '../../components/ServiceShared'
import { images } from '../../assets/imageMap'

const benefits = [
  {
    icon: Zap,
    title: 'Free internal calls',
    desc: 'Call any desk, floor or flat in the building without paying call charges.',
  },
  {
    icon: PhoneCall,
    title: 'Greeting menu for callers',
    desc: 'Callers hear a greeting menu and get put through to the right department.',
  },
  {
    icon: Layers,
    title: 'Add lines as you grow',
    desc: 'Start with 8 extensions and add cards as your office or society grows.',
  },
  {
    icon: Network,
    title: 'Proper riser cabling',
    desc: 'Multi-pair riser cable punched into labelled Krone boxes, so lines stay clear.',
  },
  {
    icon: Building,
    title: 'Gate-to-flat intercom',
    desc: 'The guard at the gate calls the flat and checks before letting a visitor in.',
  },
  {
    icon: Shield,
    title: 'Works in a power cut',
    desc: 'Battery backup and power-fail transfer keep outside lines working when the power goes.',
  },
]

const capabilities = [
  'Digital and analog EPABX for offices and societies',
  'IP-PBX with SIP trunks and remote extensions',
  'IVR and auto-attendant menus',
  'Call forward, hold, pick-up and conference',
  'Riser cable pulling, 10 to 100 pair',
  'Krone MDF/IDF frames with colour-coded patching',
  'Guard console with direct flat calling',
  'Call recording for quality and security checks',
  'Door phone with lock release from intercom',
  'Music on hold and welcome greeting',
  'DID lines and per-extension call limits',
  'AMC, line fault finding and Krone re-punching',
]

const considerations = [
  {
    title: 'Leave room to grow',
    desc: 'Buy a PBX with 20 to 30% spare capacity or free card slots.',
  },
  {
    title: 'Analog or IP-PBX',
    desc: 'Analog suits society intercoms; offices with several branches do better with IP-PBX and SIP.',
  },
  {
    title: 'Cable quality',
    desc: 'Cheap unshielded cable causes buzzing and cross-talk, so we use good copper cable in conduit.',
  },
  {
    title: 'Label the MDF',
    desc: 'A clearly labelled Krone frame saves hours when a line needs fixing later.',
  },
]

const applications = [
  { label: 'Housing societies', desc: 'Gate to flat, flat to flat, clubhouse and maintenance desk.' },
  { label: 'Offices and call centres', desc: 'Department extensions, reception call transfer, direct lines and IVR.' },
  { label: 'Factories', desc: 'Intercom between shop floor, store, security cabin and office.' },
  { label: 'Hospitals and clinics', desc: 'Nurse stations, doctor desks, pharmacy and emergency lines.' },
  { label: 'Hotels', desc: 'Room phones, room service and reception billing.' },
  { label: 'Schools and colleges', desc: 'Staff room, office, principal and gate security lines.' },
]

const faqs = [
  {
    q: 'What is an EPABX and how does it work?',
    a: 'An EPABX is a small telephone exchange for your building. It connects all your internal extensions and shares a few outside lines between them. Internal calls cost nothing.',
  },
  {
    q: 'What is the difference between an EPABX and an IP-PBX?',
    a: 'An EPABX carries calls over copper telephone wire. An IP-PBX carries them over your computer network or the internet, so you can have extensions on mobiles and in other branches.',
  },
  {
    q: 'How does a society gate-to-flat intercom work?',
    a: 'The guard cabin and every flat are wired to one exchange through riser cable. The guard dials the flat number, and the resident answers and says whether to let the visitor in. The same system can call the maintenance office and clubhouse.',
  },
  {
    q: 'Can old intercom wiring be repaired or upgraded?',
    a: 'Yes. We test the cables, replace rusted Krone boxes, trace broken pairs and swap old exchange boards for new ones with surge protection.',
  },
  {
    q: 'What is a Krone box and why does it matter?',
    a: 'It is a junction box where telephone pairs from the exchange are punched down and labelled for each room or flat. A neat Krone box stops cross-talk and makes faults quick to find.',
  },
  {
    q: 'Do you offer AMC for EPABX and intercom?',
    a: 'Yes. We test lines every quarter, re-punch Krone terminals, check the power supply, reprogram extensions and send a technician for dead lines in Delhi, Noida, Gurgaon and Ghaziabad.',
  },
]

export default function EpabxPage() {
  return (
    <ServicePageLayout
      seo={{
        title: 'EPABX & Intercom System Installation Delhi-NCR | Om Communication Work',
        description: 'EPABX and intercom installation for offices and housing societies, riser cabling and AMC in Delhi, Noida, Gurgaon and Ghaziabad.',
        canonical: '/services/epabx',
      }}
      breadcrumbs={[
        { label: 'Services', href: '/services' },
        { label: 'EPABX & Intercom' },
      ]}
      hero={{
        eyebrow: 'EPABX & Intercom Systems',
        h1: 'Communication that keeps<br /><span class="gradient-text">your business moving.</span>',
        sub: 'Office phone exchanges and society gate-to-flat intercoms, wired and set up across Delhi-NCR.',
        image: images.services.epabx.phones,
        imageAlt: 'EPABX telephone console and office intercom system installation by Om Communication Work',
      }}
      overview="We supply the exchange, pull the riser cable, punch the Krone boxes, program the extensions and look after it afterwards. Small offices to societies with hundreds of flats."
      whyNeeded={{
        title: 'Why mobiles are not enough for internal calls',
        text: 'Using mobiles inside the building means delays, call bills and guards with no easy way to check visitors. An EPABX gives you:',
        points: [
          'Free calls between desks, floors and blocks',
          'Visitor checks from the gate to the flat',
          'A greeting menu that sends callers to the right desk',
          'One place to manage lines, call logs and limits',
        ],
      }}
      benefits={benefits}
      capabilities={capabilities}
      considerations={considerations}
      maintenanceInfo={{
        title: 'EPABX and intercom AMC',
        text: 'Damp riser shafts, rusty Krone terminals and power surges kill lines over time. Our AMC covers regular line tests, dial-tone checks, battery checks and a technician when a line goes dead.',
        amcLink: '/services/amc',
      }}
      applications={applications}
      faqs={faqs}
      relatedLinks={[
        { label: 'CCTV Surveillance', href: '/services/cctv' },
        { label: 'Video Door Phone (VDP)', href: '/services/vdp' },
        { label: 'Structured Cabling & Networking', href: '/services/networking' },
        { label: 'Biometric Access Control', href: '/services/biometrics' },
        { label: 'Annual Maintenance Contracts (AMC)', href: '/services/amc' },
      ]}
      ctaHeadline="Need an EPABX or intercom in Delhi-NCR?"
      ctaSub="We check your extension count and cable routes on site, then send you a written quote."
    />
  )
}
