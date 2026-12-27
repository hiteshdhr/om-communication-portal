import { Fingerprint, Shield, Users, Clock, Lock, KeyRound, Smartphone, CheckCircle2 } from 'lucide-react'
import ServicePageLayout from '../../components/ServiceShared'
import { images } from '../../assets/imageMap'

const benefits = [
  {
    icon: Shield,
    title: 'No proxy attendance',
    desc: 'A face or fingerprint cannot be lent to a colleague, so proxy punching stops.',
  },
  {
    icon: Lock,
    title: 'Lock sensitive rooms',
    desc: 'Only approved staff can open server rooms, cash rooms, cabins and labs.',
  },
  {
    icon: Clock,
    title: 'Attendance done for you',
    desc: 'In-time, out-time, late marks and overtime are logged and ready for payroll.',
  },
  {
    icon: Users,
    title: 'Touchless face entry',
    desc: 'Staff walk up and the door opens, with no queue at shift change.',
  },
  {
    icon: KeyRound,
    title: 'Face, finger, card or PIN',
    desc: 'Use one method or combine them, depending on how secure the door must be.',
  },
  {
    icon: Smartphone,
    title: 'One dashboard for all branches',
    desc: 'Add staff, set door access and see attendance for every branch in one place.',
  },
]

const capabilities = [
  'Face recognition terminals with anti-spoofing',
  'Fingerprint readers with scratch-resistant glass',
  'RFID card and keyfob readers, EM and Mifare',
  'EM locks, 600 lb and 1200 lb',
  'Drop-bolt locks and strikes for glass, wood, metal',
  'Break-glass units and push-to-exit switches',
  '1, 2 and 4-door access controllers',
  'Turnstile and flap barrier connection',
  'USB enrolment scanners for HR onboarding',
  'Attendance software with Excel, CSV and payroll export',
  'Battery-backed lock power with fire alarm link',
  'AMC, sensor cleaning and software support',
]

const considerations = [
  {
    title: 'Door type and brackets',
    desc: 'Glass doors need U-brackets, and narrow wooden frames need L or ZL brackets.',
  },
  {
    title: 'Fire alarm link',
    desc: 'Controlled doors must unlock by themselves when the fire alarm goes off.',
  },
  {
    title: 'Battery backup',
    desc: 'EM locks only stay locked while powered, so they need a 12V supply with battery.',
  },
  {
    title: 'Light on the face reader',
    desc: 'Do not point face readers at strong sunlight, or recognition slows down.',
  },
]

const applications = [
  { label: 'IT offices and coworking', desc: 'Face attendance, server room access and payroll export.' },
  { label: 'Factories', desc: 'Turnstiles with biometrics for shift workers.' },
  { label: 'Hospitals and labs', desc: 'Touchless access to OTs and pharmacy stores, plus staff attendance.' },
  { label: 'Banks and finance offices', desc: 'Two-step access for cash vaults, server rooms and record rooms.' },
  { label: 'Gyms and clubs', desc: 'Card or fingerprint turnstiles that stop members whose plan has expired.' },
  { label: 'Schools and colleges', desc: 'Staff attendance and SMS alerts when students arrive.' },
]

const faqs = [
  {
    q: 'How does biometric access control work?',
    a: 'A face, fingerprint or card reader is wired to an electronic lock. When it matches an enrolled person, it releases the lock and the door opens.',
  },
  {
    q: 'What is the difference between fail-safe and fail-secure locks?',
    a: 'Fail-safe locks, like EM locks, open when power is cut, so people can get out in a fire. Fail-secure locks, like drop-bolts, stay locked without power. Office and fire-exit doors normally use fail-safe locks with an emergency release.',
  },
  {
    q: 'Can attendance data go into our payroll software?',
    a: 'Yes. The software logs in-time, out-time, breaks, late marks, half-days and overtime. You can export it to Excel or CSV, or link it to payroll software like Tally, Spine, GreytHR and Keka.',
  },
  {
    q: 'Does face recognition work with masks or glasses?',
    a: 'Yes. The terminals read the eyes, nose bridge and forehead, so glasses, beards and surgical masks are usually fine.',
  },
  {
    q: 'Will it work during an internet or power cut?',
    a: 'Yes. Each terminal keeps staff data and punches in its own memory and syncs when the internet is back. A 12V battery backup keeps locks and readers running in a power cut.',
  },
  {
    q: 'Do you service existing biometric machines?',
    a: 'Yes. We take AMC and on-call work across Delhi-NCR: sensor faults, worn EM locks and exit buttons, software reinstalls and staff re-enrolment.',
  },
]

export default function BiometricsPage() {
  return (
    <ServicePageLayout
      seo={{
        title: 'Biometric Attendance & Access Control Systems Delhi-NCR | Om Communication Work',
        description: 'Fingerprint and face attendance, RFID access control and EM door locks, installed and maintained in Delhi, Noida, Gurgaon and Ghaziabad.',
        canonical: '/services/biometrics',
      }}
      breadcrumbs={[
        { label: 'Services', href: '/services' },
        { label: 'Biometric & Access Control' },
      ]}
      hero={{
        eyebrow: 'Biometric & Access Control Systems',
        h1: 'Access that knows<br /><span class="gradient-text">who belongs.</span>',
        sub: 'Face and fingerprint attendance, door locks and payroll-ready reports for offices, factories and schools in Delhi-NCR.',
        image: images.services.biometrics.rfid,
        imageAlt: 'Biometric RFID card reader and electronic access control door installation by Om Communication Work',
      }}
      overview="We fit anything from one biometric lock on a glass door to turnstiles and multi-branch attendance. Doors are wired to open on fire alarm, and reports go straight to payroll."
      whyNeeded={{
        title: 'Why registers and keys stop working',
        text: 'Keys get lost or copied, and paper registers invite proxy signing and payroll arguments. A biometric system gives you:',
        points: [
          'No more proxy attendance',
          'Each room open only to the right people',
          'Attendance reports ready without manual counting',
          'A time-stamped record of who went in and out',
        ],
      }}
      benefits={benefits}
      capabilities={capabilities}
      considerations={considerations}
      maintenanceInfo={{
        title: 'Biometric and access control AMC',
        text: 'Doors open hundreds of times a day, so exit buttons wear, brackets shift and batteries fail. Our AMC covers lock checks, sensor cleaning, power tests and technician visits across Delhi-NCR.',
        amcLink: '/services/amc',
      }}
      applications={applications}
      faqs={faqs}
      relatedLinks={[
        { label: 'CCTV Surveillance', href: '/services/cctv' },
        { label: 'Video Door Phone (VDP)', href: '/services/vdp' },
        { label: 'EPABX & Intercom Systems', href: '/services/epabx' },
        { label: 'Structured Cabling & Networking', href: '/services/networking' },
        { label: 'Annual Maintenance Contracts (AMC)', href: '/services/amc' },
      ]}
      ctaHeadline="Need biometric attendance or door access?"
      ctaSub="We check your doors on site in Delhi-NCR and send a quote with everything included."
    />
  )
}
