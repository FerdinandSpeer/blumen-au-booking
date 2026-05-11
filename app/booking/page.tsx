import BookingClient from "@/components/BookingClient";

export default function BookingPage() {
  return (
    <main className="min-h-screen bg-stone-50 p-8">
      <section className="mx-auto max-w-5xl rounded-2xl bg-white p-8 shadow">
        <p className="text-sm font-medium uppercase tracking-wide text-green-700">
          Ferienhaus Blumen-Au
        </p>

        <h1 className="mt-3 text-4xl font-bold text-stone-900">
          Buchungszeitraum auswählen
        </h1>

        <p className="mt-4 text-lg text-stone-700">
          Wähle im Kalender den gewünschten Zeitraum aus. Bereits belegte Zeiten
          werden später automatisch aus der Datenbank geladen.
        </p>

        <BookingClient />
      </section>
    </main>
  );
}