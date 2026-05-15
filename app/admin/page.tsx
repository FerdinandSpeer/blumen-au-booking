import AdminBookingsClient from "@/components/AdminBookingsClient";
import Link from "next/link";

export default function AdminPage() {
  return (
    <main className="min-h-screen bg-stone-50">
      <section className="border-b border-stone-200 bg-white px-6 py-5">
        <nav className="mx-auto flex max-w-6xl items-center justify-between">
          <Link href="/" className="text-lg font-semibold text-stone-950">
            Blumen-Au
          </Link>

          <div className="flex gap-2">
            <Link
              href="/booking"
              className="rounded-full px-4 py-2 text-sm font-semibold text-stone-600 hover:bg-stone-100 hover:text-stone-950"
            >
              Buchung
            </Link>
            <Link
              href="/admin"
              className="rounded-full bg-stone-950 px-4 py-2 text-sm font-semibold text-white"
            >
              Admin
            </Link>
          </div>
        </nav>
      </section>

      <section className="px-6 py-10">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-semibold uppercase text-green-700">
            Verwaltung
          </p>
          <div className="mt-3 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h1 className="text-4xl font-bold text-stone-950">
                Buchungsanfragen
              </h1>
              <p className="mt-3 max-w-2xl text-base leading-7 text-stone-600">
                Anfragen prüfen, Gruppen einsehen und Status vorbereiten.
              </p>
            </div>
          </div>

          <AdminBookingsClient />
        </div>
      </section>
    </main>
  );
}
