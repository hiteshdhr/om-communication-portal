import { Camera, Network, Fingerprint, Truck, Server } from 'lucide-react'
import IndustryLayout from '../../components/IndustryLayout'
import { images } from '../../assets/imageMap'

const PROBLEMS = [
  'Long boundary walls that need clear night vision',
  'Dust, vibration and power spikes that damage equipment',
  'Large shift workforces with attendance kept on paper',
  'Loading bays with no camera, so stock goes missing',
]

const SETUP = [
  { title: 'Boundary wall cameras', desc: '4MP IP cameras with IR night vision for long perimeters.', href: '/services/cctv', icon: Camera },
  { title: 'Armoured cable in conduit', desc: 'Cable laid in metal or ISI-grade PVC conduit for rough conditions.', href: '/services/networking', icon: Network },
  { title: 'Shift attendance', desc: 'Biometric terminals that log every worker on every shift.', href: '/services/biometrics', icon: Fingerprint },
  { title: 'Loading bay coverage', desc: 'Detailed cameras on docks and dispatch areas.', href: '/services/cctv', icon: Truck },
  { title: 'Server rack and backup', desc: 'Racks with surge protection and battery backup for the recorders.', href: '/services/networking', icon: Server },
]

const JOB = {
  title: 'Manufacturing and logistics plant, Delhi-NCR',
  desc: 'We put up 48 HD IP cameras across raw material storage, assembly lines, dispatch bays and the fence, all watched from one security room. Shift-wise biometric access went in at the same time.',
  facts: [['Scope', 'CCTV and biometric access control'], ['Sector', 'Manufacturing'], ['Support', 'Priority maintenance contract']],
}

export default function FactoriesPage() {
  return (
    <IndustryLayout
      seo={{
        title: 'Industrial Plant & Factory Security Solutions | OM Communication',
        description: 'Boundary and loading bay CCTV, conduit wiring and shift-wise biometric attendance for factories and warehouses across Delhi-NCR.',
        canonical: '/industries/factories',
      }}
      crumb="Factories & Industrial"
      hero={{
        title: 'CCTV and attendance for factories and warehouses',
        lede: 'Cameras that see the boundary wall at night, cabling that survives dust and vibration, and attendance for every shift.',
        image: images.industries.industrial.factory,
        imageAlt: 'Perimeter CCTV cameras at an industrial manufacturing plant',
      }}
      problems={PROBLEMS}
      setup={SETUP}
      job={JOB}
      cta={{ title: 'Book a survey for your plant', text: "We'll walk your cable routes, power points and blind spots, then send a quote." }}
    />
  )
}
