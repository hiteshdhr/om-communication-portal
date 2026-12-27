export const SERVICE_AREAS = [
  {
    slug: 'delhi',
    name: 'Delhi',
    region: 'Delhi',
    intro: 'We install and maintain CCTV, EPABX, intercom, biometric and network systems for homes, builder floors, shops, offices and institutions across Delhi.',
    siteTypes: [
      { label: 'Independent houses & builder floors', detail: 'Gate and parking cameras, video door phones, and mobile viewing for each floor.', href: '/industries/residential' },
      { label: 'Shops & market showrooms', detail: 'Cash counter cameras, staff attendance, and remote viewing for owners.', href: '/industries/retail' },
      { label: 'Offices & institutions', detail: 'Office intercom and EPABX, door access control, and structured cabling.', href: '/industries/offices' },
    ],
  },
  {
    slug: 'noida',
    name: 'Noida',
    region: 'Uttar Pradesh',
    intro: 'Noida has sector housing societies next to offices and IT companies. We fit society gate and basement cameras, and office phones and door access.',
    siteTypes: [
      { label: 'Corporate offices & IT companies', detail: 'Multi-extension office PABX, glass-door biometric access, and CAT6 cabling.', href: '/industries/offices' },
      { label: 'Sector housing societies', detail: 'Gate, perimeter and basement CCTV with a guard room monitoring setup.', href: '/industries/residential' },
      { label: 'Factories & industrial units', detail: 'Perimeter night-vision cameras and shift attendance terminals.', href: '/industries/factories' },
    ],
    project: { title: 'Multi-storey corporate head office', summary: 'Office PABX with auto-attendant, biometric locks on the glass doors and CAT6 cabling to the workstations.' },
  },
  {
    slug: 'greater-noida',
    name: 'Greater Noida',
    region: 'Uttar Pradesh',
    intro: 'Greater Noida has new high-rise societies, industrial areas and many schools and colleges. We plan systems for large campuses and multi-tower layouts.',
    siteTypes: [
      { label: 'New high-rise societies', detail: 'Tower intercom cabling, video door phones, and common-area CCTV.', href: '/industries/residential' },
      { label: 'Schools & colleges', detail: 'Classroom and corridor cameras, gate visitor control, and staff attendance.', href: '/industries/schools' },
      { label: 'Industrial plots & warehouses', detail: 'Long-range perimeter cameras and loading bay monitoring.', href: '/industries/factories' },
    ],
  },
  {
    slug: 'gurugram',
    name: 'Gurugram (Gurgaon)',
    region: 'Haryana',
    intro: 'Gurugram has corporate offices, co-working floors and high-rise towers. We set up office phones, door access and cameras floor by floor.',
    siteTypes: [
      { label: 'Corporate & co-working offices', detail: 'EPABX and IP phones, visitor screening, and server rack wiring.', href: '/industries/offices' },
      { label: 'High-rise residential towers', detail: 'Gate-to-flat intercom, lift lobby cameras, and society AMC.', href: '/industries/residential' },
      { label: 'Retail & showrooms', detail: 'Billing counter cameras and multi-store remote viewing.', href: '/industries/retail' },
    ],
  },
  {
    slug: 'ghaziabad',
    name: 'Ghaziabad',
    region: 'Uttar Pradesh',
    intro: 'Ghaziabad has many large multi-tower societies where intercom wiring and gate security often fail. We rewire riser shafts and fit cameras across the society.',
    siteTypes: [
      { label: 'Multi-tower societies', detail: 'Riser shaft intercom rewiring, Krone module replacement, and guard consoles.', href: '/industries/residential' },
      { label: 'Factories & industrial units', detail: 'Boundary cameras with night vision and biometric attendance.', href: '/industries/factories' },
      { label: 'Shops & commercial complexes', detail: 'Counter and entrance cameras with phone viewing.', href: '/industries/retail' },
    ],
    project: { title: '84-floor multi-tower residential complex', summary: 'New multi-pair cable in the riser shafts and new Krone modules on every floor, so every flat can call the gate again.' },
  },
  {
    slug: 'faridabad',
    name: 'Faridabad',
    region: 'Haryana',
    intro: 'Faridabad has a big industrial base next to residential sectors. We fit heavy-duty boundary cameras for plants and simple systems for homes and societies.',
    siteTypes: [
      { label: 'Factories & manufacturing plants', detail: 'Perimeter IR cameras, conduit wiring, and shift-based attendance.', href: '/industries/factories' },
      { label: 'Residential sectors & societies', detail: 'Gate cameras, video door phones, and intercom repair.', href: '/industries/residential' },
      { label: 'Offices & showrooms', detail: 'Office EPABX, door access, and counter cameras.', href: '/industries/offices' },
    ],
  },
]

export function findServiceArea(slug) {
  return SERVICE_AREAS.find(area => area.slug === slug)
}
