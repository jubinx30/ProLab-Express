import React from 'react';
import { useApp } from '../store/AppContext';
import type { AppRoute } from '../types';
import { Icon } from './Icon';

interface NavItem {
  id: 'home' | 'book' | 'visits' | 'profile';
  label: string;
  icon: string;
  target: AppRoute;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', icon: 'home', target: 'home' },
  { id: 'book', label: 'Book', icon: 'add_circle', target: 'book-step-1' },
  { id: 'visits', label: 'Visits', icon: 'event_available', target: 'visits' },
  { id: 'profile', label: 'Profile', icon: 'person', target: 'profile' },
];

export const BottomNav: React.FC = () => {
  const { route, navigate, visits } = useApp();
  const activeVisitsCount = visits.filter(
    (v) => v.status !== 'completed' && v.status !== 'cancelled'
  ).length;

  return (
    <nav
      aria-label="Primary navigation"
      className="sticky bottom-0 z-30 shrink-0 bg-light-surface-container-lowest border-t border-light-outline-variant px-gutter-sm pt-gutter-sm pb-[max(0.5rem,env(safe-area-inset-bottom))] sm:py-1 flex items-center justify-around"
    >
      {NAV_ITEMS.map((item) => {
        const isActive =
          item.id === 'book' ? route.startsWith('book-') : route === item.target;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => navigate(item.target)}
            aria-current={isActive ? 'page' : undefined}
            className={`relative flex flex-col items-center justify-center gap-0.5 sm:gap-0 min-w-[68px] py-1.5 sm:py-1 px-3 rounded-lg transition-all duration-state-change ease-state-change active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
              isActive
                ? 'bg-light-secondary-container text-light-primary'
                : 'text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface'
            }`}
          >
            <div className="relative">
              <Icon name={item.icon} filled={isActive} className="text-[22px] sm:text-[20px]" />
              {item.id === 'visits' && activeVisitsCount > 0 && (
                <span className="absolute -top-1 -right-2 min-w-[16px] h-4 px-1 rounded-full bg-light-primary text-light-on-primary font-mono text-[10px] leading-4 text-center tabular-nums">
                  {activeVisitsCount}
                </span>
              )}
            </div>
            <span className="font-label text-label-sm">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
};
