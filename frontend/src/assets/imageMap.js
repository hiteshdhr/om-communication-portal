// Centralized Image Registry for OM Communication Works (OCW)
// All assets sourced from verified structured folder

// Brand
import ocwLogo from './ocw/01-brand/ocw-logo.webp'

// Homepage Hero & Promotional Assets
import securitySurveillanceHero from './ocw/02-homepage/hero/security-surveillance-hero.webp'
import services4PanelCollage from './ocw/02-homepage/services-preview/services-4-panel-collage.webp'

// CCTV Service Assets
import cctvDomeInstallation from './ocw/03-services/cctv/cctv-dome-installation.webp'
import cctvExteriorInstallation from './ocw/03-services/cctv/cctv-exterior-installation.webp'
import cctvIndustrialMonitoring from './ocw/03-services/cctv/cctv-industrial-monitoring.webp'
import cctvResidentialInstallation from './ocw/03-services/cctv/cctv-residential-installation.webp'
import cctvTechnicianCeilingInstallation from './ocw/03-services/cctv/cctv-technician-ceiling-installation.webp'
import cctvTechnicianInstallation2 from './ocw/03-services/cctv/cctv-technician-installation-2.webp'
import cctvTechnicianInstallation from './ocw/03-services/cctv/cctv-technician-installation.webp'
import cctvWarehouseSurveillance from './ocw/03-services/cctv/cctv-warehouse-surveillance.webp'

// EPABX & Telecom Assets
import epabxOfficeCablingInstallation from './ocw/03-services/epabx-telecom/epabx-office-cabling-installation.webp'
import epabxOfficePhones from './ocw/03-services/epabx-telecom/epabx-office-phones.webp'
import epabxSystemTechnician from './ocw/03-services/epabx-telecom/epabx-system-technician.webp'
import epabxTelephoneConsole from './ocw/03-services/epabx-telecom/epabx-telephone-console.webp'
import telecomCablingTechnician from './ocw/03-services/epabx-telecom/telecom-cabling-technician.webp'
import telecomRackTechnician from './ocw/03-services/epabx-telecom/telecom-rack-technician.webp'

// Video Door Phone (VDP) Assets
import vdpIndoorMonitor from './ocw/03-services/vdp/vdp-indoor-monitor.webp'
import vdpUserMonitoring from './ocw/03-services/vdp/vdp-user-monitoring.webp'

// Biometric & Access Control Assets
import accessControlGate from './ocw/03-services/biometric-access-control/access-control-gate.webp'
import accessControlTechnician from './ocw/03-services/biometric-access-control/access-control-technician.webp'
import biometricAccessReader from './ocw/03-services/biometric-access-control/biometric-access-reader.webp'
import biometricTerminalInstallation from './ocw/03-services/biometric-access-control/biometric-terminal-installation.webp'
import doorEntrySystemInstallation from './ocw/03-services/biometric-access-control/door-entry-system-installation.webp'
import rfidCardAccessControl from './ocw/03-services/biometric-access-control/rfid-card-access-control.webp'

// Structured Cabling Assets
import cat6CablingOfficeInstallation from './ocw/03-services/structured-cabling/cat6-cabling-office-installation.webp'
import networkCabinetEquipment from './ocw/03-services/structured-cabling/network-cabinet-equipment.webp'
import networkRackTechnician from './ocw/03-services/structured-cabling/network-rack-technician.webp'
import patchPanelCableManagement from './ocw/03-services/structured-cabling/patch-panel-cable-management.webp'
import serverNetworkRack from './ocw/03-services/structured-cabling/server-network-rack.webp'
import serverRackCableInstallation from './ocw/03-services/structured-cabling/server-rack-cable-installation.webp'
import structuredCablingServerRack from './ocw/03-services/structured-cabling/structured-cabling-server-rack.webp'
import structuredCablingTechnician from './ocw/03-services/structured-cabling/structured-cabling-technician.webp'

// Conduit Wiring Assets
import conduitCableInstallation from './ocw/03-services/conduit-wiring/conduit-cable-installation.webp'

// Turnkey Project Assets
import turnkeyProjectTeam from './ocw/03-services/turnkey-projects/turnkey-project-team.webp'
import turnkeySitePlanningTeam from './ocw/03-services/turnkey-projects/turnkey-site-planning-team.webp'

// Industry-Specific Assets
import commercialCctvMonitoring from './ocw/04-industries/commercial/commercial-cctv-monitoring.webp'
import securityControlRoom from './ocw/04-industries/commercial/security-control-room.webp'
import industrialCctvFactory from './ocw/04-industries/industrial/industrial-cctv-factory.webp'

// About & Corporate Consultation Assets
import technicianClientConsultation from './ocw/05-about/technician-client-consultation.webp'

export const images = {
  brand: {
    logo: ocwLogo,
  },
  hero: {
    background: cctvIndustrialMonitoring, // Clean high-resolution surveillance photo without baked text
    composite: securitySurveillanceHero,
  },
  preview: {
    collage: services4PanelCollage,
  },
  services: {
    cctv: {
      hero: cctvTechnicianCeilingInstallation,
      dome: cctvDomeInstallation,
      warehouse: cctvWarehouseSurveillance,
      residential: cctvResidentialInstallation,
      exterior: cctvExteriorInstallation,
      industrial: cctvIndustrialMonitoring,
      technician1: cctvTechnicianInstallation,
      technician2: cctvTechnicianInstallation2,
      technicianCeiling: cctvTechnicianCeilingInstallation,
    },
    epabx: {
      hero: epabxOfficeCablingInstallation,
      technician: epabxSystemTechnician,
      console: epabxTelephoneConsole,
      phones: epabxOfficePhones,
      cablingTech: telecomCablingTechnician,
      rackTech: telecomRackTechnician,
    },
    vdp: {
      hero: vdpIndoorMonitor,
      userMonitoring: vdpUserMonitoring,
    },
    biometrics: {
      hero: biometricAccessReader,
      rfid: rfidCardAccessControl,
      gate: accessControlGate,
      technician: accessControlTechnician,
      doorEntry: doorEntrySystemInstallation,
      terminal: biometricTerminalInstallation,
    },
    cabling: {
      serverRack: structuredCablingServerRack,
      rackTech: networkRackTechnician,
      equipment: networkCabinetEquipment,
      patchPanel: patchPanelCableManagement,
      cat6Office: cat6CablingOfficeInstallation,
      rackCableInst: serverRackCableInstallation,
      networkRack: serverNetworkRack,
      technician: structuredCablingTechnician,
      rack: networkCabinetEquipment,
    },
    networking: {
      serverRack: structuredCablingServerRack,
      rackTech: networkRackTechnician,
      equipment: networkCabinetEquipment,
      patchPanel: patchPanelCableManagement,
      cat6Office: cat6CablingOfficeInstallation,
      rackCableInst: serverRackCableInstallation,
      networkRack: serverNetworkRack,
      technician: structuredCablingTechnician,
      rack: networkCabinetEquipment,
      hero: structuredCablingServerRack,
    },
    conduit: {
      installation: conduitCableInstallation,
    },
    turnkey: {
      team: turnkeyProjectTeam,
      planning: turnkeySitePlanningTeam,
    },
    amc: {
      hero: cctvTechnicianInstallation2,
      technician: cctvTechnicianInstallation2,
      inspection: cctvTechnicianInstallation2,
      rackMaintenance: telecomRackTechnician,
      cableCheck: telecomCablingTechnician,
      serverCheck: networkRackTechnician,
    }
  },
  industries: {
    commercial: {
      controlRoom: securityControlRoom,
      monitoring: commercialCctvMonitoring,
    },
    industrial: {
      factory: industrialCctvFactory,
    },
    residential: {
      cctv: cctvResidentialInstallation,
      vdp: vdpIndoorMonitor,
    }
  },
  about: {
    consultation: technicianClientConsultation,
    team: turnkeySitePlanningTeam,
  },
  projects: {
    hero: turnkeyProjectTeam,
    sitePlanning: turnkeySitePlanningTeam,
    networkRack: structuredCablingServerRack,
    serverRack: structuredCablingServerRack,
    controlRoom: securityControlRoom,
    factory: industrialCctvFactory,
    industrialCctv: industrialCctvFactory,
    telecomCabinet: epabxOfficeCablingInstallation,
    technicianWork: structuredCablingTechnician,
  }
}

export default images
