import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-stone-50">
      <section className="blumen-hero min-h-[76vh] px-6 py-6 text-white">
        <nav className="mx-auto flex max-w-6xl items-center justify-between">
          <Link href="/" className="text-lg font-semibold">
            Blumen-Au
          </Link>

          <div className="flex gap-2">
            <Link
              href="/booking"
              className="rounded-full bg-white/15 px-4 py-2 text-sm font-semibold text-white ring-1 ring-white/25 backdrop-blur hover:bg-white/25"
            >
              Buchung
            </Link>
            <Link
              href="/admin"
              className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-stone-900 hover:bg-stone-100"
            >
              Admin
            </Link>
          </div>
        </nav>

        <div className="mx-auto flex max-w-6xl flex-1 items-end pt-28">
          <div className="max-w-2xl pb-10">
            <p className="text-sm font-semibold uppercase text-amber-100">
              Ferienhaus Blumen-Au
            </p>
            <h1 className="mt-4 text-5xl font-bold leading-tight md:text-6xl">
              Ruhig buchen. Klar anfragen.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-stone-100">
              Wähle deinen Zeitraum, sende deine Anfrage und behalte den Stand
              später im Adminbereich im Blick.
            </p>

            <Link
              href="/booking"
              className="mt-8 inline-flex rounded-full bg-green-600 px-6 py-3 font-semibold text-white shadow-lg shadow-green-950/25 hover:bg-green-700"
            >
              Zeitraum auswählen
            </Link>
          </div>
        </div>
      </section>

      <section className="px-6 py-12">
        <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-3">
          {[
            ["01", "Zeitraum", "Kalender öffnen und gewünschte Tage markieren."],
            ["02", "Anfrage", "Daten für Einzelperson oder Gruppe eintragen."],
            ["03", "Prüfung", "Anfrage im Adminbereich bestätigen oder ablehnen."],
          ].map(([step, title, text]) => (
            <div
              key={step}
              className="rounded-lg border border-stone-200 bg-white p-5 shadow-sm"
            >
              <p className="text-sm font-bold text-green-700">{step}</p>
              <h2 className="mt-3 text-lg font-semibold text-stone-950">
                {title}
              </h2>
              <p className="mt-2 text-sm leading-6 text-stone-600">{text}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
