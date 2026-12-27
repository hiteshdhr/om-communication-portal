import { DoorOpen, Shield, Video, Key, Smartphone, Lock, Eye, CheckCircle2 } from 'lucide-react'
import ServicePageLayout from '../../components/ServiceShared'
import { images } from '../../assets/imageMap'

const benefits = [
  {
    icon: Eye,
    title: 'See who is outside',
    desc: 'See and talk to visitors on screen before you open the door or gate.',
  },
  {
    icon: Key,
    title: 'Open the door from inside',
    desc: 'Unlock the door or gate from the indoor screen or your phone.',
  },
  {
    icon: Video,
    title: 'Visitor photos saved',
    desc: 'The unit saves a time-stamped photo or clip each time someone rings.',
  },
  {
    icon: Smartphone,
    title: 'Answer on your phone',
    desc: 'Take door calls on your phone when you are out, and unlock from there.',
  },
  {
    icon: Shield,
    title: 'Night vision',
    desc: "Infrared light shows the visitor's face clearly at night.",
  },
  {
    icon: Lock,
    title: 'Tough outdoor unit',
    desc: 'IP65 weatherproof metal body with a tamper alarm.',
  },
]

const capabilities = [
  'Villa systems, one door to four screens',
  'Apartment systems linked to the guard console',
  '7-inch and 10-inch touchscreen monitors',
  '1080p wide-angle door cameras, 120° to 140°',
  '2-wire and IP/PoE systems',
  'Rim lock, EM lock and door strike connection',
  'RFID card reader in the door unit',
  'Room-to-room intercom between monitors',
  'MicroSD slot for photos and video messages',
  'Wi-Fi gateway for phone answering and unlock',
  'IP65 metal door units with rain hoods',
  'AMC, lock power checks and wiring repair',
]

const considerations = [
  {
    title: 'Keep it out of direct sun',
    desc: 'A door unit facing the sun shows only glare, so we place it carefully or use WDR.',
  },
  {
    title: 'Separate power for the lock',
    desc: 'Locks need their own 12V supply; powering them from the monitor can burn it out.',
  },
  {
    title: 'Screen height',
    desc: 'We fit indoor screens at eye level, about 1.45 to 1.55 m from the floor.',
  },
  {
    title: '2-wire or IP/PoE',
    desc: 'Old buildings with bell wire suit 2-wire; new buildings are better off with IP/PoE.',
  },
]

const applications = [
  { label: 'Villas and independent houses', desc: 'Gate unit with screens on each floor and gate unlock.' },
  { label: 'Societies and high-rises', desc: 'Tower entrance panel linked to each flat and the guard console.' },
  { label: 'Office receptions', desc: 'Reception checks visitors on screen before releasing the magnetic lock.' },
  { label: 'Clinics', desc: 'Staff see patients at the door before letting them in.' },
  { label: 'Jewellery and high-value showrooms', desc: 'Double-door interlock with an on-screen check of every visitor.' },
  { label: 'Builder floors', desc: 'One gate panel that rings each floor separately.' },
]

const faqs = [
  {
    q: 'How does a video door phone work?',
    a: 'A camera unit with a bell button goes outside and a screen goes inside. When someone rings, you see and talk to them. If a lock is connected, you press a button to open the door.',
  },
  {
    q: 'Can a video door phone open the door?',
    a: 'Yes, if it is connected to an electronic rim lock, EM lock or door strike. You open it from the screen or the phone app.',
  },
  {
    q: 'Can I answer the door on my phone when I am away?',
    a: 'Yes, with our Wi-Fi and IP models. Calls come to your phone, and you can see the visitor, talk and unlock the door over the internet.',
  },
  {
    q: 'Can I have more than one indoor screen?',
    a: 'Yes. We often fit screens on each floor of duplexes, builder floors and villas. All screens ring together, and you can also call room to room.',
  },
  {
    q: 'Does it record who came while I was out?',
    a: 'Yes. Most indoor screens save a time-stamped photo or short clip each time the bell is pressed, on internal memory or a MicroSD card.',
  },
  {
    q: 'Can it use my existing doorbell wiring?',
    a: 'Yes. Our 2-wire systems carry video, audio, power and lock control over your old 2-core bell wire, so the walls do not need breaking.',
  },
]

export default function VdpPage() {
  return (
    <ServicePageLayout
      seo={{
        title: 'Video Door Phone (VDP) & Intercom Installation Delhi-NCR | Om Communication Work',
        description: 'Video door phone installation for villas, builder floors and apartments, with lock release and AMC in Delhi, Noida, Gurgaon and Ghaziabad.',
        canonical: '/services/vdp',
      }}
      breadcrumbs={[
        { label: 'Services', href: '/services' },
        { label: 'Video Door Phone' },
      ]}
      hero={{
        eyebrow: 'Video Door Phone Systems',
        h1: "Know who's<br /><span class=\"gradient-text\">at the door.</span>",
        sub: 'See and talk to visitors, open the door from inside, and answer from your phone. For villas, builder floors and apartments in Delhi-NCR.',
        image: images.services.vdp.userMonitoring,
        imageAlt: 'Video door phone indoor touch screen monitor and visitor identification by Om Communication Work',
      }}
      overview="We fit anything from a single villa doorbell with gate unlock to entry panels for whole apartment buildings, with night vision and phone answering where you need it."
      whyNeeded={{
        title: 'Why a plain doorbell is not enough',
        text: 'Opening the door without seeing who is there is a risk for families and office staff. A video door phone gives you:',
        points: [
          'A clear look at the face before you unlock',
          'A saved photo of every visitor and courier',
          'One-touch unlocking from the screen or your phone',
          'A way to deal with strangers without opening the door',
        ],
      }}
      benefits={benefits}
      capabilities={capabilities}
      considerations={considerations}
      maintenanceInfo={{
        title: 'VDP and lock servicing',
        text: 'Outdoor units take dust, heat and rain, and locks wear out with daily use. Our AMC covers lens cleaning, audio checks, lock alignment, power supply tests and wiring checks.',
        amcLink: '/services/amc',
      }}
      applications={applications}
      faqs={faqs}
      relatedLinks={[
        { label: 'CCTV Surveillance', href: '/services/cctv' },
        { label: 'Biometric Access Control', href: '/services/biometrics' },
        { label: 'EPABX & Intercom Systems', href: '/services/epabx' },
        { label: 'Structured Cabling & Networking', href: '/services/networking' },
        { label: 'Annual Maintenance Contracts (AMC)', href: '/services/amc' },
      ]}
      ctaHeadline="Get a video door phone fitted"
      ctaSub="We visit your home or office in Delhi-NCR, check the door and wiring, show you a working unit and give you a quote."
    />
  )
}
