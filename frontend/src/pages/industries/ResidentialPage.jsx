import { PhoneCall, Camera, Video, Wrench } from 'lucide-react'
import IndustryLayout from '../../components/IndustryLayout'
import { images } from '../../assets/imageMap'

const PROBLEMS = [
  'Dead intercom lines from corroded Krone blocks in the tower shafts',
  'Blind spots in basements, lift lobbies and along the back wall',
  'Guards who cannot reach flats, so visitors walk in unchecked',
  'Contractors who never come back to maintain what they fitted',
]

const SETUP = [
  { title: 'Tower intercom rewiring', desc: 'We replace old riser cabling and Krone blocks so every flat gets a clear line.', href: '/services/epabx', icon: PhoneCall },
  { title: 'Gate and basement CCTV', desc: 'HD or IP cameras on the boundary wall, gates and basements.', href: '/services/cctv', icon: Camera },
  { title: 'Video door phones', desc: 'Residents see and speak to visitors, linked to the guard console.', href: '/services/vdp', icon: Video },
  { title: 'Yearly maintenance', desc: 'Scheduled visits so cameras and intercoms keep working.', href: '/services/amc', icon: Wrench },
]

const JOB = {
  title: '84-floor multi-tower society, Ghaziabad',
  desc: 'We replaced corroded Krone modules in the riser shafts of every tower. Guard-to-flat calls are clear again, with no cross-talk.',
  facts: [['Scope', 'Intercom cabling across all towers'], ['Location', 'Ghaziabad, NCR'], ['Now', 'Under our maintenance contract']],
}

export default function ResidentialPage() {
  return (
    <IndustryLayout
      seo={{
        title: 'Residential Societies & High-Rise Security Solutions | OM Communication',
        description: 'CCTV, intercom rewiring, video door phones and yearly maintenance for housing societies and RWAs across Delhi-NCR.',
        canonical: '/industries/residential',
      }}
      crumb="Residential Societies"
      hero={{
        title: 'CCTV and intercoms for housing societies',
        lede: 'We fix dead intercom lines, cover gates and basements with cameras, and keep it all running under one contract.',
        image: images.industries.residential.cctv,
        imageAlt: 'CCTV cameras covering the grounds of a residential high-rise society',
      }}
      problems={PROBLEMS}
      setup={SETUP}
      job={JOB}
      cta={{ title: 'Book a survey for your society', text: "We'll check your shaft wiring and camera coverage, then send a quote." }}
    />
  )
}
