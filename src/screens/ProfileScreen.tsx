import React, { useRef, useState } from 'react';
import { Icon } from '../components/Icon';
import { PROLAB_CONTACT } from '../data/mockData';
import { useApp } from '../store/AppContext';
import type { LabOrderItem } from '../types';

function toInputDate(dob: string): string {
  const parts = dob.split('/');
  if (parts.length === 3) {
    const [m, d, y] = parts;
    return `${y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}`;
  }
  return dob;
}

function fromInputDate(iso: string): string {
  const parts = iso.split('-');
  if (parts.length === 3) {
    const [y, m, d] = parts;
    return `${m}/${d}/${y}`;
  }
  return iso;
}

export const ProfileScreen: React.FC = () => {
  const { profile, updateProfile, labOrders, addLabOrder, removeLabOrder, navigate } = useApp();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [previewOrder, setPreviewOrder] = useState<LabOrderItem | null>(null);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [fullNameInput, setFullNameInput] = useState(profile.fullName);
  const [dobInput, setDobInput] = useState(profile.dob);
  const [phoneInput, setPhoneInput] = useState(profile.phone);
  const [emailInput, setEmailInput] = useState(profile.email);
  const [profileError, setProfileError] = useState('');

  const [isEditingAddress, setIsEditingAddress] = useState(false);
  const [addressInput, setAddressInput] = useState(profile.savedAddress);
  const [labInput, setLabInput] = useState(profile.preferredLab);

  const openProfileEditor = () => {
    setFullNameInput(profile.fullName);
    setDobInput(toInputDate(profile.dob));
    setPhoneInput(profile.phone);
    setEmailInput(profile.email);
    setProfileError('');
    setIsEditingProfile(true);
  };

  const handleSaveProfile = () => {
    if (!fullNameInput.trim()) {
      setProfileError('Please enter your full name.');
      return;
    }
    updateProfile({
      fullName: fullNameInput.trim(),
      dob: dobInput.trim() ? fromInputDate(dobInput.trim()) : profile.dob,
      phone: phoneInput.trim() || profile.phone,
      email: emailInput.trim() || profile.email,
    });
    setProfileError('');
    setIsEditingProfile(false);
  };

  const handleSavePreferences = () => {
    updateProfile({
      savedAddress: addressInput.trim() || profile.savedAddress,
      preferredLab: labInput.trim() || profile.preferredLab,
    });
    setIsEditingAddress(false);
  };

  const handleUploadOrder = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    addLabOrder({
      title: file.name.replace(/\.[^/.]+$/, '').replace(/[_-]+/g, ' '),
      orderingPhysician: 'Uploaded by Patient / Caregiver',
      orderType: 'Routine Order',
      preferredLab: profile.preferredLab || 'Quest Diagnostics',
      issuedDate: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      fileName: file.name,
      status: 'Active',
    });
    e.target.value = '';
  };

  const handleDownloadOrder = (order: LabOrderItem) => {
    const content = [
      'PROLAB XPRESS — LAB ORDER REQUISITION SUMMARY',
      '==============================================',
      `Order ID: ${order.id}`,
      `Status: ${order.status} (${order.orderType})`,
      `Test / Panel: ${order.title}`,
      `Ordering Physician: ${order.orderingPhysician}`,
      `Preferred Lab: ${order.preferredLab}`,
      `Issued Date: ${order.issuedDate}`,
      `Attachment: ${order.fileName}`,
      `Patient: ${profile.fullName} (DOB: ${profile.dob})`,
    ].join('\n');
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${order.id}_${order.fileName.replace(/\.[^/.]+$/, '')}.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col pb-gutter-xl">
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
          <h1 className="font-headline text-headline-md text-light-on-surface">
            Patient Profile &amp; Orders
          </h1>
          <span className="font-body text-body-md text-light-on-surface-variant">
            Saved details, lab requisitions &amp; support
          </span>
        </div>
      </header>

      <main className="px-page-margin pt-gutter-lg flex flex-col gap-gutter-xl">
        {/* Patient Details Card */}
        <section
          aria-labelledby="patient-details-heading"
          className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md"
        >
          <div className="flex items-start gap-gutter-md">
            <div className="w-12 h-12 rounded-full bg-light-secondary-container text-light-primary flex items-center justify-center shrink-0 font-display text-title-lg font-bold">
              {(isEditingProfile ? fullNameInput || profile.fullName : profile.fullName)
                .split(' ')
                .filter(Boolean)
                .map((p) => p[0])
                .join('')
                .slice(0, 2)
                .toUpperCase()}
            </div>
            <div className="flex-1 flex flex-col gap-0.5 min-w-0">
              <div className="flex items-center justify-between gap-gutter-sm">
                <h2
                  id="patient-details-heading"
                  className="font-title text-title-lg text-light-on-surface truncate"
                >
                  {profile.fullName}
                </h2>
                {!isEditingProfile && (
                  <button
                    type="button"
                    onClick={openProfileEditor}
                    className="font-label text-label-md text-light-primary hover:underline shrink-0"
                  >
                    Edit
                  </button>
                )}
              </div>
              {!isEditingProfile && (
                <>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                    DOB: {profile.dob} • {profile.phone}
                  </span>
                  <span className="font-body text-body-md text-light-on-surface-variant truncate">
                    {profile.email}
                  </span>
                </>
              )}
            </div>
          </div>

          {isEditingProfile && (
            <div className="flex flex-col gap-gutter-md pt-gutter-xs border-t border-light-outline-variant">
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-light-on-surface">Full name</span>
                <input
                  type="text"
                  value={fullNameInput}
                  onChange={(e) => {
                    setFullNameInput(e.target.value);
                    if (profileError) setProfileError('');
                  }}
                  placeholder="Full legal name"
                  className="w-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant px-gutter-md py-2.5 text-body-md text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
                />
                {profileError && (
                  <span role="alert" className="font-label text-label-sm text-light-error">
                    {profileError}
                  </span>
                )}
              </label>

              <div className="grid grid-cols-2 gap-gutter-sm">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-on-surface">
                    Date of birth
                  </span>
                  <input
                    type="date"
                    value={dobInput}
                    onChange={(e) => setDobInput(e.target.value)}
                    className="w-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant px-gutter-md py-2.5 text-body-md text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-on-surface">
                    Phone number
                  </span>
                  <input
                    type="tel"
                    value={phoneInput}
                    onChange={(e) => setPhoneInput(e.target.value)}
                    placeholder="(555) 123-4567"
                    className="w-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant px-gutter-md py-2.5 text-body-md text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-light-on-surface">Email</span>
                <input
                  type="email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant px-gutter-md py-2.5 text-body-md text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
                />
              </label>

              <div className="flex gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => {
                    setIsEditingProfile(false);
                    setProfileError('');
                  }}
                  className="flex-1 py-2.5 rounded-md border border-light-outline-variant font-label text-label-md hover:bg-light-surface-container-low transition-colors duration-state-change"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSaveProfile}
                  className="flex-1 py-2.5 rounded-md bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors duration-state-change"
                >
                  Save
                </button>
              </div>
            </div>
          )}
        </section>

        {/* Active & Standing Lab Orders */}
        <section aria-labelledby="lab-orders-heading" className="flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-gutter-sm">
            <h2 id="lab-orders-heading" className="font-headline text-headline-md text-light-on-surface">
              Active &amp; standing lab orders
            </h2>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-light-secondary-container text-light-primary border border-light-primary/30 font-label text-label-md hover:bg-light-secondary-container/80"
            >
              <Icon name="upload_file" className="text-[16px]" />
              <span>Upload</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*,.pdf"
              onChange={handleUploadOrder}
              className="hidden"
            />
          </div>

          <div className="flex flex-col gap-gutter-sm">
            {labOrders.length === 0 ? (
              <div className="bg-light-surface-container-low border border-light-outline-variant rounded-lg p-gutter-lg text-center flex flex-col items-center gap-1">
                <Icon name="description" className="text-[28px] text-light-outline" />
                <p className="font-title text-title-md text-light-on-surface">No lab orders saved</p>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Upload a doctor&apos;s lab order to attach it quickly during booking.
                </p>
              </div>
            ) : (
              labOrders.map((order) => (
                <article
                  key={order.id}
                  className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm flex flex-col gap-gutter-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-label text-label-sm px-2.5 py-0.5 rounded-full ${
                        order.status === 'Standing'
                          ? 'bg-light-secondary-container text-light-primary'
                          : 'bg-success-container text-success'
                      }`}
                    >
                      {order.status} • {order.orderType}
                    </span>
                    <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                      {order.id}
                    </span>
                  </div>
                  <h3 className="font-title text-title-md text-light-on-surface">{order.title}</h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {order.orderingPhysician} • {order.preferredLab}
                  </p>
                  <div className="pt-1 flex items-center justify-between text-mono-sm font-mono text-light-on-surface-variant">
                    <span className="inline-flex items-center gap-1 truncate">
                      <Icon name="description" className="text-[15px] text-light-primary" />
                      {order.fileName}
                    </span>
                    <span className="tabular-nums shrink-0">{order.issuedDate}</span>
                  </div>
                  <div className="pt-gutter-sm mt-1 border-t border-light-outline-variant flex items-center justify-end gap-gutter-sm">
                    <button
                      type="button"
                      onClick={() => setPreviewOrder(order)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-light-surface-container-low text-light-primary hover:bg-light-secondary-container font-label text-label-sm transition-colors"
                    >
                      <Icon name="visibility" className="text-[15px]" />
                      <span>Preview</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDownloadOrder(order)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-light-surface-container-low text-light-primary hover:bg-light-secondary-container font-label text-label-sm transition-colors"
                    >
                      <Icon name="download" className="text-[15px]" />
                      <span>Download</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => removeLabOrder(order.id)}
                      aria-label={`Delete ${order.title}`}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-light-surface-container-low text-light-error hover:bg-light-error-container/60 font-label text-label-sm transition-colors"
                    >
                      <Icon name="delete" className="text-[15px]" />
                      <span>Delete</span>
                    </button>
                  </div>
                </article>
              ))
            )}
          </div>
        </section>

        {/* Saved Address & Preferred Lab */}
        <section
          aria-labelledby="saved-location-heading"
          className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md"
        >
          <div className="flex items-center justify-between">
            <h2 id="saved-location-heading" className="font-headline text-headline-md text-light-on-surface">
              Saved address &amp; lab
            </h2>
            {!isEditingAddress && (
              <button
                type="button"
                onClick={() => setIsEditingAddress(true)}
                className="font-label text-label-md text-light-primary hover:underline"
              >
                Edit
              </button>
            )}
          </div>

          {isEditingAddress ? (
            <div className="flex flex-col gap-gutter-md">
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-light-on-surface">
                  Home street address
                </span>
                <input
                  type="text"
                  value={addressInput}
                  onChange={(e) => setAddressInput(e.target.value)}
                  className="w-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant px-gutter-md py-2.5 text-body-md text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-light-on-surface">
                  Preferred laboratory
                </span>
                <input
                  type="text"
                  value={labInput}
                  onChange={(e) => setLabInput(e.target.value)}
                  className="w-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant px-gutter-md py-2.5 text-body-md text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
                />
              </label>
              <div className="flex gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => setIsEditingAddress(false)}
                  className="flex-1 py-2.5 rounded-md border border-light-outline-variant font-label text-label-md"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSavePreferences}
                  className="flex-1 py-2.5 rounded-md bg-light-primary text-light-on-primary font-label text-label-md"
                >
                  Save
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex items-start gap-2 text-body-md text-light-on-surface">
                <Icon name="home" className="text-[18px] text-light-primary mt-0.5 shrink-0" />
                <span>{profile.savedAddress}</span>
              </div>
              <div className="flex items-start gap-2 text-body-md text-light-on-surface-variant">
                <Icon name="science" className="text-[18px] text-light-primary mt-0.5 shrink-0" />
                <span>Preferred lab: {profile.preferredLab} (delivery at no extra charge)</span>
              </div>
            </div>
          )}
        </section>

        {/* Notifications & Reminders */}
        <section
          aria-labelledby="notifications-heading"
          className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md"
        >
          <h2 id="notifications-heading" className="font-headline text-headline-md text-light-on-surface">
            Notifications &amp; reminders
          </h2>

          <div className="flex items-center justify-between gap-gutter-md">
            <div className="flex flex-col">
              <span className="font-title text-title-md text-light-on-surface">
                SMS arrival &amp; en-route alerts
              </span>
              <span className="font-body text-body-md text-light-on-surface-variant">
                Text updates when your phlebotomist is 15–20 min away
              </span>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={profile.smsReminders ?? true}
              aria-label="Toggle SMS arrival alerts"
              onClick={() => updateProfile({ smsReminders: !(profile.smsReminders ?? true) })}
              className={`w-12 h-7 rounded-full p-1 transition-colors shrink-0 ${
                (profile.smsReminders ?? true) ? 'bg-light-primary' : 'bg-light-outline-variant'
              }`}
            >
              <span
                className={`block w-5 h-5 rounded-full bg-white shadow transition-transform ${
                  (profile.smsReminders ?? true) ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between gap-gutter-md pt-gutter-sm border-t border-light-outline-variant">
            <div className="flex flex-col">
              <span className="font-title text-title-md text-light-on-surface">
                Fasting preparation reminders
              </span>
              <span className="font-body text-body-md text-light-on-surface-variant">
                Remind me 10 hours before to start fasting for Fasting Orders
              </span>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={profile.fastingReminders ?? true}
              aria-label="Toggle fasting preparation reminders"
              onClick={() =>
                updateProfile({ fastingReminders: !(profile.fastingReminders ?? true) })
              }
              className={`w-12 h-7 rounded-full p-1 transition-colors shrink-0 ${
                (profile.fastingReminders ?? true) ? 'bg-light-primary' : 'bg-light-outline-variant'
              }`}
            >
              <span
                className={`block w-5 h-5 rounded-full bg-white shadow transition-transform ${
                  (profile.fastingReminders ?? true) ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </section>

        {/* ProLab Xpress Support Contact */}
        <section
          aria-labelledby="support-heading"
          className="bg-light-surface-container-low border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md"
        >
          <div className="flex flex-col gap-0.5">
            <h2 id="support-heading" className="font-title text-title-md text-light-on-surface">
              ProLab Xpress Support
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Based in {PROLAB_CONTACT.hqCity} • {PROLAB_CONTACT.serviceArea}
            </p>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <a
              href={PROLAB_CONTACT.phoneHref}
              className="flex items-center justify-between px-gutter-md py-3 rounded-md bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary"
            >
              <span className="inline-flex items-center gap-2 font-label text-label-lg text-light-primary">
                <Icon name="call" className="text-[18px]" />
                Call Dispatch
              </span>
              <span className="font-mono text-mono-sm text-light-on-surface tabular-nums">
                {PROLAB_CONTACT.phoneDisplay}
              </span>
            </a>

            <a
              href={PROLAB_CONTACT.emailHref}
              className="flex items-center justify-between px-gutter-md py-3 rounded-md bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary"
            >
              <span className="inline-flex items-center gap-2 font-label text-label-lg text-light-primary">
                <Icon name="mail" className="text-[18px]" />
                Email Support
              </span>
              <span className="font-mono text-mono-sm text-light-on-surface">
                {PROLAB_CONTACT.email}
              </span>
            </a>
          </div>

          <p className="font-label text-label-sm text-light-on-surface-variant text-center">
            CPT-I Licensed • BLS Certified • HIPAA Compliant • {PROLAB_CONTACT.website}
          </p>
        </section>
      </main>

      {/* Lab Order Preview Modal */}
      {previewOrder && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="order-preview-title"
          className="fixed inset-0 z-50 bg-black/40 flex items-end sm:items-center justify-center p-0 sm:p-4"
        >
          <div className="w-full max-w-md bg-light-surface-container-lowest rounded-t-xl sm:rounded-xl border border-light-outline-variant p-gutter-lg pb-[max(16px,env(safe-area-inset-bottom))] flex flex-col gap-gutter-md max-h-[85vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-gutter-sm">
              <div>
                <span className="font-mono text-mono-sm text-light-primary tabular-nums">
                  {previewOrder.id} • {previewOrder.status}
                </span>
                <h3 id="order-preview-title" className="font-headline text-headline-md text-light-on-surface">
                  {previewOrder.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPreviewOrder(null)}
                aria-label="Close order preview"
                className="w-9 h-9 rounded-full border border-light-outline-variant flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-low shrink-0"
              >
                <Icon name="close" className="text-[20px]" />
              </button>
            </div>

            <dl className="bg-light-surface-container-low border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-sm">
              <div className="flex justify-between gap-2">
                <dt className="font-label text-label-sm text-light-on-surface-variant">Order type</dt>
                <dd className="font-label text-label-md text-light-on-surface">{previewOrder.orderType}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="font-label text-label-sm text-light-on-surface-variant">Physician</dt>
                <dd className="font-body text-body-md text-light-on-surface text-right">{previewOrder.orderingPhysician}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="font-label text-label-sm text-light-on-surface-variant">Destination lab</dt>
                <dd className="font-body text-body-md text-light-on-surface">{previewOrder.preferredLab}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="font-label text-label-sm text-light-on-surface-variant">Issued date</dt>
                <dd className="font-mono text-mono-sm text-light-on-surface tabular-nums">{previewOrder.issuedDate}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="font-label text-label-sm text-light-on-surface-variant">Document</dt>
                <dd className="font-mono text-mono-sm text-light-primary truncate">{previewOrder.fileName}</dd>
              </div>
            </dl>

            <div className="flex gap-gutter-sm pt-gutter-xs">
              <button
                type="button"
                onClick={() => handleDownloadOrder(previewOrder)}
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-md bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container"
              >
                <Icon name="download" className="text-[18px]" />
                <span>Download Summary</span>
              </button>
              <button
                type="button"
                onClick={() => setPreviewOrder(null)}
                className="px-gutter-lg py-2.5 rounded-md border border-light-outline-variant font-label text-label-md text-light-on-surface hover:bg-light-surface-container-low"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
