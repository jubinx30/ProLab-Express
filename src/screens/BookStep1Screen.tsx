import React, { useRef, useState } from 'react';
import { BookingHeader } from '../components/BookingHeader';
import { Icon } from '../components/Icon';
import {
  LOCATION_TYPES,
  ORDER_TYPES,
  POPULAR_LABS,
  PROLAB_CONTACT,
  SERVICE_OPTIONS,
} from '../data/mockData';
import { useApp } from '../store/AppContext';

const SERVICE_AREA_CITIES = [
  'tracy',
  'stockton',
  'sacramento',
  'oakland',
  'san jose',
  'san francisco',
  'livermore',
  'pleasanton',
  'manteca',
  'modesto',
  'lodi',
  'fremont',
  'walnut creek',
  'bay area',
];

export const BookStep1Screen: React.FC = () => {
  const { bookingDraft, updateDraft, navigate, labOrders, profile } = useApp();
  const normalizedAddress = bookingDraft.address.trim().toLowerCase();
  const isRecognizedServiceArea =
    normalizedAddress.length > 0 &&
    SERVICE_AREA_CITIES.some((city) => normalizedAddress.includes(city));
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [addressError, setAddressError] = useState('');

  const selectedService =
    SERVICE_OPTIONS.find((s) => s.id === bookingDraft.serviceId) ?? SERVICE_OPTIONS[0];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const kb = Math.max(1, Math.round(file.size / 1024));
    updateDraft({
      labOrderFile: {
        name: file.name,
        sizeLabel: kb >= 1024 ? `${(kb / 1024).toFixed(1)} MB` : `${kb} KB`,
        uploadedAt: 'Just now',
      },
    });
    e.target.value = '';
  };

  const handleContinue = () => {
    if (!bookingDraft.address.trim()) {
      setAddressError('Please enter a street address for your mobile visit.');
      return;
    }
    setAddressError('');
    navigate('book-step-2');
  };

  return (
    <div className="min-h-full flex-1 flex flex-col bg-light-surface">
      <BookingHeader
        stepLabel="Step 1 of 3 • Service & Location"
        onBack={() => navigate('home')}
        backLabel="Back to Home"
      />

      <main className="flex-1 px-page-margin pt-gutter-lg pb-gutter-xl flex flex-col gap-gutter-xl">
        {/* Clinical Credential Reassurance */}
        <section
          aria-label="Clinical standards"
          className="bg-light-surface-container-low border border-light-outline-variant rounded-lg px-gutter-lg py-gutter-md flex items-center gap-gutter-md"
        >
          <div className="w-9 h-9 rounded-full bg-light-secondary-container text-light-primary flex items-center justify-center shrink-0">
            <Icon name="verified_user" filled className="text-[20px]" />
          </div>
          <div className="flex flex-col">
            <span className="font-label text-label-lg text-light-on-surface">
              CPT-I licensed &amp; BLS certified
            </span>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Northern California mobile care • HIPAA compliant
            </p>
          </div>
        </section>

        {/* Section 1: Select Draw Service */}
        <section aria-labelledby="service-heading" className="flex flex-col gap-gutter-md">
          <div className="flex items-baseline justify-between gap-gutter-sm">
            <h2 id="service-heading" className="font-headline text-headline-md text-light-on-surface">
              Select draw service
            </h2>
            <span className="font-label text-label-md text-light-on-surface-variant">Required</span>
          </div>

          <div
            className="grid grid-cols-1 gap-gutter-md"
            role="radiogroup"
            aria-labelledby="service-heading"
          >
            {SERVICE_OPTIONS.map((service) => {
              const isSelected = bookingDraft.serviceId === service.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => updateDraft({ serviceId: service.id })}
                  className={`w-full text-left rounded-lg p-gutter-lg flex flex-col gap-gutter-xs cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change ${
                    isSelected
                      ? 'bg-light-secondary-container border-2 border-light-primary'
                      : 'bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary'
                  }`}
                >
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <div className="flex items-center gap-gutter-sm">
                      <Icon name={service.icon} className="text-light-primary text-[20px]" />
                      <h3
                        className={`font-title text-title-md ${
                          isSelected ? 'text-light-primary' : 'text-light-on-surface'
                        }`}
                      >
                        {service.title}
                      </h3>
                    </div>
                    <Icon
                      name={isSelected ? 'check_circle' : 'radio_button_unchecked'}
                      filled={isSelected}
                      className={`text-[20px] ${
                        isSelected ? 'text-light-primary' : 'text-light-outline'
                      }`}
                    />
                  </div>
                  <p
                    className={`font-body text-body-md text-pretty ${
                      isSelected ? 'text-light-on-surface' : 'text-light-on-surface-variant'
                    }`}
                  >
                    {service.description}
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        {/* Section 2: Order Type */}
        <section aria-labelledby="order-type-heading" className="flex flex-col gap-gutter-md">
          <h2 id="order-type-heading" className="font-headline text-headline-md text-light-on-surface">
            Order type
          </h2>
          <div className="flex flex-wrap items-center gap-gutter-sm">
            {ORDER_TYPES.map((orderType) => {
              const pressed = bookingDraft.orderType === orderType;
              return (
                <button
                  key={orderType}
                  type="button"
                  aria-pressed={pressed}
                  onClick={() => updateDraft({ orderType })}
                  className={`inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded-full font-label text-label-md transition-colors duration-state-change ease-state-change ${
                    pressed
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:border-light-primary'
                  }`}
                >
                  {orderType}
                </button>
              );
            })}
          </div>
        </section>

        {/* Section 3: Visit Location & Preferred Lab */}
        <section aria-labelledby="location-heading" className="flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-md">
            <h2 id="location-heading" className="font-headline text-headline-md text-light-on-surface">
              Visit location
            </h2>
            <div className="flex flex-wrap items-center gap-gutter-sm">
              {LOCATION_TYPES.map((loc) => {
                const pressed = bookingDraft.locationType === loc.label;
                return (
                  <button
                    key={loc.label}
                    type="button"
                    aria-pressed={pressed}
                    onClick={() => updateDraft({ locationType: loc.label })}
                    className={`inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded-full font-label text-label-md transition-colors duration-state-change ease-state-change ${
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
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              Quick-fill saved locations
            </span>
            <div className="flex flex-wrap gap-1.5">
              {[
                {
                  label: 'Home (Saved)',
                  address: profile.savedAddress,
                  locationType: 'Private Residence' as const,
                },
                {
                  label: 'Work / Office',
                  address: '1550 N Tracy Blvd, Tracy, CA 95376',
                  locationType: 'Office' as const,
                },
                {
                  label: 'Care Facility',
                  address: '545 W Beverly Pl, Tracy, CA 95376',
                  locationType: 'Care Facility' as const,
                },
              ].map((preset) => {
                const active = bookingDraft.address === preset.address;
                return (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() =>
                      updateDraft({
                        address: preset.address,
                        locationType: preset.locationType,
                      })
                    }
                    className={`px-2.5 py-1 rounded-full font-label text-label-sm border transition-colors ${
                      active
                        ? 'bg-light-secondary-container border-light-primary text-light-primary'
                        : 'bg-light-surface-container-low border-light-outline-variant text-light-on-surface-variant hover:border-light-primary'
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </div>

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-light-on-surface">
              Visit street address
            </span>
            <div className="relative flex items-center">
              <Icon
                name="location_on"
                className="text-light-outline text-[20px] absolute left-3 pointer-events-none"
              />
              <input
                type="text"
                value={bookingDraft.address}
                onChange={(e) => {
                  updateDraft({ address: e.target.value });
                  if (addressError) setAddressError('');
                }}
                placeholder="Street address, apt/suite, city"
                className="w-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant pl-10 pr-gutter-md py-3 text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none transition-colors duration-state-change"
              />
            </div>
            {addressError ? (
              <span className="font-label text-label-md text-light-error">{addressError}</span>
            ) : isRecognizedServiceArea ? (
              <span className="inline-flex items-center gap-1 font-label text-label-sm text-success">
                <Icon name="check_circle" filled className="text-[14px]" />
                <span>In Northern California mobile service area</span>
              </span>
            ) : bookingDraft.address.trim() ? (
              <span className="font-label text-label-sm text-warning">
                Outside core cities ({PROLAB_CONTACT.serviceArea}) — dispatch will confirm coverage.
              </span>
            ) : (
              <span className="font-body text-body-md text-light-on-surface-variant">
                {PROLAB_CONTACT.serviceArea}
              </span>
            )}
          </label>

          <div className="flex flex-col gap-gutter-xs">
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">
                Preferred laboratory (optional)
              </span>
              <input
                type="text"
                value={bookingDraft.preferredLab}
                onChange={(e) => updateDraft({ preferredLab: e.target.value })}
                placeholder="e.g. Quest Diagnostics, LabCorp, Sutter"
                className="w-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant px-gutter-md py-3 text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none transition-colors duration-state-change"
              />
            </label>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {POPULAR_LABS.map((lab) => (
                <button
                  key={lab}
                  type="button"
                  onClick={() => updateDraft({ preferredLab: lab })}
                  className={`px-2.5 py-1 rounded-full font-label text-label-sm border transition-colors ${
                    bookingDraft.preferredLab === lab
                      ? 'bg-light-secondary-container border-light-primary text-light-primary'
                      : 'bg-light-surface-container-lowest border-light-outline-variant text-light-on-surface-variant hover:border-light-primary'
                  }`}
                >
                  {lab}
                </button>
              ))}
            </div>
            <span className="font-body text-body-md text-light-on-surface-variant">
              Delivered to your preferred lab at no extra charge.
            </span>
          </div>

          {/* Lab Order Upload Card */}
          <article className="bg-light-surface-container-low border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
            <header className="flex flex-col gap-gutter-xs">
              <h3 className="font-title text-title-md text-light-on-surface">
                Have a doctor&apos;s lab order?
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Upload a photo or PDF so your phlebotomist arrives with the exact collection tubes.
              </p>
            </header>

            {bookingDraft.labOrderFile ? (
              <div className="bg-light-surface-container-lowest border border-light-primary/40 rounded-md p-gutter-md flex items-center justify-between gap-gutter-sm">
                <div className="flex items-center gap-gutter-sm min-w-0">
                  <Icon name="task" filled className="text-success text-[20px] shrink-0" />
                  <div className="flex flex-col min-w-0">
                    <span className="font-label text-label-md text-light-on-surface truncate">
                      {bookingDraft.labOrderFile.name}
                    </span>
                    <span className="font-mono text-label-sm text-light-on-surface-variant tabular-nums">
                      {bookingDraft.labOrderFile.sizeLabel} • Attached
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => updateDraft({ labOrderFile: null })}
                  className="font-label text-label-md text-light-error hover:underline shrink-0"
                >
                  Remove
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-gutter-md">
                <div>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded-md bg-light-surface-container-lowest text-light-primary border border-light-outline-variant hover:bg-light-secondary-container font-label text-label-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change"
                  >
                    <Icon name="upload_file" className="text-[18px]" />
                    <span>Upload Lab Order</span>
                  </button>
                </div>

                {labOrders.length > 0 && (
                  <div className="flex flex-col gap-gutter-xs pt-gutter-xs border-t border-light-outline-variant">
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      Or select a saved order from your profile:
                    </span>
                    <div className="flex flex-col gap-gutter-xs">
                      {labOrders.map((order) => (
                        <button
                          key={order.id}
                          type="button"
                          onClick={() =>
                            updateDraft({
                              labOrderFile: {
                                name: order.fileName,
                                sizeLabel: order.id,
                                uploadedAt: order.issuedDate,
                              },
                              preferredLab: order.preferredLab,
                              orderType: order.orderType,
                            })
                          }
                          className="w-full text-left rounded-md bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary px-gutter-md py-2.5 flex items-center justify-between gap-gutter-sm active:scale-[0.99] transition-all duration-state-change"
                        >
                          <div className="flex items-center gap-gutter-sm min-w-0">
                            <Icon name="description" className="text-light-primary text-[18px] shrink-0" />
                            <div className="flex flex-col min-w-0">
                              <span className="font-label text-label-md text-light-on-surface truncate">
                                {order.title}
                              </span>
                              <span className="font-mono text-[11px] text-light-on-surface-variant truncate">
                                {order.status} • {order.preferredLab}
                              </span>
                            </div>
                          </div>
                          <span className="font-label text-label-sm text-light-primary shrink-0">
                            Use
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*,.pdf"
              onChange={handleFileChange}
              className="hidden"
            />
          </article>
        </section>
      </main>

      {/* Bottom Action Bar */}
      <footer className="sticky bottom-0 z-20 bg-light-surface-container-lowest border-t border-light-outline-variant px-page-margin pt-gutter-md pb-[max(12px,env(safe-area-inset-bottom))] flex flex-col gap-gutter-sm">
        <div className="flex items-center justify-between gap-gutter-sm">
          <span className="font-label text-label-md text-light-on-surface-variant truncate">
            {selectedService.shortName} • {bookingDraft.orderType}
          </span>
          <span className="font-mono text-mono-sm text-light-primary tabular-nums shrink-0">
            Next: Date &amp; Time
          </span>
        </div>
        <button
          type="button"
          onClick={handleContinue}
          className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 active:scale-[0.99] transition-colors duration-state-change"
        >
          <span>Continue to Date &amp; Time</span>
          <Icon name="arrow_forward" className="text-[18px]" />
        </button>
      </footer>
    </div>
  );
};
