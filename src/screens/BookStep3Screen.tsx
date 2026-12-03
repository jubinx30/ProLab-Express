import React, { useState } from 'react';
import { BookingHeader } from '../components/BookingHeader';
import { Icon } from '../components/Icon';
import { getUpcomingDates, LOCATION_TYPES, SERVICE_OPTIONS } from '../data/mockData';
import { useApp } from '../store/AppContext';

export const BookStep3Screen: React.FC = () => {
  const { bookingDraft, updateDraft, navigate, confirmBooking, profile } = useApp();
  const [isAddressConfirmed, setIsAddressConfirmed] = useState(false);
  const [isEditingAddress, setIsEditingAddress] = useState(false);
  const [locationTypeInput, setLocationTypeInput] = useState(bookingDraft.locationType);
  const [addressInput, setAddressInput] = useState(bookingDraft.address);
  const [accessNotesInput, setAccessNotesInput] = useState(bookingDraft.accessNotes);
  const [addressError, setAddressError] = useState('');

  const service =
    SERVICE_OPTIONS.find((s) => s.id === bookingDraft.serviceId) ?? SERVICE_OPTIONS[0];
  const dateMeta = getUpcomingDates(14).find((d) => d.iso === bookingDraft.selectedDate);
  const preferredLab =
    bookingDraft.preferredLab.trim() || profile.preferredLab || 'Quest Diagnostics';

  const isFasting = bookingDraft.orderType === 'Fasting Order';

  const openAddressEditor = () => {
    setLocationTypeInput(bookingDraft.locationType);
    setAddressInput(bookingDraft.address);
    setAccessNotesInput(bookingDraft.accessNotes);
    setAddressError('');
    setIsEditingAddress(true);
  };

  const handleSaveAddress = () => {
    if (!addressInput.trim()) {
      setAddressError('Please enter a street address for your mobile visit.');
      return;
    }
    updateDraft({
      locationType: locationTypeInput,
      address: addressInput.trim(),
      accessNotes: accessNotesInput.trim(),
    });
    setAddressError('');
    setIsEditingAddress(false);
    setIsAddressConfirmed(true);
  };

  return (
    <div className="min-h-full flex-1 flex flex-col bg-light-surface">
      <BookingHeader
        stepLabel="Step 3 of 3 • Review & Confirm"
        onBack={() => navigate('book-step-2')}
        backLabel="Back to Date & Time"
      />

      <main className="flex-1 px-page-margin pt-gutter-lg pb-gutter-xl flex flex-col gap-gutter-xl">
        {/* Confirm or Change Visit Address Card */}
        <section
          aria-labelledby="address-confirm-heading"
          className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md"
        >
          <div className="flex items-start justify-between gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm">
              <div className="w-9 h-9 rounded-full bg-light-secondary-container text-light-primary flex items-center justify-center shrink-0">
                <Icon name="location_on" filled className="text-[20px]" />
              </div>
              <div className="flex flex-col">
                <span className="font-label text-label-sm text-light-primary uppercase tracking-wider">
                  Visit Address
                </span>
                <h2
                  id="address-confirm-heading"
                  className="font-title text-title-md text-light-on-surface"
                >
                  Confirm or change address
                </h2>
              </div>
            </div>
            {isAddressConfirmed && !isEditingAddress && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-success/10 text-success font-label text-label-sm shrink-0">
                <Icon name="check_circle" filled className="text-[14px]" />
                <span>Confirmed</span>
              </span>
            )}
          </div>

          {isEditingAddress ? (
            <div className="flex flex-col gap-gutter-md pt-gutter-xs">
              <div className="flex flex-wrap items-center gap-gutter-sm">
                {LOCATION_TYPES.map((loc) => {
                  const pressed = locationTypeInput === loc.label;
                  return (
                    <button
                      key={loc.label}
                      type="button"
                      aria-pressed={pressed}
                      onClick={() => setLocationTypeInput(loc.label)}
                      className={`inline-flex items-center gap-gutter-xs px-gutter-md py-1.5 rounded-full font-label text-label-md transition-colors duration-state-change ease-state-change ${
                        pressed
                          ? 'bg-light-secondary-container text-light-primary border border-light-primary'
                          : 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:border-light-primary'
                      }`}
                    >
                      <Icon name={loc.icon} className="text-[16px]" />
                      <span>{loc.label}</span>
                    </button>
                  );
                })}
              </div>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface">
                  Street address
                </span>
                <input
                  type="text"
                  value={addressInput}
                  onChange={(e) => {
                    setAddressInput(e.target.value);
                    if (addressError) setAddressError('');
                  }}
                  placeholder="Street address, apt/suite, city"
                  className="w-full rounded-md bg-light-surface border border-light-outline-variant px-gutter-md py-2.5 text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
                />
                {addressError && (
                  <span role="alert" className="font-label text-label-sm text-light-error">
                    {addressError}
                  </span>
                )}
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface">
                  Access notes (optional)
                </span>
                <input
                  type="text"
                  value={accessNotesInput}
                  onChange={(e) => setAccessNotesInput(e.target.value)}
                  placeholder="e.g. Gate code #1420, Room 204"
                  className="w-full rounded-md bg-light-surface border border-light-outline-variant px-gutter-md py-2.5 text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
                />
              </label>

              <div className="flex items-center gap-gutter-sm">
                <button
                  type="button"
                  onClick={handleSaveAddress}
                  className="flex-1 inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2.5 rounded-md bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change"
                >
                  Save &amp; Confirm
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsEditingAddress(false);
                    setAddressError('');
                  }}
                  className="px-gutter-md py-2.5 rounded-md border border-light-outline-variant text-light-on-surface font-label text-label-md hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="bg-light-surface-container-low rounded-md px-gutter-md py-gutter-sm flex flex-col gap-0.5">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  {bookingDraft.locationType}
                </span>
                <p className="font-body text-body-md text-light-on-surface">
                  {bookingDraft.address}
                </p>
                {bookingDraft.accessNotes && (
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Note: {bookingDraft.accessNotes}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => setIsAddressConfirmed(true)}
                  className={`flex-1 inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2.5 rounded-md font-label text-label-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ${
                    isAddressConfirmed
                      ? 'bg-success/10 text-success border border-success/30'
                      : 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
                  }`}
                >
                  <Icon name="check_circle" filled={isAddressConfirmed} className="text-[18px]" />
                  <span>{isAddressConfirmed ? 'Address Confirmed' : 'Confirm Address'}</span>
                </button>
                <button
                  type="button"
                  onClick={openAddressEditor}
                  className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-primary font-label text-label-md hover:bg-light-secondary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change"
                >
                  <Icon name="edit" className="text-[16px]" />
                  <span>Change Address</span>
                </button>
              </div>
            </>
          )}
        </section>

        {/* Full Summary Card */}
        <section
          aria-labelledby="summary-heading"
          className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md"
        >
          <div className="flex items-center justify-between gap-gutter-sm pb-gutter-sm border-b border-light-outline-variant">
            <div>
              <span className="font-label text-label-sm text-light-primary uppercase tracking-wider">
                Visit Summary
              </span>
              <h2 id="summary-heading" className="font-headline text-headline-md text-light-on-surface">
                {service.title}
              </h2>
            </div>
            <span className="font-label text-label-sm px-2.5 py-1 rounded-full bg-light-secondary-container text-light-primary shrink-0">
              {bookingDraft.orderType}
            </span>
          </div>

          <dl className="flex flex-col gap-gutter-md">
            <div className="flex items-start gap-gutter-md">
              <Icon name="calendar_today" className="text-light-primary text-[20px] mt-0.5 shrink-0" />
              <div className="flex flex-col">
                <dt className="font-label text-label-sm text-light-on-surface-variant">
                  Date &amp; arrival window
                </dt>
                <dd className="font-mono text-body-md text-light-on-surface tabular-nums">
                  {dateMeta ? dateMeta.fullLabel : bookingDraft.selectedDate} •{' '}
                  {bookingDraft.arrivalWindow}
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-gutter-md">
              <Icon name="location_on" className="text-light-primary text-[20px] mt-0.5 shrink-0" />
              <div className="flex flex-col">
                <dt className="font-label text-label-sm text-light-on-surface-variant">
                  {bookingDraft.locationType} address
                </dt>
                <dd className="font-body text-body-md text-light-on-surface">
                  {bookingDraft.address}
                </dd>
                {bookingDraft.accessNotes && (
                  <dd className="font-body text-body-md text-light-on-surface-variant mt-0.5">
                    Note: {bookingDraft.accessNotes}
                  </dd>
                )}
              </div>
            </div>

            <div className="flex items-start gap-gutter-md">
              <Icon name="person" className="text-light-primary text-[20px] mt-0.5 shrink-0" />
              <div className="flex flex-col">
                <dt className="font-label text-label-sm text-light-on-surface-variant">
                  Patient &amp; SMS updates
                </dt>
                <dd className="font-body text-body-md text-light-on-surface">
                  {bookingDraft.patientName} •{' '}
                  <span className="font-mono tabular-nums">{bookingDraft.patientPhone}</span>
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-gutter-md">
              <Icon name="local_shipping" className="text-light-primary text-[20px] mt-0.5 shrink-0" />
              <div className="flex flex-col">
                <dt className="font-label text-label-sm text-light-on-surface-variant">
                  Specimen delivery
                </dt>
                <dd className="font-body text-body-md text-light-on-surface">
                  {preferredLab}{' '}
                  <span className="text-success font-label text-label-md">(at no extra charge)</span>
                </dd>
              </div>
            </div>

            {bookingDraft.labOrderFile && (
              <div className="flex items-start gap-gutter-md">
                <Icon name="description" className="text-light-primary text-[20px] mt-0.5 shrink-0" />
                <div className="flex flex-col">
                  <dt className="font-label text-label-sm text-light-on-surface-variant">
                    Attached lab order
                  </dt>
                  <dd className="font-mono text-mono-sm text-light-on-surface">
                    {bookingDraft.labOrderFile.name} ({bookingDraft.labOrderFile.sizeLabel})
                  </dd>
                </div>
              </div>
            )}
          </dl>
        </section>

        {/* Fasting Preparation Reminder */}
        <section
          aria-label="Preparation reminder"
          className="bg-warning-container/60 border border-warning/30 rounded-lg p-gutter-lg flex items-start gap-gutter-md"
        >
          <Icon name="water_drop" filled className="text-warning text-[22px] mt-0.5 shrink-0" />
          <div className="flex flex-col gap-1">
            <h3 className="font-title text-title-md text-warning">
              {isFasting ? 'Fasting preparation reminder' : 'Visit preparation reminder'}
            </h3>
            <p className="font-body text-body-md text-light-on-surface text-pretty">
              {isFasting
                ? 'Avoid food and caloric beverages for 8–12 hours before your arrival window. Plain water is encouraged so your draw is comfortable.'
                : 'Drink plenty of water before your appointment and keep your photo ID and lab order accessible if not uploaded.'}
            </p>
          </div>
        </section>

        {/* HIPAA & CPT-I Assurance Note */}
        <section
          aria-label="HIPAA and CPT-I assurance"
          className="bg-light-surface-container-low border border-light-outline-variant rounded-lg p-gutter-lg flex items-start gap-gutter-md"
        >
          <Icon name="verified_user" filled className="text-light-primary text-[22px] mt-0.5 shrink-0" />
          <div className="flex flex-col gap-1">
            <h3 className="font-title text-title-md text-light-on-surface">
              HIPAA compliant &amp; CPT-I certified care
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Your draw is performed by a California CPT-I licensed, BLS-certified phlebotomist.
              All patient records and specimen transfers follow strict HIPAA protocols.
            </p>
          </div>
        </section>
      </main>

      <footer className="sticky bottom-0 z-20 bg-light-surface-container-lowest border-t border-light-outline-variant px-page-margin pt-gutter-md pb-[max(12px,env(safe-area-inset-bottom))] flex flex-col gap-gutter-sm">
        <button
          type="button"
          onClick={confirmBooking}
          className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary active:scale-[0.99] transition-colors duration-state-change"
        >
          <Icon name="check_circle" className="text-[20px]" />
          <span>Confirm Mobile Blood Draw</span>
        </button>
      </footer>
    </div>
  );
};
