import { PhoneCall, Fingerprint, Network, Camera, Wrench } from 'lucide-react'
import IndustryLayout from '../../components/IndustryLayout'
import { images } from '../../assets/imageMap'

const PROBLEMS = [
  'Calls that cannot be passed between departments or floors',
  'Glass doors that need access control without ugly brackets',
  'Server racks full of loose, unlabelled cables',
  'No cameras on corridors, reception or the server room',
]

const SETUP = [
  { title: 'Office EPABX and intercom', desc: 'Extensions for every desk, with an auto-attendant for incoming calls.', href: '/services/epabx', icon: PhoneCall },
  { title: 'Fingerprint and card access', desc: 'Readers and locks for glass and wooden doors.', href: '/services/biometrics', icon: Fingerprint },
  { title: 'CAT6 data and voice cabling', desc: 'Structured cabling with labelled patch panels.', href: '/services/networking', icon: Network },
  { title: 'Dome cameras', desc: 'Cameras for reception, corridors and the server room.', href: '/services/cctv', icon: Camera },
  { title: 'Maintenance and support', desc: 'Scheduled check-ups, plus a visit when something stops working.', href: '/services/amc', icon: Wrench },
]

const JOB = {
  title: 'Multi-storey head office, Noida',
  desc: 'We laid CAT6 cabling, set up the office EPABX, fitted the server rack and added biometric access on glass partitions across 3 floors.',
  facts: [['Scope', 'EPABX, cabling and biometric access'], ['Location', 'Noida, Uttar Pradesh'], ['Now', 'Under our maintenance contract']],
}

export default function OfficesPage() {
  return (
    <IndustryLayout
      seo={{
        title: 'Commercial & Corporate Office Security Solutions | OM Communication',
        description: 'Office EPABX phones, biometric door access, visitor checks and CAT6 cabling for offices across Delhi-NCR.',
        canonical: '/industries/offices',
      }}
      crumb="Corporate Offices"
      hero={{
        title: 'Phones, door access and cabling for offices',
        lede: 'Extensions for every desk, fingerprint locks on glass doors and neat CAT6 cabling, all from one team.',
        image: images.industries.commercial.controlRoom,
        imageAlt: 'Security monitoring room in a corporate office',
      }}
      problems={PROBLEMS}
      setup={SETUP}
      job={JOB}
      cta={{ title: 'Planning an office setup?', text: "We'll visit, plan a neat concealed layout for your cabling and phones, and send a quote." }}
    />
  )
}
