'use client';

import { useState, useEffect } from 'react';
import Cal from '@calcom/embed-react';

interface BookingWidgetProps {
  calLink: string; // np. "ainything-calendar/konsultacja"
  calOrigin?: string; // np. "https://cal.eu"
  theme?: 'light' | 'dark' | 'auto';
}

export function BookingWidget({ calLink, calOrigin = 'https://cal.eu', theme = 'auto' }: BookingWidgetProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const normalizedCalLink = calLink.trim();
  const hasValidCalLink = normalizedCalLink.length > 0 && normalizedCalLink.includes('/');

  useEffect(() => {
    // Fallback: if Cal.com doesn't trigger an event, we show it after a short delay
    const timer = setTimeout(() => setIsLoaded(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  if (!hasValidCalLink) {
    return (
      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-amber-900 dark:border-amber-700/40 dark:bg-amber-900/20 dark:text-amber-100">
        Nieprawidłowa konfiguracja rezerwacji. Ustaw pełny link wydarzenia Cal.com jako
        {' '}
        <strong>NEXT_PUBLIC_CALCOM_LINK</strong>
        {' '}
        w formacie
        {' '}
        <strong>username/slug-wydarzenia</strong>
        {' '}
        (np. ainything-calendar/konsultacja).
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto bg-white dark:bg-zinc-900 rounded-2xl shadow-sm border border-zinc-200 dark:border-zinc-800 overflow-hidden relative min-h-[600px]">
      <div className="p-6 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
        <div>
          <h3 className="text-xl font-semibold text-zinc-900 dark:text-white">
            Wybierz datę i godzinę
          </h3>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
            Kliknij w dogodny dzień, aby zobaczyć dostępne terminy.
          </p>
        </div>
      </div>
      
      {!isLoaded && (
        <div className="absolute inset-0 top-[89px] p-4 bg-white dark:bg-zinc-900 z-10 flex flex-col gap-4 animate-pulse">
          <div className="flex justify-between items-center mb-4">
            <div className="h-8 w-48 bg-zinc-200 dark:bg-zinc-800 rounded-md"></div>
            <div className="flex gap-2">
              <div className="h-8 w-8 bg-zinc-200 dark:bg-zinc-800 rounded-full"></div>
              <div className="h-8 w-8 bg-zinc-200 dark:bg-zinc-800 rounded-full"></div>
            </div>
          </div>
          <div className="grid grid-cols-7 gap-2 mb-2">
            {[...Array(7)].map((_, i) => (
              <div key={`day-${i}`} className="h-6 bg-zinc-200 dark:bg-zinc-800 rounded-md"></div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-2">
            {[...Array(35)].map((_, i) => (
              <div key={`cell-${i}`} className="h-12 bg-zinc-100 dark:bg-zinc-800/50 rounded-md"></div>
            ))}
          </div>
        </div>
      )}

      <div className={`p-0 transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
        <Cal
          calOrigin={calOrigin}
          calLink={normalizedCalLink}
          config={{ 
            theme,
            hideEventTypeDetails: "false", // Ukrywa lewy panel Cal.com, robiąc miejsce na duży kalendarz
            layout: 'month_view' // W połączeniu z hideEventTypeDetails daje piękny, szeroki widok
          }}
          style={{ width: '100%', height: '100%', overflow: 'hidden' }}
        />
      </div>
    </div>
  );
}
