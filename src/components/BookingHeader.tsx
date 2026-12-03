import React from 'react';
import { PROLAB_CONTACT } from '../data/mockData';
import { Icon } from './Icon';

interface BookingHeaderProps {
  stepLabel: string;
  onBack: () => void;
  backLabel?: string;
}

export const BookingHeader: React.FC<BookingHeaderProps> = ({
  stepLabel,
  onBack,
  backLabel = 'Back',
}) => {
  return (
    <header className="sticky top-0 z-20 bg-light-surface-container-lowest border-b border-light-outline-variant px-page-margin py-gutter-md flex items-center justify-between gap-gutter-md">
      <div className="flex items-center gap-gutter-md">
        <button
          type="button"
          onClick={onBack}
          aria-label={backLabel}
          className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change shrink-0"
        >
          <Icon name="arrow_back" className="text-[20px]" />
        </button>
        <div className="flex flex-col">
          <h1 className="font-title text-title-md text-light-on-surface">Book a mobile draw</h1>
          <span className="font-mono text-mono-sm text-light-primary tabular-nums">{stepLabel}</span>
        </div>
      </div>

      <a
        href={PROLAB_CONTACT.phoneHref}
        aria-label={`Call ProLab Xpress at ${PROLAB_CONTACT.phoneDisplay}`}
        className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded-full bg-light-surface-container-low text-light-primary border border-light-outline-variant hover:bg-light-secondary-container transition-colors duration-state-change ease-state-change shrink-0"
      >
        <Icon name="call" className="text-[16px]" />
        <span className="font-label text-label-md">Help</span>
      </a>
    </header>
  );
};
