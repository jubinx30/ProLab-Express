import React, { useState } from 'react';
import logoImg from '../assets/logo.jpg';
import { Icon } from '../components/Icon';
import { PROLAB_CONTACT, SERVICE_OPTIONS } from '../data/mockData';
import { useApp } from '../store/AppContext';
import type { ServiceId } from '../types';

interface NotificationItem {
  id: string;
  title: string;
  body: string;
  time: string;
  icon: string;
  unread: boolean;
}

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'n1',
    title: 'Phlebotomist en route',
    body: 'Marcus Reed, CPT-I is 18 min away for your Venipuncture Blood Draw (PLX-4829).',
    time: 'Just now',
    icon: 'directions_car',
    unread: true,
  },
  {
    id: 'n2',
    title: 'Fasting preparation reminder',
    body: 'Avoid food and caloric drinks for 8–12 hours before your morning draw. Plain water is encouraged.',
    time: '2h ago',
    icon: 'water_drop',
    unread: true,
  },
  {
    id: 'n3',
    title: 'Lab order ORD-9021 ready',
    body: 'Comprehensive Metabolic Panel + Lipid Panel from Dr. Hannah Chen, MD is active.',
    time: 'Yesterday',
    icon: 'description',
    unread: false,
  },
];

const SPECIALTY_CARDS: Array<{
  serviceId: ServiceId;
  title: string;
  badge: string;
  tagline: string;
  icon: string;
}> = [
  {
    serviceId: 'venipuncture',
    title: 'Mobile Phlebotomy',
    badge: 'Home • Office',
    tagline: 'Fasting, standing & STAT draws',
    icon: 'vaccines',
  },
  {
    serviceId: 'pt-inr',
    title: 'Point of Care PT/INR',
    badge: 'Instant',
    tagline: 'Roche CoaguChek on-site',
    icon: 'monitor_heart',
  },
  {
    serviceId: 'specialty-kit',
    title: 'Specialty Kit Draws',
    badge: 'Prep',
    tagline: 'Centrifuge & cold-pack prep',
    icon: 'biotech',
  },
  {
    serviceId: 'specimen-courier',
    title: 'Business & Courier',
    badge: 'Free',
    tagline: 'Quest, LabCorp & Sutter',
    icon: 'local_shipping',
  },
];

export const HomeScreen: React.FC = () => {
  const { startBooking, navigate, visits, openTracking } = useApp();
  const nextVisit = visits.find((v) => v.status !== 'completed' && v.status !== 'cancelled');
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const unreadCount = notifications.filter((n) => n.unread).length;

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  return (
    <div className="flex flex-col pb-gutter-xl">
      {/* Top App Bar */}
      <header className="sticky top-0 z-20 bg-light-surface-container-lowest border-b border-light-outline-variant px-page-margin py-gutter-md flex items-center justify-between gap-gutter-sm">
        <div className="flex items-center gap-gutter-sm">
          <div className="w-12 h-10 rounded-lg bg-white border border-light-outline-variant/60 p-0.5 flex items-center justify-center overflow-hidden shrink-0">
            <img
              src={logoImg}
              alt="ProLab Xpress logo"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-headline text-headline-md text-light-on-surface">
              ProLab Xpress
            </span>
          </div>
        </div>

        <div className="flex items-center gap-gutter-xs shrink-0">
          <button
            type="button"
            onClick={() => setShowNotifications(true)}
            aria-label={`Notifications${unreadCount > 0 ? ` (${unreadCount} unread)` : ''}`}
            className="relative inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-low text-light-primary border border-light-outline-variant hover:bg-light-secondary-container active:scale-[0.96] transition-all duration-state-change ease-state-change"
          >
            <Icon name="notifications" className="text-[20px]" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[16px] h-4 px-1 rounded-full bg-light-primary text-light-on-primary font-mono text-[10px] leading-4 text-center tabular-nums">
                {unreadCount}
              </span>
            )}
          </button>

          <a
            href={PROLAB_CONTACT.phoneHref}
            aria-label={`Call ProLab Xpress at ${PROLAB_CONTACT.phoneDisplay}`}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-low text-light-primary border border-light-outline-variant hover:bg-light-secondary-container active:scale-[0.96] transition-all duration-state-change ease-state-change"
          >
            <Icon name="call" className="text-[20px]" />
          </a>
        </div>
      </header>

      <main className="px-page-margin pt-gutter-lg flex flex-col gap-gutter-xl">
        {/* Hero Card */}
        <section
          aria-labelledby="hero-heading"
          className="bg-gradient-to-br from-[#002B61] via-light-primary to-light-primary-container text-light-on-primary rounded-xl p-gutter-xl flex flex-col gap-gutter-lg border border-light-primary shadow-sm"
        >
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-mono-sm text-light-on-primary-container uppercase tracking-wider">
              Northern California Mobile Care
            </span>
            <h1 id="hero-heading" className="font-display text-display-lg-mobile">
              Clinical blood draws in the comfort of home.
            </h1>
            <p className="font-body text-body-md text-light-on-primary-container text-pretty">
              Serving patients, caregivers, and families across Tracy, Stockton, Sacramento, and the
              Bay Area. No extra charge for lab delivery.
            </p>
          </div>

          <button
            type="button"
            onClick={() => startBooking('venipuncture')}
            className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded-md bg-light-surface-container-lowest text-light-primary font-label text-label-lg hover:bg-light-secondary-container active:scale-[0.99] transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <Icon name="calendar_add_on" className="text-[20px]" />
            <span>Book a Mobile Blood Draw</span>
            <Icon name="arrow_forward" className="text-[18px]" />
          </button>
        </section>

        {/* Clinical Trust Strip */}
        <section
          aria-label="Clinical certifications"
          className="flex flex-nowrap items-center justify-between gap-1.5 overflow-x-auto no-scrollbar"
        >
          {['CPT-I Licensed', 'BLS Certified', 'HIPAA Compliant'].map((cue) => (
            <span
              key={cue}
              className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-primary font-label text-[11px] leading-tight whitespace-nowrap shrink-0"
            >
              <Icon name="verified_user" filled className="text-[13px]" />
              {cue}
            </span>
          ))}
        </section>

        {/* Next Upcoming Visit Summary Card */}
        {nextVisit && (
          <section aria-labelledby="next-visit-heading" className="flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between">
              <h2 id="next-visit-heading" className="font-headline text-headline-md text-light-on-surface">
                Next upcoming visit
              </h2>
              <button
                type="button"
                onClick={() => navigate('visits')}
                className="font-label text-label-md text-light-primary hover:underline"
              >
                View all
              </button>
            </div>

            <button
              type="button"
              onClick={() => openTracking(nextVisit.id)}
              className="w-full text-left bg-light-surface-container-lowest border border-light-outline-variant/80 hover:border-light-primary rounded-lg p-gutter-lg shadow-sm hover:shadow-md active:scale-[0.99] flex flex-col gap-gutter-md transition-all duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              <div className="flex items-center justify-between gap-gutter-sm">
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono text-mono-sm tabular-nums ${
                    nextVisit.status === 'en-route'
                      ? 'bg-success-container text-success'
                      : 'bg-light-secondary-container text-light-primary'
                  }`}
                >
                  <Icon
                    name={nextVisit.status === 'en-route' ? 'directions_car' : 'schedule'}
                    className="text-[14px]"
                  />
                  {nextVisit.statusBadge}
                </span>
                <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                  {nextVisit.id}
                </span>
              </div>

              <div className="flex flex-col gap-0.5">
                <span className="font-title text-title-md text-light-on-surface">
                  {nextVisit.serviceTitle}
                </span>
                <span className="font-mono text-mono-sm text-light-primary tabular-nums">
                  {nextVisit.dateLabel} • {nextVisit.arrivalWindow}
                </span>
              </div>

              <div className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between text-body-md text-light-on-surface-variant">
                <span className="inline-flex items-center gap-1.5">
                  <Icon name="badge" className="text-[16px] text-light-primary" />
                  {nextVisit.technician.name}
                </span>
                <span className="inline-flex items-center gap-1 font-label text-label-md text-light-primary">
                  Track visit
                  <Icon name="chevron_right" className="text-[18px]" />
                </span>
              </div>
            </button>
          </section>
        )}

        {/* Specialty Cards */}
        <section aria-labelledby="specialties-heading" className="flex flex-col gap-gutter-md">
          <div className="flex items-baseline justify-between">
            <h2 id="specialties-heading" className="font-headline text-headline-md text-light-on-surface">
              Our mobile specialties
            </h2>
            <span className="font-label text-label-md text-light-on-surface-variant">
              {SERVICE_OPTIONS.length} services
            </span>
          </div>

          <div className="grid grid-cols-2 gap-gutter-sm">
            {SPECIALTY_CARDS.map((card) => (
              <button
                key={card.serviceId}
                type="button"
                onClick={() => startBooking(card.serviceId)}
                className="w-full text-left bg-light-surface-container-lowest border border-light-outline-variant/80 hover:border-light-primary rounded-lg p-gutter-md shadow-sm hover:shadow-md active:scale-[0.98] flex flex-col justify-between gap-gutter-sm transition-all duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              >
                <div className="flex flex-col gap-gutter-sm">
                  <div className="flex items-center justify-between gap-1.5">
                    <div className="w-10 h-10 rounded-lg bg-light-secondary-container text-light-primary flex items-center justify-center shrink-0">
                      <Icon name={card.icon} className="text-[20px]" />
                    </div>
                    <span className="font-label text-[10px] px-2 py-0.5 rounded-full bg-light-surface-container-low text-light-primary border border-light-outline-variant/70 whitespace-nowrap">
                      {card.badge}
                    </span>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <h3 className="font-title text-title-md text-light-on-surface leading-snug">
                      {card.title}
                    </h3>
                    <p className="font-body text-[12px] leading-4 text-light-on-surface-variant">
                      {card.tagline}
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 font-label text-label-sm text-light-primary pt-1">
                  <span>Book</span>
                  <Icon name="arrow_forward" className="text-[14px]" />
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Footer Support Strip */}
        <section className="bg-light-surface-container-low border border-light-outline-variant rounded-lg p-gutter-lg flex items-center justify-between gap-gutter-md">
          <div className="flex flex-col gap-0.5">
            <span className="font-title text-title-md text-light-on-surface">
              Questions or STAT dispatch?
            </span>
            <span className="font-body text-body-md text-light-on-surface-variant">
              Speak directly with our Tracy, CA team.
            </span>
          </div>
          <a
            href={PROLAB_CONTACT.phoneHref}
            className="inline-flex items-center gap-1.5 px-gutter-md py-2.5 rounded-md bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container shrink-0"
          >
            <Icon name="call" className="text-[16px]" />
            <span>Call Now</span>
          </a>
        </section>
      </main>

      {/* Notifications Modal */}
      {showNotifications && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="notifications-dialog-title"
          className="fixed inset-0 z-50 bg-black/40 flex items-end sm:items-center justify-center p-0 sm:p-4"
        >
          <div className="w-full max-w-md bg-light-surface-container-lowest rounded-t-xl sm:rounded-xl border border-light-outline-variant p-gutter-lg pb-[max(16px,env(safe-area-inset-bottom))] flex flex-col gap-gutter-md max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between gap-gutter-sm">
              <div className="flex items-center gap-gutter-sm">
                <h2
                  id="notifications-dialog-title"
                  className="font-headline text-headline-md text-light-on-surface"
                >
                  Notifications
                </h2>
                {unreadCount > 0 && (
                  <span className="font-mono text-[11px] px-2 py-0.5 rounded-full bg-light-secondary-container text-light-primary tabular-nums">
                    {unreadCount} new
                  </span>
                )}
              </div>
              <div className="flex items-center gap-gutter-sm">
                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={markAllRead}
                    className="font-label text-label-sm text-light-primary hover:underline"
                  >
                    Mark all read
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setShowNotifications(false)}
                  aria-label="Close notifications"
                  className="w-9 h-9 rounded-full border border-light-outline-variant flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-low"
                >
                  <Icon name="close" className="text-[20px]" />
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              {notifications.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() =>
                    setNotifications((prev) =>
                      prev.map((n) => (n.id === item.id ? { ...n, unread: false } : n))
                    )
                  }
                  className={`w-full text-left rounded-lg border p-gutter-md flex items-start gap-gutter-md transition-colors ${
                    item.unread
                      ? 'bg-light-secondary-container/35 border-light-primary/30'
                      : 'bg-light-surface-container-low border-light-outline-variant'
                  }`}
                >
                  <div className="w-9 h-9 rounded-full bg-light-secondary-container text-light-primary flex items-center justify-center shrink-0">
                    <Icon name={item.icon} className="text-[18px]" />
                  </div>
                  <div className="flex-1 flex flex-col gap-0.5 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-title text-title-md text-light-on-surface truncate">
                        {item.title}
                      </span>
                      <span className="font-mono text-[11px] text-light-on-surface-variant shrink-0">
                        {item.time}
                      </span>
                    </div>
                    <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                      {item.body}
                    </p>
                  </div>
                  {item.unread && (
                    <span
                      className="w-2 h-2 rounded-full bg-light-primary mt-2 shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
