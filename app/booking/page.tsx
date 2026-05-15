import BookingClient from "@/components/BookingClient";
import Link from "next/link";

export default function BookingPage() {
  return (
    <main className="min-h-screen bg-stone-50">
      <section className="blumen-hero px-6 py-6 text-white">
        <nav className="mx-auto flex max-w-6xl items-center justify-between">
          <Link href="/" className="text-lg font-semibold">
            Blumen-Au
          </Link>

          <div className="flex gap-2">
            <Link
              href="/booking"
              className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-stone-900"
            >
              Buchung
            </Link>
            <Link
              href="/admin"
              className="rounded-full bg-white/15 px-4 py-2 text-sm font-semibold text-white ring-1 ring-white/25 backdrop-blur hover:bg-white/25"
            >
              Admin
            </Link>
          </div>
        </nav>

        <div className="mx-auto max-w-6xl pb-16 pt-20">
          <p className="text-sm font-semibold uppercase text-amber-100">
            Buchungsanfrage
          </p>
          <h1 className="mt-4 max-w-3xl text-5xl font-bold leading-tight">
            Zeitraum auswählen und Anfrage senden.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-stone-100">
            Der Kalender zeigt Beispielbelegungen. Nach deiner Auswahl öffnet
            sich das passende Formular.
          </p>
        </div>
      </section>

      <section className="px-6 py-8">
        <div className="mx-auto max-w-6xl">
          <BookingClient />
        </div>
      </section>
    </main>
  );
}
