// One key per place an image appears, so no photo repeats across pages.
// Photos are Unsplash-licensed stock, stored in public/images as webp.

import ocwLogo from './ocw/01-brand/ocw-logo.webp'

const photo = (name) => `/images/${name}.webp`

export const images = {
  brand: {
    logo: ocwLogo,
  },
  hero: {
    cctv: photo('hero-cctv-monitoring'),
    epabx: photo('hero-office-desk-phone'),
    amc: photo('hero-technician-panel'),
  },
  home: {
    stories: {
      cctv: photo('story-cctv-wall-cameras'),
      vdp: photo('story-gate-keypad'),
      epabx: photo('story-ip-phone'),
      access: photo('story-access-panel'),
      cabling: photo('story-network-cables'),
    },
    projects: {
      controlRoom: photo('project-cctv-security-room'),
      factoryBoundary: photo('project-factory-pole-cameras'),
      serverRack: photo('project-server-rack'),
      phoneWiring: photo('project-phone-wiring-frame'),
    },
  },
  about: {
    siteVisit: photo('about-panel-testing'),
  },
  projects: {
    hero: photo('projects-building-cameras'),
    society: photo('project-society-riser-wiring'),
    factory: photo('project-factory-bullet-camera'),
    office: photo('project-office-card-reader'),
    gatedSociety: photo('project-parking-camera'),
    retail: photo('project-shop-dome-camera'),
  },
  industries: {
    residential: {
      hero: photo('industry-residential-society'),
      card: photo('industry-residential-towers'),
    },
    factories: {
      hero: photo('industry-factory-floor'),
      card: photo('industry-warehouse-aisle'),
    },
    offices: {
      hero: photo('industry-office-corridor'),
      card: photo('industry-office-turnstiles'),
    },
    retail: {
      hero: photo('industry-retail-store'),
      card: photo('industry-market-shops'),
    },
    schools: {
      hero: photo('industry-school-campus'),
      card: photo('industry-college-building'),
    },
  },
  services: {
    hero: {
      cctv: photo('service-cctv-bullet-cameras'),
      epabx: photo('service-epabx-desk-phone'),
      vdp: photo('service-vdp-doorbell'),
      biometrics: photo('service-face-recognition'),
      networking: photo('service-network-rack-cables'),
      amc: photo('service-amc-technician'),
    },
    card: {
      cctv: photo('card-cctv-wall'),
      epabx: photo('card-desk-telephone'),
      vdp: photo('card-door-intercom'),
      biometrics: photo('card-fingerprint-scanner'),
      networking: photo('card-patch-panel'),
      amc: photo('card-amc-hardhat-technician'),
    },
  },
  installation: {
    hero: photo('installation-fiber-rack'),
  },
  solutions: {
    conduit: photo('solutions-conduit'),
    building: photo('solutions-building-site'),
  },
}

export default images
