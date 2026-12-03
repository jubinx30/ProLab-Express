import React from 'react';
import logoImg from '../assets/logo.jpg';
import { Icon } from '../components/Icon';
import { PROLAB_CONTACT, SERVICE_OPTIONS } from '../data/mockData';
import { useApp } from '../store/AppContext';
import type { ServiceId } from '../types';

const SPECIALTY_CARDS: Array<{
  serviceId: ServiceId;
  title: string;
  badge: string;
  description: string;
  icon: string;
}> = [
  {
    serviceId: 'venipuncture',
    title: 'Mobile Phlebotomy',
    badge: 'Home • Office • Facility',
    description:
      'Venipuncture, capillary, fasting, standing, and STAT blood draws performed by CPT-I phlebotomists.',
    icon: 'vaccines',
  },
  {
    serviceId: 'pt-inr',
    title: 'Point of Care PT/INR',
    badge: 'Roche CoaguChek',
    description:
      'Rapid on-site anticoagulation monitoring for warfarin patients with immediate results.',
    icon: 'monitor_heart',
  },
  {
    serviceId: 'specialty-kit',
    title: 'Specialty Kit Draws',
    badge: 'Centrifuge & Prep',
    description:
      'Precision collection, spinning, and temperature-controlled packaging for specialty kits.',
    icon: 'biotech',
  },
  {
    serviceId: 'specimen-courier',
    title: 'Business & Courier',
    badge: 'No Extra Charge',
    description:
      'Direct specimen delivery to Quest Diagnostics, LabCorp, or Sutter Health at no extra charge.',
    icon: 'local_shipping',
  },
];

export const HomeScreen: React.FC = () => {
  const { startBooking, navigate, visits } = useApp();
  const nextVisit = visits.find((v) => v.status !== 'completed');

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

        <a
          href={PROLAB_CONTACT.phoneHref}
          aria-label={`Call ProLab Xpress at ${PROLAB_CONTACT.phoneDisplay}`}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-light-surface-container-low text-light-primary border border-light-outline-variant hover:bg-light-secondary-container transition-colors duration-state-change ease-state-change shrink-0"
        >
          <Icon name="call" className="text-[16px]" />
          <span className="font-mono text-mono-sm tabular-nums">{PROLAB_CONTACT.phoneDisplay}</span>
        </a>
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
              onClick={() => navigate('visits')}
              className="w-full text-left bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary rounded-lg p-gutter-lg flex flex-col gap-gutter-md transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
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

          <div className="grid grid-cols-1 gap-gutter-md">
            {SPECIALTY_CARDS.map((card) => (
              <button
                key={card.serviceId}
                type="button"
                onClick={() => startBooking(card.serviceId)}
                className="w-full text-left bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary rounded-lg p-gutter-lg flex items-start gap-gutter-md transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              >
                <div className="w-11 h-11 rounded-lg bg-light-secondary-container text-light-primary flex items-center justify-center shrink-0">
                  <Icon name={card.icon} className="text-[22px]" />
                </div>
                <div className="flex-1 flex flex-col gap-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-title text-title-md text-light-on-surface">{card.title}</h3>
                    <span className="font-label text-label-sm px-2 py-0.5 rounded-full bg-light-surface-container-low text-light-primary border border-light-outline-variant shrink-0">
                      {card.badge}
                    </span>
                  </div>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    {card.description}
                  </p>
                </div>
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
    </div>
  );
};
