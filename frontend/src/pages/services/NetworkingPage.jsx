import { Network, Server, Cable, Shield, Zap, Layers, CheckCircle2 } from 'lucide-react'
import ServicePageLayout from '../../components/ServiceShared'
import { images } from '../../assets/imageMap'

const benefits = [
  {
    icon: Zap,
    title: 'Gigabit speed',
    desc: 'CAT6 and CAT6A copper cable carries 1 to 10 Gbps without slowdowns.',
  },
  {
    icon: Server,
    title: 'Neat server racks',
    desc: 'Patch panels, cable managers and colour-coded cords keep the rack tidy and easy to service.',
  },
  {
    icon: Shield,
    title: 'Away from power lines',
    desc: 'ISI-marked PVC and GI conduit keeps data cable clear of electrical noise.',
  },
  {
    icon: Layers,
    title: 'Easy to add more',
    desc: 'New desks, Wi-Fi points and cameras plug in without disturbing the rest.',
  },
  {
    icon: Cable,
    title: 'Every port labelled',
    desc: 'Every faceplate and patch port is labelled to EIA/TIA-606, so faults are quick to trace.',
  },
  {
    icon: Network,
    title: 'PoE for cameras and phones',
    desc: 'One CAT6 cable carries both data and power to cameras, IP phones and Wi-Fi points.',
  },
]

const capabilities = [
  'CAT6, CAT6A and CAT7 cabling',
  'Fibre laying and splicing between buildings',
  'Server racks from 4U to 42U, fitted and dressed',
  '24 and 48-port patch panel termination',
  'PoE switch installation and VLAN setup',
  'PVC conduit, GI pipe, raceways and cable trays',
  'Wi-Fi 6 access point planning and fitting',
  'RJ45 wall outlets and under-desk faceplates',
  'Continuity, wire-map and speed testing',
  'Clean-up of messy racks and cabling',
  'UPS backup for network equipment',
  'AMC, port checks and network expansion',
]

const considerations = [
  {
    title: 'Distance from power cables',
    desc: 'Run data cable at least 30 cm from parallel power cables to avoid interference.',
  },
  {
    title: 'Bending and pulling',
    desc: 'Sharp bends or hard pulling damage the pairs inside CAT6 and cause signal loss.',
  },
  {
    title: 'Rack depth and cooling',
    desc: 'Pick a 600 to 1000 mm deep rack with fans for switches and UPS.',
  },
  {
    title: 'Pure copper, not CCA',
    desc: 'We only use pure copper cable; cheap copper-clad aluminium overheats and fails on PoE.',
  },
]

const applications = [
  { label: 'Offices and IT hubs', desc: 'Desk LAN points, server racks, meeting rooms and Wi-Fi.' },
  { label: 'Factories and warehouses', desc: 'GI conduit cabling to shop floors, terminals and PoE cameras.' },
  { label: 'Housing societies', desc: 'Internet distribution, intercom riser backbone and clubhouse network.' },
  { label: 'Schools and colleges', desc: 'Computer labs, smart classrooms, libraries and fibre between blocks.' },
  { label: 'Shops and malls', desc: 'Billing counter points, scanner Wi-Fi and camera points.' },
  { label: 'Server rooms', desc: 'Patch panel dressing, cable trays and better rack airflow.' },
]

const faqs = [
  {
    q: 'What is structured cabling and why is it better?',
    a: 'Every cable runs from desks and devices to patch panels in one rack, instead of straight to the router. That keeps the signal stable, the cables tidy, faults easy to trace and expansion simple.',
  },
  {
    q: 'What is the difference between CAT5e, CAT6 and CAT6A?',
    a: 'CAT5e and CAT6 both carry 1 Gbps up to 100 metres, and CAT6 can also do 10 Gbps up to about 37 to 55 metres. CAT6A carries 10 Gbps over the full 100 metres. For new offices and camera systems, use CAT6 or CAT6A.',
  },
  {
    q: 'Why does PoE need pure copper cable?',
    a: 'PoE sends power down the same cable as data. Pure copper carries it without voltage drop or heat. Copper-clad aluminium (CCA) has higher resistance, so it overheats and can damage PoE devices.',
  },
  {
    q: 'Can you clean up our messy server rack?',
    a: 'Yes. We trace and label every cable, fit cable managers, swap long tangled leads for right-length patch cords and redo damaged ports, without long shutdowns.',
  },
  {
    q: 'Do you set up Wi-Fi as well?',
    a: 'Yes. We plan coverage and fit dual-band access points powered from PoE switches, so offices, warehouses and campuses get signal on every floor.',
  },
  {
    q: 'Do you offer AMC for network cabling?',
    a: 'Yes. Our AMC covers patch panel tests, switch port checks, rack fan and heat checks, UPS battery tests and a technician visit when a network point stops working.',
  },
]

export default function NetworkingPage() {
  return (
    <ServicePageLayout
      seo={{
        title: 'Structured Cabling & Networking Infrastructure Delhi-NCR | Om Communication Work',
        description: 'CAT6 and CAT6A structured cabling, LAN setup, server rack dressing and PoE switches, with AMC in Delhi, Noida, Gurgaon and Ghaziabad.',
        canonical: '/services/networking',
      }}
      breadcrumbs={[
        { label: 'Services', href: '/services' },
        { label: 'Structured Cabling & Networking' },
      ]}
      hero={{
        eyebrow: 'Networking & Structured Cabling',
        h1: 'The infrastructure<br /><span class="gradient-text">behind everything.</span>',
        sub: 'CAT6 cabling, tidy server racks, labelled patch panels and PoE switches for offices, factories and societies in Delhi-NCR.',
        image: images.services.cabling.serverRack,
        imageAlt: 'Structured cabling server rack and network patch panel installation by Om Communication Work',
      }}
      overview="Cameras, phones, biometrics and computers all depend on the cable behind them. We lay it, label it and test it, from a 24-port office to multi-floor buildings and fibre links."
      whyNeeded={{
        title: 'Why messy wiring costs you time',
        text: 'Loose cables without conduit cause dropped connections, interference, overheating and hours lost on small faults. Structured cabling gives you:',
        points: [
          'Gigabit cable kept clear of power lines',
          'Tidy racks and labelled ports for quick repairs',
          'Steady PoE power for cameras, readers and Wi-Fi',
          'Room to add new desks and devices easily',
        ],
      }}
      benefits={benefits}
      capabilities={capabilities}
      considerations={considerations}
      maintenanceInfo={{
        title: 'Network and cabling AMC',
        text: 'Cables get knocked, switch fans fill with dust and power surges damage ports. Our AMC covers quarterly patch panel tests, port checks, rack cleaning, heat checks and on-site visits.',
        amcLink: '/services/amc',
      }}
      applications={applications}
      faqs={faqs}
      relatedLinks={[
        { label: 'CCTV Surveillance', href: '/services/cctv' },
        { label: 'EPABX & Intercom Systems', href: '/services/epabx' },
        { label: 'Biometric Access Control', href: '/services/biometrics' },
        { label: 'Video Door Phone (VDP)', href: '/services/vdp' },
        { label: 'Annual Maintenance Contracts (AMC)', href: '/services/amc' },
      ]}
      ctaHeadline="Planning new cabling or a network?"
      ctaSub="We count your points on site in Delhi-NCR, plan the cable routes and give you an itemised quote."
    />
  )
}
