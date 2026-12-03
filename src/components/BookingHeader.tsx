import React from 'react';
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
    <header className="sticky top-0 z-20 bg-light-surface-container-lowest border-b border-light-outline-variant px-page-margin py-gutter-md flex items-center gap-gutter-md">
      <button
        type="button"
        onClick={onBack}
        aria-label={backLabel}
        className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change shrink-0"
      >
        <Icon name="arrow_back" className="text-[20px]" />
      </button>
      <div className="flex flex-col min-w-0">
        <h1 className="font-headline text-headline-md text-light-on-surface">Book a mobile draw</h1>
        <span className="font-body text-body-md text-light-on-surface-variant">{stepLabel}</span>
      </div>
    </header>
  );
};
