import { Camera, Video, Fingerprint, PhoneCall, Network, Wrench } from 'lucide-react'
import IndustryLayout from '../../components/IndustryLayout'
import { images } from '../../assets/imageMap'

const PROBLEMS = [
  'Blind spots in corridors, stairwells, playgrounds and at the gate during dispersal',
  'No record of who entered the campus or picked up a student',
  'Paper staff registers that are slow to check and easy to dispute',
  'Old intercom lines between the office, staff room and gate that no longer work',
]

const SETUP = [
  { title: 'Campus CCTV', desc: 'Cameras for gates, corridors, labs and playgrounds, viewable on your phone.', href: '/services/cctv', icon: Camera },
  { title: 'Gate visitor control', desc: 'Video door phones so the guard can confirm visitors with the office.', href: '/services/vdp', icon: Video },
  { title: 'Staff biometric attendance', desc: 'Fingerprint or face terminals with reports the office can export.', href: '/services/biometrics', icon: Fingerprint },
  { title: 'Campus intercom and EPABX', desc: 'Extensions for the principal, office, staff rooms and gate.', href: '/services/epabx', icon: PhoneCall },
  { title: 'Network cabling for labs', desc: 'CAT6 cabling and racks for computer labs and smart classrooms.', href: '/services/networking', icon: Network },
  { title: 'Annual maintenance', desc: 'Checks before each term so cameras and recorders keep working.', href: '/services/amc', icon: Wrench },
]

export default function SchoolsPage() {
  return (
    <IndustryLayout
      seo={{
        title: 'CCTV & Security Systems for Schools and Colleges in Delhi-NCR | OM Communication',
        description: 'Campus CCTV, gate visitor control, staff biometric attendance, intercom and network cabling for schools, colleges and coaching institutes across Delhi-NCR.',
        canonical: '/industries/schools',
      }}
      crumb="Schools & Colleges"
      hero={{
        title: 'CCTV and security for schools and colleges',
        lede: 'Cameras from the gate to the classroom, visitor checks at the gate, and staff attendance that is easy to check.',
        image: images.services.cctv.dome,
        imageAlt: 'Dome CCTV camera installed on a ceiling for indoor campus corridor surveillance',
      }}
      problems={PROBLEMS}
      setup={SETUP}
      cta={{ title: 'Plan a campus survey', text: "We'll look at your gates, layout and existing equipment, then send a quote." }}
    />
  )
}
