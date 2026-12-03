import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  getUpcomingDates,
  INITIAL_LAB_ORDERS,
  INITIAL_PROFILE,
  INITIAL_VISITS,
  MORNING_FASTING_SLOTS,
  SERVICE_OPTIONS,
} from '../data/mockData';
import type {
  AppRoute,
  BookingDraft,
  LabOrderItem,
  PatientProfile,
  ServiceId,
  VisitRecord,
} from '../types';

interface AppContextValue {
  route: AppRoute;
  navigate: (route: AppRoute) => void;
  bookingDraft: BookingDraft;
  updateDraft: (patch: Partial<BookingDraft>) => void;
  startBooking: (serviceId?: ServiceId) => void;
  confirmBooking: () => VisitRecord;
  visits: VisitRecord[];
  rescheduleVisit: (
    visitId: string,
    dateISO: string,
    dateLabel: string,
    arrivalWindow: string
  ) => void;
  lastConfirmedVisitId: string | null;
  clearLastConfirmed: () => void;
  labOrders: LabOrderItem[];
  addLabOrder: (order: Omit<LabOrderItem, 'id'>) => void;
  profile: PatientProfile;
  updateProfile: (patch: Partial<PatientProfile>) => void;
}

const STORAGE_KEY = 'prolab_xpress_state_v1';

function createDefaultDraft(profile: PatientProfile): BookingDraft {
  const dates = getUpcomingDates(7);
  return {
    serviceId: 'venipuncture',
    orderType: 'Fasting Order',
    locationType: 'Private Residence',
    address: profile.savedAddress,
    preferredLab: '',
    labOrderFile: null,
    selectedDate: dates[1]?.iso ?? dates[0].iso,
    arrivalWindow: MORNING_FASTING_SLOTS[1],
    patientName: profile.fullName,
    patientPhone: profile.phone,
    accessNotes: '',
  };
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [route, setRoute] = useState<AppRoute>('home');
  const [lastConfirmedVisitId, setLastConfirmedVisitId] = useState<string | null>(null);

  const [profile, setProfile] = useState<PatientProfile>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.profile) return parsed.profile;
      }
    } catch {
      // ignore storage errors
    }
    return INITIAL_PROFILE;
  });

  const [visits, setVisits] = useState<VisitRecord[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.visits)) return parsed.visits;
      }
    } catch {
      // ignore storage errors
    }
    return INITIAL_VISITS;
  });

  const [labOrders, setLabOrders] = useState<LabOrderItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.labOrders)) return parsed.labOrders;
      }
    } catch {
      // ignore storage errors
    }
    return INITIAL_LAB_ORDERS;
  });

  const [bookingDraft, setBookingDraft] = useState<BookingDraft>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.bookingDraft) return parsed.bookingDraft;
      }
    } catch {
      // ignore storage errors
    }
    return createDefaultDraft(INITIAL_PROFILE);
  });

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ profile, visits, labOrders, bookingDraft })
      );
    } catch {
      // ignore storage errors
    }
  }, [profile, visits, labOrders, bookingDraft]);

  const navigate = (next: AppRoute) => {
    setRoute(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const updateDraft = (patch: Partial<BookingDraft>) => {
    setBookingDraft((prev) => ({ ...prev, ...patch }));
  };

  const startBooking = (serviceId?: ServiceId) => {
    if (serviceId) {
      setBookingDraft((prev) => ({ ...prev, serviceId }));
    }
    navigate('book-step-1');
  };

  const confirmBooking = (): VisitRecord => {
    const service =
      SERVICE_OPTIONS.find((s) => s.id === bookingDraft.serviceId) ?? SERVICE_OPTIONS[0];
    const dateMeta = getUpcomingDates(14).find((d) => d.iso === bookingDraft.selectedDate);
    const idNum = Math.floor(4900 + Math.random() * 5000);
    const newVisit: VisitRecord = {
      id: `PLX-${idNum}`,
      serviceId: service.id,
      serviceTitle: service.title,
      orderType: bookingDraft.orderType,
      locationType: bookingDraft.locationType,
      address: bookingDraft.address.trim() || profile.savedAddress,
      preferredLab: bookingDraft.preferredLab.trim() || profile.preferredLab || 'Quest Diagnostics',
      dateISO: bookingDraft.selectedDate,
      dateLabel: dateMeta ? dateMeta.fullLabel : bookingDraft.selectedDate,
      arrivalWindow: bookingDraft.arrivalWindow,
      patientName: bookingDraft.patientName.trim() || profile.fullName,
      patientPhone: bookingDraft.patientPhone.trim() || profile.phone,
      accessNotes: bookingDraft.accessNotes.trim() || undefined,
      labOrderFile: bookingDraft.labOrderFile,
      status: 'confirmed',
      statusBadge: 'Confirmed • Scheduled',
      technician: {
        name: 'Elena Vasquez, CPT-I',
        credential: 'CA CPT-I #53819 • BLS Certified',
        phone: '2093219840',
      },
    };

    setVisits((prev) => [newVisit, ...prev]);
    setLastConfirmedVisitId(newVisit.id);
    setBookingDraft(createDefaultDraft(profile));
    navigate('visits');
    return newVisit;
  };

  const rescheduleVisit = (
    visitId: string,
    dateISO: string,
    dateLabel: string,
    arrivalWindow: string
  ) => {
    setVisits((prev) =>
      prev.map((v) =>
        v.id === visitId
          ? {
              ...v,
              dateISO,
              dateLabel,
              arrivalWindow,
              status: v.status === 'en-route' ? 'confirmed' : v.status,
              statusBadge: 'Rescheduled • Confirmed',
            }
          : v
      )
    );
  };

  const addLabOrder = (order: Omit<LabOrderItem, 'id'>) => {
    const id = `ORD-${Math.floor(1000 + Math.random() * 8999)}`;
    setLabOrders((prev) => [{ ...order, id }, ...prev]);
  };

  const updateProfile = (patch: Partial<PatientProfile>) => {
    setProfile((prev) => ({ ...prev, ...patch }));
  };

  return (
    <AppContext.Provider
      value={{
        route,
        navigate,
        bookingDraft,
        updateDraft,
        startBooking,
        confirmBooking,
        visits,
        rescheduleVisit,
        lastConfirmedVisitId,
        clearLastConfirmed: () => setLastConfirmedVisitId(null),
        labOrders,
        addLabOrder,
        profile,
        updateProfile,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
