export type AppRoute =
  | 'home'
  | 'visits'
  | 'profile'
  | 'book-step-1'
  | 'book-step-2'
  | 'book-step-3';

export type ServiceId =
  | 'venipuncture'
  | 'pt-inr'
  | 'specialty-kit'
  | 'specimen-courier';

export type OrderType =
  | 'Fasting Order'
  | 'Routine Order'
  | 'Standing Order'
  | 'STAT Order';

export type VisitLocationType =
  | 'Private Residence'
  | 'Care Facility'
  | 'Office';

export interface ServiceOption {
  id: ServiceId;
  shortName: string;
  title: string;
  description: string;
  homeTagline: string;
  icon: string;
}

export interface UploadedLabFile {
  name: string;
  sizeLabel: string;
  uploadedAt: string;
}

export interface BookingDraft {
  serviceId: ServiceId;
  orderType: OrderType;
  locationType: VisitLocationType;
  address: string;
  preferredLab: string;
  labOrderFile: UploadedLabFile | null;
  selectedDate: string; // ISO YYYY-MM-DD
  arrivalWindow: string;
  patientName: string;
  patientPhone: string;
  accessNotes: string;
}

export type VisitStatus = 'en-route' | 'confirmed' | 'completed' | 'cancelled';

export interface TechnicianInfo {
  name: string;
  credential: string;
  phone: string;
  etaText?: string;
}

export interface VisitRecord {
  id: string; // e.g. PLX-4829
  serviceId: ServiceId;
  serviceTitle: string;
  orderType: OrderType;
  locationType: VisitLocationType;
  address: string;
  preferredLab: string;
  dateISO: string;
  dateLabel: string;
  arrivalWindow: string;
  patientName: string;
  patientPhone: string;
  accessNotes?: string;
  labOrderFile?: UploadedLabFile | null;
  status: VisitStatus;
  statusBadge: string;
  technician: TechnicianInfo;
  deliveryStatus?: string;
}

export interface LabOrderItem {
  id: string;
  title: string;
  orderingPhysician: string;
  orderType: OrderType;
  preferredLab: string;
  issuedDate: string;
  fileName: string;
  status: 'Active' | 'Standing';
}

export interface PatientProfile {
  fullName: string;
  phone: string;
  email: string;
  dob: string;
  savedAddress: string;
  preferredLab: string;
  smsReminders?: boolean;
  fastingReminders?: boolean;
}
