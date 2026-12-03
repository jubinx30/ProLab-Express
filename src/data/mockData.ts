import type { LabOrderItem, PatientProfile, ServiceOption, VisitRecord } from '../types';

export const PROLAB_CONTACT = {
  phoneDisplay: '(209) 321-9840',
  phoneHref: 'tel:2093219840',
  email: 'Info@prolabxpress.com',
  emailHref: 'mailto:Info@prolabxpress.com',
  hqCity: 'Tracy, CA',
  serviceArea: 'Serving Tracy, Stockton, Sacramento, and the Bay Area.',
  website: 'prolabxpress.com',
};

export const SERVICE_OPTIONS: ServiceOption[] = [
  {
    id: 'venipuncture',
    shortName: 'Venipuncture Draw',
    title: 'Venipuncture Blood Draw',
    description:
      'At-home or office blood draw for routine, fasting, standing, or STAT lab orders.',
    homeTagline: 'Venipuncture, capillary, fasting, standing & STAT draws at your door.',
    icon: 'vaccines',
  },
  {
    id: 'pt-inr',
    shortName: 'PT/INR Point of Care',
    title: 'Point of Care Testing (PT/INR)',
    description:
      'On-site warfarin monitoring via Roche CoaguChek for rapid physician adjustments.',
    homeTagline: 'On-site Roche CoaguChek testing for rapid anticoagulation results.',
    icon: 'monitor_heart',
  },
  {
    id: 'specialty-kit',
    shortName: 'Specialty Kit Draw',
    title: 'Specialty Kit Draw',
    description:
      'Centrifuge processing and packaging for wellness or concierge test kits.',
    homeTagline: 'Centrifuge prep, ambient/frozen packaging & shipping coordination.',
    icon: 'biotech',
  },
  {
    id: 'specimen-courier',
    shortName: 'Specimen Pickup',
    title: 'Specimen Pickup & Courier',
    description:
      'Direct delivery of collected specimens to your preferred lab at no extra charge.',
    homeTagline: 'Direct delivery to Quest, LabCorp, or Sutter at no extra charge.',
    icon: 'local_shipping',
  },
];

export const ORDER_TYPES = [
  'Fasting Order',
  'Routine Order',
  'Standing Order',
  'STAT Order',
] as const;

export const LOCATION_TYPES = [
  { label: 'Private Residence', icon: 'home' },
  { label: 'Care Facility', icon: 'medical_services' },
  { label: 'Office', icon: 'apartment' },
] as const;

export const POPULAR_LABS = ['Quest Diagnostics', 'LabCorp', 'Sutter Health'];

export const MORNING_FASTING_SLOTS = [
  '6:30 AM – 7:30 AM',
  '7:30 AM – 8:30 AM',
  '8:30 AM – 9:30 AM',
  '9:30 AM – 10:30 AM',
];

export const AFTERNOON_SLOTS = [
  '12:00 PM – 1:30 PM',
  '1:30 PM – 3:00 PM',
  '3:00 PM – 4:30 PM',
  '4:30 PM – 6:00 PM',
];

export function getUpcomingDates(count = 7) {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const base = new Date();
  return Array.from({ length: count }, (_, idx) => {
    const d = new Date(base);
    d.setDate(base.getDate() + idx);
    const iso = d.toISOString().split('T')[0];
    return {
      iso,
      dayName: idx === 0 ? 'Today' : idx === 1 ? 'Tmrw' : days[d.getDay()],
      dayNum: String(d.getDate()),
      month: months[d.getMonth()],
      fullLabel: `${days[d.getDay()]}, ${months[d.getMonth()]} ${d.getDate()}`,
    };
  });
}

export const INITIAL_PROFILE: PatientProfile = {
  fullName: 'Elena Alvarez',
  phone: '(209) 555-0148',
  email: 'elena.alvarez@example.com',
  dob: '04/18/1968',
  savedAddress: '2941 W Lowell Ave, Tracy, CA 95377',
  preferredLab: 'Quest Diagnostics',
  smsReminders: true,
  fastingReminders: true,
};

export const INITIAL_VISITS: VisitRecord[] = [
  {
    id: 'PLX-4829',
    serviceId: 'venipuncture',
    serviceTitle: 'Venipuncture Blood Draw',
    orderType: 'Fasting Order',
    locationType: 'Private Residence',
    address: '2941 W Lowell Ave, Tracy, CA 95377',
    preferredLab: 'Quest Diagnostics',
    dateISO: new Date().toISOString().split('T')[0],
    dateLabel: 'Today',
    arrivalWindow: '7:30 AM – 8:30 AM',
    patientName: 'Elena Alvarez',
    patientPhone: '(209) 555-0148',
    accessNotes: 'Side gate unlocked; please ring doorbell.',
    status: 'en-route',
    statusBadge: 'En route • 18 min away',
    technician: {
      name: 'Marcus Reed, CPT-I',
      credential: 'CA CPT-I #49281 • BLS Certified',
      phone: '2093219840',
      etaText: '18 min away',
    },
  },
  {
    id: 'PLX-4612',
    serviceId: 'pt-inr',
    serviceTitle: 'Point of Care Testing (PT/INR)',
    orderType: 'Standing Order',
    locationType: 'Private Residence',
    address: '2941 W Lowell Ave, Tracy, CA 95377',
    preferredLab: 'Sutter Health',
    dateISO: '2026-11-18',
    dateLabel: 'Nov 18, 2026',
    arrivalWindow: '8:30 AM – 9:30 AM',
    patientName: 'Elena Alvarez',
    patientPhone: '(209) 555-0148',
    status: 'completed',
    statusBadge: 'Completed',
    technician: {
      name: 'Priya Nair, CPT-I',
      credential: 'CA CPT-I #51034 • BLS Certified',
      phone: '2093219840',
    },
    deliveryStatus: 'Results shared with Sutter Anticoagulation Clinic',
  },
  {
    id: 'PLX-4390',
    serviceId: 'venipuncture',
    serviceTitle: 'Venipuncture Blood Draw',
    orderType: 'Routine Order',
    locationType: 'Private Residence',
    address: '2941 W Lowell Ave, Tracy, CA 95377',
    preferredLab: 'LabCorp',
    dateISO: '2026-10-29',
    dateLabel: 'Oct 29, 2026',
    arrivalWindow: '9:30 AM – 10:30 AM',
    patientName: 'Elena Alvarez',
    patientPhone: '(209) 555-0148',
    status: 'completed',
    statusBadge: 'Completed',
    technician: {
      name: 'Marcus Reed, CPT-I',
      credential: 'CA CPT-I #49281 • BLS Certified',
      phone: '2093219840',
    },
    deliveryStatus: 'Delivered to LabCorp Tracy • No extra charge',
  },
];

export const INITIAL_LAB_ORDERS: LabOrderItem[] = [
  {
    id: 'ORD-9021',
    title: 'Comprehensive Metabolic Panel + Lipid Panel',
    orderingPhysician: 'Dr. Hannah Chen, MD',
    orderType: 'Fasting Order',
    preferredLab: 'Quest Diagnostics',
    issuedDate: 'Nov 28, 2026',
    fileName: 'CMP_Lipid_Order_Chen.pdf',
    status: 'Active',
  },
  {
    id: 'ORD-8840',
    title: 'Monthly PT/INR Monitoring (Roche CoaguChek)',
    orderingPhysician: 'Dr. David Morales, MD',
    orderType: 'Standing Order',
    preferredLab: 'Sutter Health',
    issuedDate: 'Oct 15, 2026',
    fileName: 'Standing_PT_INR_Sutter.pdf',
    status: 'Standing',
  },
];
