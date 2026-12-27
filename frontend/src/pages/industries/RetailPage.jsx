import { Camera, Smartphone, Fingerprint, Network, Wrench } from 'lucide-react'
import IndustryLayout from '../../components/IndustryLayout'
import { images } from '../../assets/imageMap'

const PROBLEMS = [
  'Disputes over cash at the billing counter',
  'Stock going missing from the stockroom',
  'Owners who want to check every branch from one phone',
  'Loose wires spoiling the look of the store',
]

const SETUP = [
  { title: 'Billing counter cameras', desc: 'Varifocal cameras set up to see the counter clearly.', href: '/services/cctv', icon: Camera },
  { title: 'Phone viewing for all branches', desc: 'Watch every store, live or recorded, on your phone.', href: '/services/cctv', icon: Smartphone },
  { title: 'Stockroom access', desc: 'Fingerprint or card locks on the stockroom door.', href: '/services/biometrics', icon: Fingerprint },
  { title: 'Concealed cabling', desc: 'Wiring hidden so the showroom finish stays clean.', href: '/services/networking', icon: Network },
  { title: 'Maintenance support', desc: 'Regular check-ups so nothing fails in the middle of a sale.', href: '/services/amc', icon: Wrench },
]

const JOB = {
  title: 'Multi-branch retail outlets, Delhi-NCR',
  desc: 'We fitted dome cameras over the billing counters and biometric staff attendance in each store. Management watches every branch from one app.',
  facts: [['Scope', 'Counter CCTV, biometrics and phone viewing'], ['Location', 'Delhi-NCR'], ['Now', 'Under our maintenance contract']],
}

export default function RetailPage() {
  return (
    <IndustryLayout
      seo={{
        title: 'Retail Chains & Store Security Solutions | OM Communication',
        description: 'Billing counter CCTV, stockroom access, staff attendance and phone viewing across branches for shops and showrooms in Delhi-NCR.',
        canonical: '/industries/retail',
      }}
      crumb="Retail Chains & Outlets"
      hero={{
        title: 'CCTV for shops, showrooms and retail chains',
        lede: 'See your billing counters and stockroom from your phone, across every branch.',
        image: images.industries.commercial.monitoring,
        imageAlt: 'CCTV camera watching a retail store aisle',
      }}
      problems={PROBLEMS}
      setup={SETUP}
      job={JOB}
      cta={{ title: 'Book a survey for your store', text: "We'll check counter angles, aisle coverage and the network for phone viewing, then send a quote." }}
    />
  )
}
