import React, { useEffect, useRef } from 'react';
import { BottomNav } from './components/BottomNav';
import { BookStep1Screen } from './screens/BookStep1Screen';
import { BookStep2Screen } from './screens/BookStep2Screen';
import { BookStep3Screen } from './screens/BookStep3Screen';
import { HomeScreen } from './screens/HomeScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { VisitsScreen } from './screens/VisitsScreen';
import { AppProvider, useApp } from './store/AppContext';

const AppShell: React.FC = () => {
  const { route } = useApp();
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0, behavior: 'auto' });
  }, [route]);

  return (
    <div className="h-dvh sm:h-auto sm:min-h-screen bg-light-surface sm:bg-light-surface-container sm:py-6 sm:px-4 flex items-center justify-center">
      {/* Mobile Device Frame Wrapper (full-bleed on mobile, phone frame on sm+) */}
      <div className="w-full h-dvh sm:w-[412px] sm:h-[852px] sm:max-h-[calc(100vh-3rem)] bg-light-surface flex flex-col sm:rounded-[38px] sm:border-[8px] sm:border-[#1A1B21] sm:shadow-2xl overflow-hidden relative">
        {/* Desktop-only Phone Status Bar & Speaker Pill */}
        <div className="hidden sm:flex items-center justify-center px-6 pt-2.5 pb-1.5 bg-light-surface-container-lowest border-b border-light-outline-variant/40 shrink-0 select-none">
          <div className="w-20 h-4 rounded-full bg-[#1A1B21]" aria-hidden="true" />
        </div>

        {/* Scrollable App Viewport */}
        <div
          ref={scrollRef}
          className="flex-1 min-h-0 flex flex-col overflow-y-auto no-scrollbar relative"
        >
          <div key={route} className="flex-1 flex flex-col animate-screen-enter">
            {route === 'home' && <HomeScreen />}
            {route === 'visits' && <VisitsScreen />}
            {route === 'profile' && <ProfileScreen />}
            {route === 'book-step-1' && <BookStep1Screen />}
            {route === 'book-step-2' && <BookStep2Screen />}
            {route === 'book-step-3' && <BookStep3Screen />}
          </div>
        </div>

        <BottomNav />

        {/* Desktop-only Home Indicator */}
        <div className="hidden sm:flex items-center justify-center py-2 bg-light-surface-container-lowest shrink-0">
          <div className="w-28 h-1 rounded-full bg-light-on-surface/25" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}

export default App;
