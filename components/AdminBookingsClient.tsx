"use client";

import { useState } from "react";

type BookingStatus = "pending" | "confirmed" | "rejected";
type BookingType = "single" | "group";

type AdminGuest = {
  firstName: string;
  lastName: string;
  email?: string;
  phone?: string;
};

type AdminBooking = {
  id: string;
  startDate: string;
  endDate: string;
  status: BookingStatus;
  mainGuestName: string;
  mainGuestEmail: string;
  numberOfGuests: number;
  bookingType: BookingType;
  guests: AdminGuest[];
};

const temporaryAdminCode = "blumen-au";

const statusLabels: Record<BookingStatus, string> = {
  pending: "Offen",
  confirmed: "Bestätigt",
  rejected: "Abgelehnt",
};

const statusStyles: Record<BookingStatus, string> = {
  pending: "border-amber-200 bg-amber-50 text-amber-800",
  confirmed: "border-green-200 bg-green-50 text-green-800",
  rejected: "border-red-200 bg-red-50 text-red-800",
};

function formatBookingType(bookingType: BookingType) {
  return bookingType === "group" ? "Gruppe" : "Einzelperson";
}

export default function AdminBookingsClient() {
  const [bookings, setBookings] = useState<AdminBooking[]>([]);
  const [accessCode, setAccessCode] = useState("");
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [accessError, setAccessError] = useState("");
  const [isLoadingBookings, setIsLoadingBookings] = useState(false);
  const [bookingError, setBookingError] = useState("");

  async function loadBookings() {
    setIsLoadingBookings(true);
    setBookingError("");

    try {
      const response = await fetch("/api/bookings");
      const result = await response.json();

      if (!response.ok || !Array.isArray(result.bookings)) {
        setBookingError("Die Buchungsanfragen konnten nicht geladen werden.");
        return;
      }

      setBookings(result.bookings);
    } catch {
      setBookingError("Die Buchungsanfragen konnten nicht geladen werden.");
    } finally {
      setIsLoadingBookings(false);
    }
  }

  async function unlockAdminArea() {
    if (accessCode.trim() !== temporaryAdminCode) {
      setAccessError("Der Zugangscode ist nicht korrekt.");
      return;
    }

    setAccessError("");
    setIsUnlocked(true);
    await loadBookings();
  }

  async function updateBookingStatus(
    bookingId: string,
    nextStatus: BookingStatus,
  ) {
    setBookingError("");

    setBookings((currentBookings) =>
      currentBookings.map((booking) =>
        booking.id === bookingId
          ? { ...booking, status: nextStatus }
          : booking,
      ),
    );

    try {
      const response = await fetch("/api/bookings", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: bookingId,
          status: nextStatus,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.booking) {
        setBookingError("Der Status konnte nicht gespeichert werden.");
        await loadBookings();
        return;
      }

      setBookings((currentBookings) =>
        currentBookings.map((booking) =>
          booking.id === result.booking.id ? result.booking : booking,
        ),
      );
    } catch {
      setBookingError("Der Status konnte nicht gespeichert werden.");
      await loadBookings();
    }
  }

  if (!isUnlocked) {
    return (
      <div className="mt-8 max-w-2xl rounded-lg border border-stone-200 bg-white p-5 shadow-sm">
        <h2 className="text-xl font-semibold text-stone-950">
          Geschützter Testbereich
        </h2>

        <p className="mt-2 text-sm text-stone-600">
          Für diesen ersten Schritt genügt ein temporärer Zugangscode. Später
          wird dieser Platzhalter durch echte Anmeldung ersetzt.
        </p>

        <div className="mt-5 grid gap-3 sm:grid-cols-[1fr_auto]">
          <label className="sr-only" htmlFor="admin-code">
            Zugangscode
          </label>
          <input
            id="admin-code"
            type="password"
            value={accessCode}
            onChange={(event) => setAccessCode(event.target.value)}
            placeholder="Zugangscode"
            className="rounded-lg border border-stone-200 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-green-700 focus:ring-4 focus:ring-green-700/10"
          />

          <button
            type="button"
            onClick={unlockAdminArea}
            className="rounded-lg bg-green-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-green-800"
          >
            Adminbereich öffnen
          </button>
        </div>

        {accessError ? (
          <p className="mt-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800">
            {accessError}
          </p>
        ) : null}

        <p className="mt-3 text-xs text-stone-500">Testcode: blumen-au</p>
      </div>
    );
  }

  return (
    <div className="mt-8 space-y-3">
      <div className="flex flex-col gap-3 rounded-lg border border-stone-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-stone-950">
            {bookings.length} Buchungsanfragen
          </p>
          <p className="mt-1 text-sm text-stone-600">
            Neue Formularanfragen werden aus der API geladen.
          </p>
        </div>

        <button
          type="button"
          onClick={loadBookings}
          disabled={isLoadingBookings}
          className="rounded-lg bg-stone-950 px-4 py-2 text-sm font-semibold text-white hover:bg-stone-800 disabled:cursor-not-allowed disabled:bg-stone-300"
        >
          {isLoadingBookings ? "Lädt..." : "Aktualisieren"}
        </button>
      </div>

      {bookingError ? (
        <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800">
          {bookingError}
        </p>
      ) : null}

      {isLoadingBookings && bookings.length === 0 ? (
        <p className="rounded-lg border border-stone-200 bg-white p-5 text-sm text-stone-600 shadow-sm">
          Buchungsanfragen werden geladen...
        </p>
      ) : null}

      {bookings.map((booking) => (
        <article
          key={booking.id}
          data-testid={`admin-booking-${booking.id}`}
          className="rounded-lg border border-stone-200 bg-white p-5 shadow-sm"
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="text-xl font-semibold text-stone-900">
                  {booking.startDate} bis {booking.endDate}
                </h2>

                <span
                  className={`rounded-full border px-3 py-1 text-sm font-semibold ${statusStyles[booking.status]}`}
                >
                  {statusLabels[booking.status]} ({booking.status})
                </span>
              </div>

              <dl className="mt-5 grid gap-3 text-sm text-stone-700 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <dt className="font-medium text-stone-500">Hauptgast</dt>
                  <dd className="mt-1 font-semibold text-stone-900">
                    {booking.mainGuestName}
                  </dd>
                </div>

                <div>
                  <dt className="font-medium text-stone-500">E-Mail</dt>
                  <dd className="mt-1">{booking.mainGuestEmail}</dd>
                </div>

                <div>
                  <dt className="font-medium text-stone-500">Personen</dt>
                  <dd className="mt-1">{booking.numberOfGuests}</dd>
                </div>

                <div>
                  <dt className="font-medium text-stone-500">Buchungstyp</dt>
                  <dd className="mt-1">
                    {formatBookingType(booking.bookingType)}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                aria-label={`${booking.mainGuestName} bestätigen`}
                onClick={() => updateBookingStatus(booking.id, "confirmed")}
                disabled={booking.status === "confirmed"}
                className="rounded-lg bg-green-700 px-4 py-2 text-sm font-semibold text-white hover:bg-green-800 disabled:cursor-not-allowed disabled:bg-stone-300"
              >
                Bestätigen
              </button>

              <button
                type="button"
                aria-label={`${booking.mainGuestName} ablehnen`}
                onClick={() => updateBookingStatus(booking.id, "rejected")}
                disabled={booking.status === "rejected"}
                className="rounded-lg bg-stone-950 px-4 py-2 text-sm font-semibold text-white hover:bg-stone-800 disabled:cursor-not-allowed disabled:bg-stone-300"
              >
                Ablehnen
              </button>
            </div>
          </div>

          {booking.bookingType === "group" ? (
            <details className="mt-5 rounded-lg border border-stone-200 bg-stone-50 p-4">
              <summary className="cursor-pointer font-semibold text-stone-900">
                Teilnehmer anzeigen ({booking.guests.length})
              </summary>

              <div className="mt-4 grid gap-3 md:grid-cols-2">
                {booking.guests.map((guest, index) => (
                  <div
                    key={`${booking.id}-${guest.firstName}-${guest.lastName}`}
                    className="rounded-lg border border-stone-200 bg-white p-4"
                  >
                    <p className="font-semibold text-stone-900">
                      Teilnehmer {index + 1}: {guest.firstName}{" "}
                      {guest.lastName}
                    </p>

                    {guest.email ? (
                      <p className="mt-2 text-sm text-stone-600">
                        E-Mail: {guest.email}
                      </p>
                    ) : null}

                    {guest.phone ? (
                      <p className="mt-1 text-sm text-stone-600">
                        Telefon: {guest.phone}
                      </p>
                    ) : null}
                  </div>
                ))}
              </div>
            </details>
          ) : null}
        </article>
      ))}
    </div>
  );
}
