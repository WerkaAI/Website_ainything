import type { Metadata } from 'next';
import Link from 'next/link';
import { Clock, Video, Globe, CalendarCheck, HeartHandshake } from 'lucide-react';
import Navigation from '@/components/layout/navigation';
import Footer from '@/components/layout/footer';
import { BookingWidget } from '@/components/features/booking/BookingWidget';
import { FadeIn } from '@/components/ui/fade-in';

export const metadata: Metadata = {
  title: 'Rezerwacja wizyty',
  description: 'Zarezerwuj wizytę online i wybierz dogodny termin w kalendarzu.',
  alternates: {
    canonical: '/rezerwacja',
  },
};

export default function BookingPage() {
  const calNamespace = process.env.NEXT_PUBLIC_CALCOM_NAMESPACE;
  const calEventSlug = process.env.NEXT_PUBLIC_CALCOM_EVENT_SLUG;

  const configuredCalLink =
    process.env.NEXT_PUBLIC_CALCOM_LINK ||
    (calNamespace && calEventSlug
      ? `${calNamespace}/${calEventSlug}`
      : calNamespace || '');

  const calLink = (() => {
    const value = configuredCalLink.trim();
    if (!value) {
      return '';
    }

    if (value.startsWith('http://') || value.startsWith('https://')) {
      try {
        const url = new URL(value);
        return url.pathname.replace(/^\/+/, '').replace(/\/+$/, '');
      } catch {
        return value;
      }
    }

    return value.replace(/^\/+/, '').replace(/\/+$/, '');
  })();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main className="container-spacing py-12 md:py-16">
        <div className="mx-auto max-w-6xl">
          <FadeIn delay={0.1} className="mb-10 text-center">
            <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-5xl">
              Umów się na wizytę
            </h1>
            <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">
              Wybierz dogodny termin i zarezerwuj wizytę w kilku prostych krokach.
            </p>
          </FadeIn>

          <div className="grid gap-8 lg:grid-cols-[340px_minmax(0,1fr)] items-start">
            <aside className="space-y-6 sticky top-24">
              <FadeIn delay={0.2} direction="right">
                <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-800">
                    <CalendarCheck className="h-6 w-6 text-zinc-900 dark:text-white" />
                  </div>
                  <h2 className="text-xl font-semibold text-zinc-900 dark:text-white">
                    Konsultacja fizjoterapeutyczna
                  </h2>
                  <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                    Kompleksowa ocena narządu ruchu, diagnoza problemu i zaplanowanie indywidualnej terapii.
                  </p>
                  
                  <div className="mt-6 space-y-4 border-t border-zinc-100 pt-6 dark:border-zinc-800">
                    <div className="flex items-center gap-3 text-sm text-zinc-600 dark:text-zinc-400">
                      <Clock className="h-5 w-5 text-zinc-400 dark:text-zinc-500" />
                      <span>Czas trwania: <strong>45 minut</strong></span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-zinc-600 dark:text-zinc-400">
                      <Video className="h-5 w-5 text-zinc-400 dark:text-zinc-500" />
                      <span>Format: <strong>Wideo / Online</strong></span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-zinc-600 dark:text-zinc-400">
                      <Globe className="h-5 w-5 text-zinc-400 dark:text-zinc-500" />
                      <span>Strefa: <strong>Europe/Warsaw</strong></span>
                    </div>
                  </div>
                </div>
              </FadeIn>

              <FadeIn delay={0.3} direction="right">
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 dark:border-emerald-900/50 dark:bg-emerald-900/20">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-900/50">
                    <HeartHandshake className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <h3 className="text-sm font-semibold text-emerald-900 dark:text-emerald-100">
                    Zniżka dla stałych pacjentów
                  </h3>
                  <p className="mt-2 text-sm text-emerald-800 dark:text-emerald-200/80">
                    Doceniamy pacjentów, którzy do nas wracają. Rezerwując kolejną wizytę bezpośrednio przez naszą stronę internetową, automatycznie zyskujesz zniżkę lojalnościową na każdą konsultację.
                  </p>
                </div>
              </FadeIn>

              <FadeIn delay={0.4} direction="right">
                <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900/50">
                  <h3 className="text-sm font-semibold text-zinc-900 dark:text-white">Brak wolnych terminów?</h3>
                  <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                    Napisz do nas przez formularz kontaktowy i dopisz się do listy rezerwowej.
                  </p>
                  <Link
                    href="/kontakt"
                    className="mt-4 inline-flex w-full items-center justify-center rounded-lg bg-white px-4 py-2 text-sm font-medium text-zinc-900 shadow-sm ring-1 ring-inset ring-zinc-300 transition-all hover:bg-zinc-50 dark:bg-zinc-800 dark:text-white dark:ring-zinc-700 dark:hover:bg-zinc-700"
                  >
                    Przejdź do kontaktu
                  </Link>
                </div>
              </FadeIn>
            </aside>

            <section>
              <FadeIn delay={0.5} direction="left">
                <BookingWidget calLink={calLink} />
              </FadeIn>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
