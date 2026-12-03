import React, { useState } from 'react';
import { BookingHeader } from '../components/BookingHeader';
import { Icon } from '../components/Icon';
import {
  AFTERNOON_SLOTS,
  getUpcomingDates,
  MORNING_FASTING_SLOTS,
} from '../data/mockData';
import { useApp } from '../store/AppContext';

export const BookStep2Screen: React.FC = () => {
  const { bookingDraft, updateDraft, navigate } = useApp();
  const [formError, setFormError] = useState('');
  const dates = getUpcomingDates(7);
  const selectedDateMeta = dates.find((d) => d.iso === bookingDraft.selectedDate) ?? dates[0];

  const handleContinue = () => {
    if (!bookingDraft.patientName.trim() || !bookingDraft.patientPhone.trim()) {
      setFormError('Please enter patient full name and mobile phone for arrival updates.');
      return;
    }
    setFormError('');
    navigate('book-step-3');
  };

  return (
    <div className="min-h-full flex-1 flex flex-col bg-light-surface">
      <BookingHeader
        stepLabel="Step 2 of 3 • Date & Time"
        onBack={() => navigate('book-step-1')}
        backLabel="Back to Service & Location"
      />

      <main className="flex-1 px-page-margin pt-gutter-lg pb-gutter-xl flex flex-col gap-gutter-xl">
        {/* Horizontal Date Picker */}
        <section aria-labelledby="date-heading" className="flex flex-col gap-gutter-md">
          <div className="flex items-baseline justify-between">
            <h2 id="date-heading" className="font-headline text-headline-md text-light-on-surface">
              Select visit date
            </h2>
            <span className="font-mono text-mono-sm text-light-primary tabular-nums">
              {selectedDateMeta.month} 2026
            </span>
          </div>

          <div className="flex gap-gutter-sm overflow-x-auto no-scrollbar pb-1">
            {dates.map((d) => {
              const isSelected = bookingDraft.selectedDate === d.iso;
              return (
                <button
                  key={d.iso}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => updateDraft({ selectedDate: d.iso })}
                  className={`min-w-[74px] py-3 px-2 rounded-lg border flex flex-col items-center gap-1 transition-colors duration-state-change shrink-0 ${
                    isSelected
                      ? 'bg-light-secondary-container border-2 border-light-primary text-light-primary'
                      : 'bg-light-surface-container-lowest border-light-outline-variant text-light-on-surface hover:border-light-primary'
                  }`}
                >
                  <span className="font-label text-label-sm">{d.dayName}</span>
                  <span className="font-mono text-title-lg font-bold tabular-nums">{d.dayNum}</span>
                  <span className="font-label text-[10px] text-light-on-surface-variant">
                    {d.month}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* 2-Column Arrival Window Grid */}
        <section aria-labelledby="window-heading" className="flex flex-col gap-gutter-md">
          <div className="flex items-baseline justify-between">
            <h2 id="window-heading" className="font-headline text-headline-md text-light-on-surface">
              Arrival window
            </h2>
            <span className="font-label text-label-sm text-light-on-surface-variant">
              1-hr dispatch window
            </span>
          </div>

          {/* Morning Fasting Slots */}
          <div className="flex flex-col gap-gutter-sm">
            <div className="flex items-center gap-1.5 text-light-primary">
              <Icon name="wb_twilight" className="text-[18px]" />
              <span className="font-label text-label-md">Morning fasting slots</span>
            </div>
            <div className="grid grid-cols-2 gap-gutter-sm">
              {MORNING_FASTING_SLOTS.map((slot) => {
                const selected = bookingDraft.arrivalWindow === slot;
                return (
                  <button
                    key={slot}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => updateDraft({ arrivalWindow: slot })}
                    className={`py-3 px-2 rounded-md border font-mono text-mono-sm tabular-nums text-center transition-colors duration-state-change ${
                      selected
                        ? 'bg-light-primary border-light-primary text-light-on-primary'
                        : 'bg-light-surface-container-lowest border-light-outline-variant text-light-on-surface hover:border-light-primary'
                    }`}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Afternoon Slots */}
          <div className="flex flex-col gap-gutter-sm">
            <div className="flex items-center gap-1.5 text-light-on-surface-variant">
              <Icon name="light_mode" className="text-[18px]" />
              <span className="font-label text-label-md">Afternoon slots</span>
            </div>
            <div className="grid grid-cols-2 gap-gutter-sm">
              {AFTERNOON_SLOTS.map((slot) => {
                const selected = bookingDraft.arrivalWindow === slot;
                return (
                  <button
                    key={slot}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => updateDraft({ arrivalWindow: slot })}
                    className={`py-3 px-2 rounded-md border font-mono text-mono-sm tabular-nums text-center transition-colors duration-state-change ${
                      selected
                        ? 'bg-light-primary border-light-primary text-light-on-primary'
                        : 'bg-light-surface-container-lowest border-light-outline-variant text-light-on-surface hover:border-light-primary'
                    }`}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Patient & Access Details */}
        <section aria-labelledby="patient-info-heading" className="flex flex-col gap-gutter-md">
          <h2 id="patient-info-heading" className="font-headline text-headline-md text-light-on-surface">
            Patient &amp; arrival updates
          </h2>

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-light-on-surface">Patient full name</span>
            <input
              type="text"
              value={bookingDraft.patientName}
              onChange={(e) => {
                updateDraft({ patientName: e.target.value });
                if (formError) setFormError('');
              }}
              placeholder="Full legal name on lab order"
              className="w-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant px-gutter-md py-3 text-body-md text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-light-on-surface">
              Mobile phone for arrival updates
            </span>
            <input
              type="tel"
              value={bookingDraft.patientPhone}
              onChange={(e) => {
                updateDraft({ patientPhone: e.target.value });
                if (formError) setFormError('');
              }}
              placeholder="(209) 555-0148"
              className="w-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant px-gutter-md py-3 font-mono text-body-md tabular-nums text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-light-on-surface">
              Gate, parking, or care-facility notes (optional)
            </span>
            <textarea
              rows={2}
              value={bookingDraft.accessNotes}
              onChange={(e) => updateDraft({ accessNotes: e.target.value })}
              placeholder="e.g. Gate code #1420, Room 204, or ring bell on arrival"
              className="w-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant px-gutter-md py-2.5 text-body-md text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none resize-none"
            />
          </label>

          {formError && (
            <p role="alert" className="font-label text-label-md text-light-error">
              {formError}
            </p>
          )}
        </section>
      </main>

      <footer className="sticky bottom-0 z-20 bg-light-surface-container-lowest border-t border-light-outline-variant px-page-margin pt-gutter-md pb-[max(12px,env(safe-area-inset-bottom))] flex flex-col gap-gutter-sm">
        <div className="flex items-center justify-between gap-gutter-sm">
          <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums truncate">
            {selectedDateMeta.fullLabel} • {bookingDraft.arrivalWindow}
          </span>
          <span className="font-mono text-mono-sm text-light-primary shrink-0">Next: Review</span>
        </div>
        <button
          type="button"
          onClick={handleContinue}
          className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary active:scale-[0.99] transition-colors duration-state-change"
        >
          <span>Review &amp; Confirm Visit</span>
          <Icon name="arrow_forward" className="text-[18px]" />
        </button>
      </footer>
    </div>
  );
};
