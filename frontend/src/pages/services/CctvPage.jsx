import { Camera, Shield, Eye, Lock, HardDrive, Smartphone, Zap, CheckCircle2 } from 'lucide-react'
import ServicePageLayout from '../../components/ServiceShared'
import { images } from '../../assets/imageMap'

const benefits = [
  {
    icon: Eye,
    title: 'No blind spots',
    desc: 'We plan camera angles to cover gates, boundary walls, corridors and corners.',
  },
  {
    icon: HardDrive,
    title: 'More days of recording',
    desc: 'H.265+ compression stores more days of footage on the same hard disk.',
  },
  {
    icon: Smartphone,
    title: 'Watch on your phone',
    desc: 'See live and recorded video on your phone or laptop, with separate logins per user.',
  },
  {
    icon: Zap,
    title: 'Clear video at night',
    desc: 'Infrared and colour night cameras show faces and number plates after dark.',
  },
  {
    icon: Shield,
    title: 'Alerts on your phone',
    desc: 'Mark a line or zone, and your phone gets an alert when someone crosses it.',
  },
  {
    icon: Lock,
    title: 'Cables in proper conduit',
    desc: 'ISI-marked PVC or GI pipe protects the wiring from weather, damage and tampering.',
  },
]

const capabilities = [
  'IP cameras, 2MP up to 4K',
  'HD analog cameras for low-cost upgrades',
  'NVRs with RAID and hot-swap drive bays',
  'DVRs with H.265+ compression',
  'PTZ cameras with optical zoom and patrols',
  'Colour night vision and starlight cameras',
  'PoE switches and PoE camera wiring',
  'Control room setup and video walls',
  'Concealed PVC and surface GI conduit',
  'Phone viewing over cloud or static IP',
  'Motion, line-crossing and intrusion alerts',
  'Lens cleaning, realignment and routine checks',
]

const considerations = [
  {
    title: 'Resolution vs. storage days',
    desc: 'Higher resolution needs bigger hard disks; we size them for 30 to 90 days.',
  },
  {
    title: 'Indoor or outdoor cameras',
    desc: 'Outdoor cameras need IP66/IP67 weatherproof, vandal-proof bodies to last through dust, rain and heat.',
  },
  {
    title: 'Bright light at entrances',
    desc: 'Gates facing strong backlight need WDR cameras, or faces come out as dark shadows.',
  },
  {
    title: 'Backup power',
    desc: 'Put the NVR and PoE switch on a UPS so recording continues during power cuts.',
  },
]

const applications = [
  { label: 'Offices and IT parks', desc: 'Reception, server room, work floor and parking.' },
  { label: 'Factories', desc: 'Boundary, shop floor, store room and loading bay.' },
  { label: 'Housing societies', desc: 'Boundary walls, gates, lift lobbies and play areas.' },
  { label: 'Shops and showrooms', desc: 'Cash counter, aisles and stock areas.' },
  { label: 'Warehouses', desc: 'Long-range cameras for high ceilings, loading docks and dispatch.' },
  { label: 'Hospitals and schools', desc: 'Corridors, entry gates, emergency wards and campus boundaries.' },
]

const faqs = [
  {
    q: 'What is the difference between IP and HD analog CCTV?',
    a: 'IP cameras run on CAT6 network cable, give higher resolution (up to 4K) and take power over the same cable. HD analog cameras use coaxial cable to a DVR. They cost less and suit small homes and shops.',
  },
  {
    q: 'How many days of recording can I store?',
    a: 'It depends on the number of cameras, the resolution, and whether you record all the time or only on motion. We work out the hard disk size at the site visit, usually for 15 to 90 days.',
  },
  {
    q: 'Can I watch my cameras on my phone when I am away?',
    a: 'Yes. We set up the app on Android or iPhone. As long as the recorder has internet, you can see live video, play back recordings and get alerts.',
  },
  {
    q: 'How does night vision work in complete darkness?',
    a: 'Most cameras use infrared light, which you cannot see, and record in black and white. Colour night cameras use a wide lens and a small warm light to record in colour.',
  },
  {
    q: 'What happens to recording during a power cut?',
    a: 'We put the recorder, switch and cameras on a UPS, so recording carries on during a power cut.',
  },
  {
    q: 'Do you maintain CCTV systems installed by someone else?',
    a: 'Yes. We take AMC and repair work on existing systems across Delhi-NCR: camera realignment, lens cleaning, rewiring, NVR firmware updates, power supply replacement and storage recovery.',
  },
]

export default function CctvPage() {
  return (
    <ServicePageLayout
      seo={{
        title: 'CCTV Installation & Surveillance Systems Delhi-NCR | Om Communication Work',
        description: 'IP and HD CCTV camera installation, NVR setup, phone viewing and AMC maintenance in Delhi, Noida, Gurgaon and Ghaziabad.',
        canonical: '/services/cctv',
      }}
      breadcrumbs={[
        { label: 'Services', href: '/services' },
        { label: 'CCTV Surveillance' },
      ]}
      hero={{
        eyebrow: 'CCTV Surveillance Systems',
        h1: 'See everything.<br /><span class="gradient-text">Miss nothing.</span>',
        sub: 'IP cameras, night vision, recording and phone viewing for homes, shops, offices and factories in Delhi-NCR.',
        image: images.services.cctv.industrial,
        imageAlt: 'Industrial CCTV surveillance camera and monitoring installation by Om Communication Work',
      }}
      overview="We handle the whole job, from planning camera positions and laying cables to setting up the recorder and the app on your phone."
      whyNeeded={{
        title: 'Why a proper CCTV setup matters',
        text: 'Cheap DIY cameras drop Wi-Fi, blur at night and run out of storage. A properly installed system gives you:',
        points: [
          'Fewer thefts, because people can see the cameras',
          'Clear, time-stamped footage when you need proof',
          'A live view of every gate and corner from one screen',
          'An eye on staff safety and work areas',
        ],
      }}
      benefits={benefits}
      capabilities={capabilities}
      considerations={considerations}
      maintenanceInfo={{
        title: 'CCTV maintenance',
        text: 'Dust on domes, loose connectors and ageing hard disks can stop recording without warning. Our AMC covers quarterly visits, lens cleaning, power checks and hard disk checks.',
        amcLink: '/services/amc',
      }}
      applications={applications}
      faqs={faqs}
      relatedLinks={[
        { label: 'Video Door Phone (VDP)', href: '/services/vdp' },
        { label: 'Biometric Access Control', href: '/services/biometrics' },
        { label: 'EPABX & Intercom Systems', href: '/services/epabx' },
        { label: 'Structured Cabling & Networking', href: '/services/networking' },
        { label: 'Annual Maintenance Contracts (AMC)', href: '/services/amc' },
      ]}
      ctaHeadline="Need CCTV installed or upgraded?"
      ctaSub="We visit your site in Delhi-NCR, check where the cameras should go and give you a written quote."
    />
  )
}
