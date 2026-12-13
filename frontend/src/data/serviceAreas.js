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
    intro: 'Noida mixes sector-wise housing societies with corporate offices and IT companies. We handle both: society gate and basement surveillance, and full office communication and access setups.',
    siteTypes: [
      { label: 'Corporate offices & IT companies', detail: 'Multi-extension office PABX, glass-door biometric access, and CAT6 cabling.', href: '/industries/offices' },
      { label: 'Sector housing societies', detail: 'Gate, perimeter and basement CCTV with a guard room monitoring setup.', href: '/industries/residential' },
      { label: 'Factories & industrial units', detail: 'Perimeter night-vision cameras and shift attendance terminals.', href: '/industries/factories' },
    ],
    project: { title: 'Multi-Story Corporate Headquarters', summary: 'Office PABX with auto-attendant, biometric glass-door access, and structured CAT6 cabling across workstation floors.' },
  },
  {
    slug: 'greater-noida',
    name: 'Greater Noida',
    region: 'Uttar Pradesh',
    intro: 'Greater Noida has newer high-rise societies, industrial areas and many colleges and schools. We plan systems that cover large campuses and multi-tower layouts from day one.',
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
    intro: 'Gurugram is home to corporate offices, co-working floors and high-rise residential towers. We set up office communication, access control and surveillance that scale floor by floor.',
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
    intro: 'Ghaziabad has many large multi-tower societies where intercom wiring and gate security are the most common problems. We overhaul riser shaft cabling and set up society-wide surveillance.',
    siteTypes: [
      { label: 'Multi-tower societies', detail: 'Riser shaft intercom rewiring, Krone module replacement, and guard consoles.', href: '/industries/residential' },
      { label: 'Factories & industrial units', detail: 'Boundary cameras with night vision and biometric attendance.', href: '/industries/factories' },
      { label: 'Shops & commercial complexes', detail: 'Counter and entrance cameras with phone viewing.', href: '/industries/retail' },
    ],
    project: { title: '84-Floor Multi-Tower Residential Complex', summary: 'Full vertical riser shaft overhaul with new multi-pair cabling and replaced Krone modules on every floor, restoring flat-to-gate calling across all towers.' },
  },
  {
    slug: 'faridabad',
    name: 'Faridabad',
    region: 'Haryana',
    intro: 'Faridabad has a large industrial base alongside residential sectors. We install heavy-duty perimeter surveillance for plants and practical home and society systems.',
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
