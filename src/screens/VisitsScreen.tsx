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
    startBooking,
    rescheduleVisit,
    lastConfirmedVisitId,
    clearLastConfirmed,
  } = useApp();

  const [reschedulingVisit, setReschedulingVisit] = useState<VisitRecord | null>(null);
  const dates = getUpcomingDates(7);
  const [newDateISO, setNewDateISO] = useState<string>(dates[1]?.iso ?? dates[0].iso);
  const [newWindow, setNewWindow] = useState<string>(MORNING_FASTING_SLOTS[0]);

  const activeVisits = visits.filter((v) => v.status !== 'completed');
  const pastVisits = visits.filter((v) => v.status === 'completed');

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
      <header className="sticky top-0 z-20 bg-light-surface-container-lowest border-b border-light-outline-variant px-page-margin py-gutter-md flex items-center justify-between gap-gutter-sm">
        <div className="flex items-center gap-gutter-md min-w-0">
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
            <span className="font-body text-body-md text-light-on-surface-variant truncate">
              Live technician tracking &amp; specimen history
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={() => startBooking('venipuncture')}
          className="inline-flex items-center gap-1.5 px-gutter-md py-2 rounded-md bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors duration-state-change shrink-0"
        >
          <Icon name="add" className="text-[18px]" />
          <span>Book Draw</span>
        </button>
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
              </div>

              {/* Actions */}
              <div className="grid grid-cols-2 gap-gutter-sm">
                <a
                  href={`tel:${visit.technician.phone}`}
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 px-gutter-md rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change"
                >
                  <Icon name="call" className="text-[18px]" />
                  <span>Call Tech</span>
                </a>
                <button
                  type="button"
                  onClick={() => openReschedule(visit)}
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 px-gutter-md rounded-md bg-light-surface-container-lowest text-light-primary border border-light-outline-variant hover:bg-light-secondary-container font-label text-label-lg transition-colors duration-state-change"
                >
                  <Icon name="edit_calendar" className="text-[18px]" />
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
              <article
                key={visit.id}
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-xs"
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
                {visit.deliveryStatus && (
                  <div className="mt-1 inline-flex items-center gap-1.5 text-label-md text-success">
                    <Icon name="check_circle" filled className="text-[16px]" />
                    <span>{visit.deliveryStatus}</span>
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>
      </main>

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
