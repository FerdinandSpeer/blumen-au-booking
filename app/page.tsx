import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-stone-50 p-8">
      <section className="mx-auto max-w-4xl rounded-2xl bg-white p-8 shadow">
        <p className="text-sm font-medium uppercase tracking-wide text-green-700">
          Ferienhaus Blumen-Au
        </p>

        <h1 className="mt-3 text-4xl font-bold text-stone-900">
          Buchungsanfrage für unser Ferienhaus
        </h1>

        <p className="mt-4 text-lg text-stone-700">
          Willkommen im Buchungssystem für das Ferienhaus Blumen-Au. Hier können
          Gäste später freie Zeiträume prüfen und eine Buchungsanfrage stellen.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-stone-200 p-5">
            <h2 className="font-semibold text-stone-900">1. Zeitraum wählen</h2>
            <p className="mt-2 text-sm text-stone-600">
              Gäste sehen freie und belegte Zeiträume im Kalender.
            </p>
          </div>

          <div className="rounded-xl border border-stone-200 p-5">
            <h2 className="font-semibold text-stone-900">2. Daten eintragen</h2>
            <p className="mt-2 text-sm text-stone-600">
              Einzelpersonen oder Gruppen können ihre Buchungsdaten erfassen.
            </p>
          </div>

          <div className="rounded-xl border border-stone-200 p-5">
            <h2 className="font-semibold text-stone-900">3. Anfrage senden</h2>
            <p className="mt-2 text-sm text-stone-600">
              Der Admin erhält die Anfrage und kann sie bestätigen oder ablehnen.
            </p>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between rounded-xl bg-green-50 p-5 text-green-900">
  <p>Der nächste Schritt ist der Buchungskalender.</p>

  <Link
    href="/booking"
    className="rounded-lg bg-green-700 px-4 py-2 text-sm font-semibold text-white hover:bg-green-800"
  >
    Zur Buchungsanfrage
  </Link>
</div>
      </section>
    </main>
  );
}