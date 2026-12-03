import React, { useState } from 'react';
import { Icon } from '../components/Icon';
import {
  AFTERNOON_SLOTS,
  getUpcomingDates,
  MORNING_FASTING_SLOTS,
} from '../data/mockData';
import { useApp } from '../store/AppContext';
import type { VisitRecord } from '../types';

export const VisitsScreen: React.FC = () => {
  const {
    visits,
    navigate,
    rescheduleVisit,
    cancelVisit,
    lastConfirmedVisitId,
    clearLastConfirmed,
    trackingVisitId,
    openTracking,
    closeTracking,
  } = useApp();

  const [reschedulingVisit, setReschedulingVisit] = useState<VisitRecord | null>(null);
  const [detailsVisit, setDetailsVisit] = useState<VisitRecord | null>(null);
  const [confirmingCancel, setConfirmingCancel] = useState(false);
  const trackingVisit = visits.find((v) => v.id === trackingVisitId) ?? null;
  const dates = getUpcomingDates(7);
  const [newDateISO, setNewDateISO] = useState<string>(dates[1]?.iso ?? dates[0].iso);
  const [newWindow, setNewWindow] = useState<string>(MORNING_FASTING_SLOTS[0]);

  const activeVisits = visits.filter((v) => v.status !== 'completed' && v.status !== 'cancelled');
  const pastVisits = visits.filter((v) => v.status === 'completed' || v.status === 'cancelled');

  const openReschedule = (visit: VisitRecord) => {
    setReschedulingVisit(visit);
    setNewDateISO(dates[1]?.iso ?? dates[0].iso);
    setNewWindow(visit.arrivalWindow);
  };

  const handleSaveReschedule = () => {
    if (!reschedulingVisit) return;
    const pickedDate = dates.find((d) => d.iso === newDateISO) ?? dates[0];
    rescheduleVisit(reschedulingVisit.id, pickedDate.iso, pickedDate.fullLabel, newWindow);
    setReschedulingVisit(null);
  };

  return (
    <div className="flex flex-col pb-gutter-xl">
      {/* Header */}
      <header className="sticky top-0 z-20 bg-light-surface-container-lowest border-b border-light-outline-variant px-page-margin py-gutter-md flex items-center gap-gutter-md">
        <button
          type="button"
          onClick={() => navigate('home')}
          aria-label="Back to Home"
          className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change shrink-0"
        >
          <Icon name="arrow_back" className="text-[20px]" />
        </button>
        <div className="flex flex-col min-w-0">
          <h1 className="font-headline text-headline-md text-light-on-surface">My Visits</h1>
          <span className="font-body text-body-md text-light-on-surface-variant">
            Live technician tracking &amp; specimen history
          </span>
        </div>
      </header>

      <main className="px-page-margin pt-gutter-lg flex flex-col gap-gutter-xl">
        {/* Confirmation Banner */}
        {lastConfirmedVisitId && (
          <div
            role="status"
            className="bg-success-container border border-success/30 rounded-lg p-gutter-md flex items-start justify-between gap-gutter-sm"
          >
            <div className="flex items-start gap-gutter-sm">
              <Icon name="check_circle" filled className="text-success text-[20px] mt-0.5 shrink-0" />
              <div className="flex flex-col">
                <span className="font-title text-title-md text-success">
                  Mobile blood draw confirmed
                </span>
                <span className="font-mono text-mono-sm text-success tabular-nums">
                  Booking ID: {lastConfirmedVisitId} • CPT-I dispatch assigned
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={clearLastConfirmed}
              aria-label="Dismiss confirmation"
              className="text-success p-1 hover:bg-success/10 rounded-full"
            >
              <Icon name="close" className="text-[18px]" />
            </button>
          </div>
        )}

        {/* Active & Upcoming Visits */}
        <section aria-labelledby="active-visits-heading" className="flex flex-col gap-gutter-md">
          <div className="flex items-baseline justify-between">
            <h2 id="active-visits-heading" className="font-headline text-headline-md text-light-on-surface">
              Active &amp; upcoming
            </h2>
            <span className="font-mono text-mono-sm text-light-primary tabular-nums">
              {activeVisits.length} scheduled
            </span>
          </div>

          {activeVisits.map((visit) => (
            <article
              key={visit.id}
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md"
            >
              <div className="flex items-center justify-between gap-gutter-sm">
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-mono-sm tabular-nums ${
                    visit.status === 'en-route'
                      ? 'bg-success-container text-success'
                      : 'bg-light-secondary-container text-light-primary'
                  }`}
                >
                  <Icon
                    name={visit.status === 'en-route' ? 'directions_car' : 'event_available'}
                    className="text-[15px]"
                  />
                  {visit.statusBadge}
                </span>
                <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                  {visit.id}
                </span>
              </div>

              <div className="flex flex-col gap-1">
                <h3 className="font-title text-title-lg text-light-on-surface">
                  {visit.serviceTitle}
                </h3>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="font-mono text-mono-sm text-light-primary tabular-nums">
                    {visit.dateLabel} • {visit.arrivalWindow}
                  </span>
                  <span className="font-label text-label-sm px-2 py-0.5 rounded-full bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant">
                    {visit.orderType}
                  </span>
                </div>
              </div>

              <div className="bg-light-surface-container-low rounded-md p-gutter-md flex flex-col gap-1.5 border border-light-outline-variant/60">
                <div className="flex items-center gap-2 text-body-md text-light-on-surface">
                  <Icon name="location_on" className="text-[17px] text-light-primary shrink-0" />
                  <span>
                    {visit.locationType}: {visit.address}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-body-md text-light-on-surface-variant">
                  <Icon name="local_shipping" className="text-[17px] text-light-primary shrink-0" />
                  <span>Lab delivery: {visit.preferredLab} (no extra charge)</span>
                </div>
              </div>

              {/* Assigned CPT-I Technician */}
              <div className="flex items-center justify-between gap-gutter-sm pt-gutter-xs border-t border-light-outline-variant">
                <div className="flex items-center gap-gutter-sm">
                  <div className="w-10 h-10 rounded-full bg-light-secondary-container text-light-primary flex items-center justify-center shrink-0">
                    <Icon name="person" filled className="text-[20px]" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-title text-title-md text-light-on-surface">
                      {visit.technician.name}
                    </span>
                    <span className="font-mono text-label-sm text-light-on-surface-variant tabular-nums">
                      {visit.technician.credential}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setConfirmingCancel(false);
                    setDetailsVisit(visit);
                  }}
                  className="font-label text-label-md text-light-primary hover:underline shrink-0"
                >
                  Details
                </button>
              </div>

              {/* Actions */}
              <div className="grid grid-cols-3 gap-gutter-xs">
                <button
                  type="button"
                  onClick={() => openTracking(visit.id)}
                  className="inline-flex items-center justify-center gap-1 py-2.5 px-2 rounded-md bg-light-secondary-container text-light-primary hover:bg-light-secondary-container/80 font-label text-label-md active:scale-[0.98] transition-all duration-state-change"
                >
                  <Icon name="my_location" className="text-[17px]" />
                  <span>Track</span>
                </button>
                <a
                  href={`tel:${visit.technician.phone}`}
                  className="inline-flex items-center justify-center gap-1 py-2.5 px-2 rounded-md bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container active:scale-[0.98] transition-all duration-state-change"
                >
                  <Icon name="call" className="text-[17px]" />
                  <span>Call Tech</span>
                </a>
                <button
                  type="button"
                  onClick={() => openReschedule(visit)}
                  className="inline-flex items-center justify-center gap-1 py-2.5 px-2 rounded-md bg-light-surface-container-lowest text-light-primary border border-light-outline-variant hover:bg-light-secondary-container font-label text-label-md active:scale-[0.98] transition-all duration-state-change"
                >
                  <Icon name="edit_calendar" className="text-[17px]" />
                  <span>Reschedule</span>
                </button>
              </div>
            </article>
          ))}
        </section>

        {/* Past Visits */}
        <section aria-labelledby="past-visits-heading" className="flex flex-col gap-gutter-md">
          <h2 id="past-visits-heading" className="font-headline text-headline-md text-light-on-surface">
            Past visits
          </h2>

          <div className="flex flex-col gap-gutter-sm">
            {pastVisits.map((visit) => (
              <button
                key={visit.id}
                type="button"
                onClick={() => {
                  setConfirmingCancel(false);
                  setDetailsVisit(visit);
                }}
                className="w-full text-left bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary rounded-lg p-gutter-lg flex flex-col gap-gutter-xs transition-colors"
              >
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-title text-title-md text-light-on-surface">
                    {visit.serviceTitle}
                  </span>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                    {visit.id}
                  </span>
                </div>
                <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                  {visit.dateLabel} • {visit.arrivalWindow}
                </span>
                {visit.status === 'cancelled' ? (
                  <div className="mt-1 inline-flex items-center gap-1.5 text-label-md text-light-error">
                    <Icon name="cancel" filled className="text-[16px]" />
                    <span>Cancelled</span>
                  </div>
                ) : (
                  visit.deliveryStatus && (
                    <div className="mt-1 inline-flex items-center gap-1.5 text-label-md text-success">
                      <Icon name="check_circle" filled className="text-[16px]" />
                      <span>{visit.deliveryStatus}</span>
                    </div>
                  )
                )}
              </button>
            ))}
          </div>
        </section>
      </main>

      {/* Live Visit Tracker Modal */}
      {trackingVisit && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="tracker-title"
          className="fixed inset-0 z-50 bg-black/40 flex items-end sm:items-center justify-center p-0 sm:p-4"
        >
          <div className="w-full max-w-md bg-light-surface-container-lowest rounded-t-xl sm:rounded-xl border border-light-outline-variant p-gutter-lg pb-[max(16px,env(safe-area-inset-bottom))] flex flex-col gap-gutter-lg max-h-[88vh] overflow-y-auto">
            <div className="flex items-center justify-between gap-gutter-sm">
              <div>
                <h3 id="tracker-title" className="font-headline text-headline-md text-light-on-surface">
                  Live Visit Tracker
                </h3>
                <span className="font-mono text-mono-sm text-light-primary tabular-nums">
                  {trackingVisit.id} • {trackingVisit.serviceTitle}
                </span>
              </div>
              <button
                type="button"
                onClick={closeTracking}
                aria-label="Close live tracker"
                className="w-9 h-9 rounded-full border border-light-outline-variant flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-low"
              >
                <Icon name="close" className="text-[20px]" />
              </button>
            </div>

            {/* ETA / Route Card */}
            <div className="bg-gradient-to-br from-[#002B61] via-light-primary to-light-primary-container text-light-on-primary rounded-lg p-gutter-md flex items-center justify-between gap-gutter-md">
              <div className="flex flex-col gap-0.5">
                <span className="font-mono text-[11px] uppercase tracking-wider text-light-on-primary-container">
                  {trackingVisit.status === 'en-route' ? 'Estimated Arrival' : 'Scheduled Window'}
                </span>
                <span className="font-headline text-headline-md">
                  {trackingVisit.status === 'en-route'
                    ? trackingVisit.technician.etaText || '18 min away'
                    : trackingVisit.arrivalWindow}
                </span>
                <span className="font-body text-body-md text-light-on-primary-container">
                  {trackingVisit.technician.name}
                </span>
              </div>
              <div className="w-12 h-12 rounded-full bg-white/15 flex items-center justify-center shrink-0">
                <Icon
                  name={trackingVisit.status === 'en-route' ? 'directions_car' : 'schedule'}
                  className="text-[26px]"
                />
              </div>
            </div>

            {/* Step-by-Step Timeline */}
            <ol className="flex flex-col gap-gutter-md" aria-label="Visit progress">
              {[
                {
                  label: 'Request Confirmed',
                  detail: `${trackingVisit.dateLabel} • ${trackingVisit.arrivalWindow}`,
                  state: 'done' as const,
                },
                {
                  label: 'Phlebotomist Assigned',
                  detail: `${trackingVisit.technician.name} (${trackingVisit.technician.credential})`,
                  state: 'done' as const,
                },
                {
                  label: 'En Route to Location',
                  detail:
                    trackingVisit.status === 'en-route'
                      ? `${trackingVisit.technician.etaText || '18 min away'} • Traveling to ${trackingVisit.locationType}`
                      : 'Dispatch begins 30 min prior to arrival window',
                  state: trackingVisit.status === 'en-route' ? ('active' as const) : ('pending' as const),
                },
                {
                  label: 'Arrived & Blood Draw',
                  detail: `${trackingVisit.address}`,
                  state: 'pending' as const,
                },
                {
                  label: 'Specimen Delivered to Lab',
                  detail: `${trackingVisit.preferredLab} (no extra charge)`,
                  state: 'pending' as const,
                },
              ].map((step, idx, arr) => (
                <li key={step.label} className="flex items-start gap-gutter-md">
                  <div className="flex flex-col items-center">
                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                        step.state === 'done'
                          ? 'bg-success text-on-success'
                          : step.state === 'active'
                            ? 'bg-light-primary text-light-on-primary ring-4 ring-light-secondary-container'
                            : 'bg-light-surface-container-low border border-light-outline-variant text-light-outline'
                      }`}
                    >
                      <Icon
                        name={
                          step.state === 'done'
                            ? 'check'
                            : step.state === 'active'
                              ? 'directions_car'
                              : 'radio_button_unchecked'
                        }
                        className="text-[14px]"
                      />
                    </span>
                    {idx < arr.length - 1 && (
                      <span
                        className={`w-0.5 h-6 mt-1 ${
                          step.state === 'done' ? 'bg-success/40' : 'bg-light-outline-variant'
                        }`}
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <div className="flex flex-col pb-1">
                    <span
                      className={`font-title text-title-md ${
                        step.state === 'pending'
                          ? 'text-light-on-surface-variant'
                          : 'text-light-on-surface'
                      }`}
                    >
                      {step.label}
                    </span>
                    <span className="font-body text-body-md text-light-on-surface-variant">
                      {step.detail}
                    </span>
                  </div>
                </li>
              ))}
            </ol>

            <div className="flex gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
              <a
                href={`tel:${trackingVisit.technician.phone}`}
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-3 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container"
              >
                <Icon name="call" className="text-[18px]" />
                <span>Call Tech</span>
              </a>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(trackingVisit.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-3 rounded-md border border-light-outline-variant font-label text-label-lg text-light-primary hover:bg-light-secondary-container"
              >
                <Icon name="map" className="text-[18px]" />
                <span>Open Map</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Visit Details & Cancel Modal */}
      {detailsVisit && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="details-title"
          className="fixed inset-0 z-50 bg-black/40 flex items-end sm:items-center justify-center p-0 sm:p-4"
        >
          <div className="w-full max-w-md bg-light-surface-container-lowest rounded-t-xl sm:rounded-xl border border-light-outline-variant p-gutter-lg pb-[max(16px,env(safe-area-inset-bottom))] flex flex-col gap-gutter-md max-h-[88vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-gutter-sm">
              <div>
                <span className="font-mono text-mono-sm text-light-primary tabular-nums">
                  {detailsVisit.id} • {detailsVisit.statusBadge}
                </span>
                <h3 id="details-title" className="font-headline text-headline-md text-light-on-surface">
                  {detailsVisit.serviceTitle}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  setDetailsVisit(null);
                  setConfirmingCancel(false);
                }}
                aria-label="Close visit details"
                className="w-9 h-9 rounded-full border border-light-outline-variant flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-low shrink-0"
              >
                <Icon name="close" className="text-[20px]" />
              </button>
            </div>

            <dl className="bg-light-surface-container-low border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-sm">
              <div className="flex justify-between gap-2">
                <dt className="font-label text-label-sm text-light-on-surface-variant">Date &amp; window</dt>
                <dd className="font-mono text-mono-sm text-light-on-surface text-right tabular-nums">
                  {detailsVisit.dateLabel} • {detailsVisit.arrivalWindow}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="font-label text-label-sm text-light-on-surface-variant">Order type</dt>
                <dd className="font-label text-label-md text-light-on-surface">{detailsVisit.orderType}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="font-label text-label-sm text-light-on-surface-variant">Location</dt>
                <dd className="font-body text-body-md text-light-on-surface text-right">
                  {detailsVisit.locationType}: {detailsVisit.address}
                </dd>
              </div>
              {detailsVisit.accessNotes && (
                <div className="flex justify-between gap-2">
                  <dt className="font-label text-label-sm text-light-on-surface-variant">Access notes</dt>
                  <dd className="font-body text-body-md text-light-on-surface text-right">
                    {detailsVisit.accessNotes}
                  </dd>
                </div>
              )}
              <div className="flex justify-between gap-2">
                <dt className="font-label text-label-sm text-light-on-surface-variant">Lab delivery</dt>
                <dd className="font-body text-body-md text-light-on-surface text-right">
                  {detailsVisit.preferredLab}
                </dd>
              </div>
              {detailsVisit.labOrderFile && (
                <div className="flex justify-between gap-2">
                  <dt className="font-label text-label-sm text-light-on-surface-variant">Lab order</dt>
                  <dd className="font-mono text-mono-sm text-light-primary truncate">
                    {detailsVisit.labOrderFile.name}
                  </dd>
                </div>
              )}
              <div className="flex justify-between gap-2">
                <dt className="font-label text-label-sm text-light-on-surface-variant">Phlebotomist</dt>
                <dd className="font-body text-body-md text-light-on-surface text-right">
                  {detailsVisit.technician.name}
                </dd>
              </div>
            </dl>

            <div className="bg-warning-container/50 border border-warning/30 rounded-lg p-gutter-md flex items-start gap-gutter-sm">
              <Icon name="water_drop" filled className="text-warning text-[18px] mt-0.5 shrink-0" />
              <p className="font-body text-body-md text-light-on-surface text-pretty">
                {detailsVisit.orderType === 'Fasting Order'
                  ? 'Fasting required: avoid food and caloric drinks for 8–12 hours before arrival. Plain water is encouraged.'
                  : 'Stay hydrated with plain water and keep a photo ID ready for your phlebotomist.'}
              </p>
            </div>

            {detailsVisit.status !== 'completed' && detailsVisit.status !== 'cancelled' && (
              confirmingCancel ? (
                <div className="bg-light-error-container/50 border border-light-error/30 rounded-lg p-gutter-md flex flex-col gap-gutter-sm">
                  <p className="font-label text-label-md text-light-on-error-container">
                    Cancel this mobile visit ({detailsVisit.id})?
                  </p>
                  <div className="flex gap-gutter-sm">
                    <button
                      type="button"
                      onClick={() => {
                        cancelVisit(detailsVisit.id);
                        setConfirmingCancel(false);
                        setDetailsVisit(null);
                      }}
                      className="flex-1 py-2.5 rounded-md bg-light-error text-light-on-error font-label text-label-md"
                    >
                      Yes, Cancel Visit
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmingCancel(false)}
                      className="flex-1 py-2.5 rounded-md border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-md text-light-on-surface"
                    >
                      Keep Visit
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmingCancel(true)}
                  className="w-full py-2.5 rounded-md border border-light-error/40 text-light-error hover:bg-light-error-container/40 font-label text-label-md transition-colors"
                >
                  Cancel Visit
                </button>
              )
            )}
          </div>
        </div>
      )}

      {/* Reschedule Modal */}
      {reschedulingVisit && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="reschedule-title"
          className="fixed inset-0 z-50 bg-black/40 flex items-end sm:items-center justify-center p-0 sm:p-4"
        >
          <div className="w-full max-w-md bg-light-surface-container-lowest rounded-t-xl sm:rounded-xl border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-lg max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <div>
                <h3 id="reschedule-title" className="font-headline text-headline-md text-light-on-surface">
                  Reschedule visit
                </h3>
                <span className="font-mono text-mono-sm text-light-primary tabular-nums">
                  {reschedulingVisit.id} • {reschedulingVisit.serviceTitle}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setReschedulingVisit(null)}
                aria-label="Close reschedule dialog"
                className="w-9 h-9 rounded-full border border-light-outline-variant flex items-center justify-center text-light-on-surface"
              >
                <Icon name="close" className="text-[20px]" />
              </button>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md text-light-on-surface">Select new date</span>
              <div className="flex gap-gutter-sm overflow-x-auto no-scrollbar pb-1">
                {dates.map((d) => {
                  const selected = d.iso === newDateISO;
                  return (
                    <button
                      key={d.iso}
                      type="button"
                      onClick={() => setNewDateISO(d.iso)}
                      className={`min-w-[70px] px-3 py-2 rounded-lg border flex flex-col items-center gap-0.5 transition-colors ${
                        selected
                          ? 'bg-light-secondary-container border-light-primary text-light-primary'
                          : 'bg-light-surface-container-lowest border-light-outline-variant text-light-on-surface'
                      }`}
                    >
                      <span className="font-label text-label-sm">{d.dayName}</span>
                      <span className="font-mono text-title-md tabular-nums">{d.dayNum}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md text-light-on-surface">
                Select arrival window
              </span>
              <div className="grid grid-cols-2 gap-gutter-sm">
                {[...MORNING_FASTING_SLOTS, ...AFTERNOON_SLOTS].map((slot) => {
                  const selected = slot === newWindow;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setNewWindow(slot)}
                      className={`py-2.5 px-2 rounded-md border font-mono text-mono-sm tabular-nums transition-colors ${
                        selected
                          ? 'bg-light-primary border-light-primary text-light-on-primary'
                          : 'bg-light-surface-container-lowest border-light-outline-variant text-light-on-surface'
                      }`}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
              <button
                type="button"
                onClick={() => setReschedulingVisit(null)}
                className="flex-1 py-3 rounded-md border border-light-outline-variant font-label text-label-lg text-light-on-surface"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveReschedule}
                className="flex-1 py-3 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container"
              >
                Save New Time
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
