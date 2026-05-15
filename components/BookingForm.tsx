"use client";

import { useState } from "react";

type BookingFormProps = {
  startDate: string;
  endDate: string;
};

type BookingType = "single" | "group";

// Beschreibt eine einzelne zusätzliche Person innerhalb einer Gruppenbuchung.
type GroupGuest = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
};

export default function BookingForm({ startDate, endDate }: BookingFormProps) {
  // Steuert, ob es sich um eine Einzel- oder Gruppenbuchung handelt.
  const [bookingType, setBookingType] = useState<BookingType>("single");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  // Daten des Hauptgastes.
  const [mainGuestName, setMainGuestName] = useState("");
  const [mainGuestEmail, setMainGuestEmail] = useState("");
  const [mainGuestPhone, setMainGuestPhone] = useState("");

  // Anzahl Personen speichern wir als String,
  // weil der Wert direkt aus einem Input-Feld kommt.
  const [numberOfGuests, setNumberOfGuests] = useState("1");

  // Freitextfeld für Bemerkungen.
  const [message, setMessage] = useState("");

  // Liste der zusätzlichen Teilnehmer bei Gruppenbuchungen.
  // Zum Start gibt es direkt einen leeren Teilnehmerblock.
  const [groupGuests, setGroupGuests] = useState<GroupGuest[]>([
    {
      id: crypto.randomUUID(),
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
    },
  ]);

  const inputClass =
    "mt-1 w-full rounded-lg border border-stone-200 bg-white px-3 py-2.5 text-sm text-stone-950 outline-none transition focus:border-green-700 focus:ring-4 focus:ring-green-700/10";
  const labelClass = "block text-sm font-medium text-stone-700";

  // Fügt einen weiteren leeren Teilnehmer zur Gruppenliste hinzu.
  function addGroupGuest() {
    setGroupGuests((currentGuests) => [
      ...currentGuests,
      {
        id: crypto.randomUUID(),
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
      },
    ]);
  }

  // Entfernt einen Teilnehmer anhand seiner eindeutigen ID.
  function removeGroupGuest(guestId: string) {
    setGroupGuests((currentGuests) =>
      currentGuests.filter((guest) => guest.id !== guestId),
    );
  }

  // Aktualisiert ein einzelnes Feld eines Teilnehmers.
  // Beispiel: Vorname, Nachname, E-Mail oder Telefon.
  function updateGroupGuest(
    guestId: string,
    field: keyof Omit<GroupGuest, "id">,
    value: string,
  ) {
    setGroupGuests((currentGuests) =>
      currentGuests.map((guest) =>
        guest.id === guestId ? { ...guest, [field]: value } : guest,
      ),
    );
  }

  async function handlePrepareBooking() {
    setSuccessMessage("");
    setErrorMessage("");

    // Sicherheitsprüfung: Ohne Zeitraum soll keine Anfrage vorbereitet werden.
    if (!startDate || !endDate) {
      setErrorMessage("Bitte wähle zuerst einen Buchungszeitraum aus.");
      return;
    }

    // Pflichtfeld: Name des Hauptgastes.
    if (!mainGuestName.trim()) {
      setErrorMessage("Bitte gib den Namen des Hauptgastes ein.");
      return;
    }

    // Pflichtfeld: E-Mail-Adresse.
    if (!mainGuestEmail.trim()) {
      setErrorMessage("Bitte gib eine E-Mail-Adresse ein.");
      return;
    }

    // Einfache E-Mail-Prüfung.
    // Später ersetzen wir das durch eine bessere Validierung mit Zod.
    if (!mainGuestEmail.includes("@")) {
      setErrorMessage("Bitte gib eine gültige E-Mail-Adresse ein.");
      return;
    }

    // Personenanzahl von Text in Zahl umwandeln.
    const guestsAsNumber = Number(numberOfGuests);

    // Personenanzahl muss mindestens 1 sein.
    if (!guestsAsNumber || guestsAsNumber < 1) {
      setErrorMessage("Bitte gib eine gültige Personenanzahl ein.");
      return;
    }

    // Bei Gruppenbuchungen werden die Teilnehmerdaten vorbereitet.
    // Leere Leerzeichen werden mit trim() entfernt.
    const cleanedGroupGuests =
      bookingType === "group"
        ? groupGuests.map((guest) => ({
            firstName: guest.firstName.trim(),
            lastName: guest.lastName.trim(),
            email: guest.email.trim(),
            phone: guest.phone.trim(),
          }))
        : [];

    // Dieses Objekt ist später die Grundlage für Datenbank und E-Mail.
    const bookingData = {
      startDate,
      endDate,
      bookingType,
      mainGuestName: mainGuestName.trim(),
      mainGuestEmail: mainGuestEmail.trim(),
      mainGuestPhone: mainGuestPhone.trim(),
      numberOfGuests: guestsAsNumber,
      message: message.trim(),
      guests: cleanedGroupGuests,
    };

    console.log("Buchungsdaten:", bookingData);

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(bookingData),
      });

      const result = await response.json();

      if (!response.ok) {
        const errors = Array.isArray(result.errors)
          ? result.errors.join("\n")
          : "Die Buchungsanfrage konnte nicht verarbeitet werden.";

        setErrorMessage(errors);
        return;
      }

      setSuccessMessage(result.message);
    } catch {
      setErrorMessage("Die Buchungsanfrage konnte nicht gesendet werden.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="rounded-lg border border-stone-200 bg-white p-5 shadow-sm">
      <div>
        <p className="text-sm font-semibold text-green-700">Anfrage</p>
        <h2 className="mt-1 text-2xl font-semibold text-stone-950">
          Buchungsdaten
        </h2>
      </div>

      <div className="mt-6 grid gap-4">
        <div>
          <label className={labelClass}>Anreise</label>
          <input
            type="text"
            value={startDate}
            readOnly
            className="mt-1 w-full rounded-lg border border-stone-200 bg-stone-50 px-3 py-2.5 text-sm font-medium text-stone-700"
          />
        </div>

        <div>
          <label className={labelClass}>Abreise</label>
          <input
            type="text"
            value={endDate}
            readOnly
            className="mt-1 w-full rounded-lg border border-stone-200 bg-stone-50 px-3 py-2.5 text-sm font-medium text-stone-700"
          />
        </div>

        <div>
          <p className={labelClass}>Buchungstyp</p>
          <div className="mt-1 grid grid-cols-2 rounded-lg border border-stone-200 bg-stone-50 p-1">
            <button
              type="button"
              onClick={() => setBookingType("single")}
              className={`rounded-md px-3 py-2 text-sm font-semibold transition ${
                bookingType === "single"
                  ? "bg-white text-stone-950 shadow-sm"
                  : "text-stone-600 hover:text-stone-950"
              }`}
            >
              Einzelperson
            </button>
            <button
              type="button"
              onClick={() => setBookingType("group")}
              className={`rounded-md px-3 py-2 text-sm font-semibold transition ${
                bookingType === "group"
                  ? "bg-white text-stone-950 shadow-sm"
                  : "text-stone-600 hover:text-stone-950"
              }`}
            >
              Gruppe
            </button>
          </div>
        </div>

        <div>
          <label className={labelClass}>Name des Hauptgastes</label>
          <input
            type="text"
            value={mainGuestName}
            onChange={(event) => setMainGuestName(event.target.value)}
            placeholder="Max Mustermann"
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>E-Mail-Adresse</label>
          <input
            type="email"
            value={mainGuestEmail}
            onChange={(event) => setMainGuestEmail(event.target.value)}
            placeholder="max@example.com"
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>Telefonnummer</label>
          <input
            type="tel"
            value={mainGuestPhone}
            onChange={(event) => setMainGuestPhone(event.target.value)}
            placeholder="+49 ..."
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>Anzahl Personen</label>
          <input
            type="number"
            min="1"
            value={numberOfGuests}
            onChange={(event) => setNumberOfGuests(event.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>Bemerkung</label>
          <textarea
            rows={4}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Besondere Wünsche, Fragen oder Hinweise..."
            className={inputClass}
          />
        </div>

        {bookingType === "group" ? (
          <div className="rounded-lg border border-stone-200 bg-stone-50 p-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="font-semibold text-stone-950">
                  Teilnehmerdaten
                </h3>

                <p className="mt-1 text-sm text-stone-600">
                  Erfasse hier die weiteren Personen der Gruppe.
                </p>
              </div>

              <button
                type="button"
                onClick={addGroupGuest}
                className="rounded-lg bg-white px-3 py-2 text-sm font-semibold text-green-800 ring-1 ring-stone-200 hover:bg-green-50"
              >
                + Teilnehmer
              </button>
            </div>

            <div className="mt-5 space-y-5">
              {groupGuests.map((guest, index) => (
                <div
                  key={guest.id}
                  className="rounded-lg border border-stone-200 bg-white p-4"
                >
                  <div className="mb-4 flex items-center justify-between gap-4">
                    <h4 className="font-semibold text-stone-900">
                      Teilnehmer {index + 1}
                    </h4>

                    {groupGuests.length > 1 ? (
                      <button
                        type="button"
                        onClick={() => removeGroupGuest(guest.id)}
                        className="text-sm font-medium text-red-700 hover:text-red-900"
                      >
                        Entfernen
                      </button>
                    ) : null}
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <label className="block text-sm font-medium text-stone-700">
                        Vorname
                      </label>
                      <input
                        type="text"
                        value={guest.firstName}
                        onChange={(event) =>
                          updateGroupGuest(
                            guest.id,
                            "firstName",
                            event.target.value,
                          )
                        }
                        placeholder="Erika"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-stone-700">
                        Nachname
                      </label>
                      <input
                        type="text"
                        value={guest.lastName}
                        onChange={(event) =>
                          updateGroupGuest(
                            guest.id,
                            "lastName",
                            event.target.value,
                          )
                        }
                        placeholder="Musterfrau"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-stone-700">
                        E-Mail
                      </label>
                      <input
                        type="email"
                        value={guest.email}
                        onChange={(event) =>
                          updateGroupGuest(
                            guest.id,
                            "email",
                            event.target.value,
                          )
                        }
                        placeholder="erika@example.com"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-stone-700">
                        Telefon
                      </label>
                      <input
                        type="tel"
                        value={guest.phone}
                        onChange={(event) =>
                          updateGroupGuest(
                            guest.id,
                            "phone",
                            event.target.value,
                          )
                        }
                        placeholder="+49 ..."
                        className={inputClass}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {errorMessage ? (
          <p className="whitespace-pre-line rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800">
            {errorMessage}
          </p>
        ) : null}

        {successMessage ? (
          <p className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-800">
            {successMessage}
          </p>
        ) : null}

        <button
          type="button"
          onClick={handlePrepareBooking}
          disabled={isSubmitting}
          className="rounded-lg bg-green-700 px-4 py-3 font-semibold text-white shadow-sm hover:bg-green-800 disabled:cursor-not-allowed disabled:bg-stone-300"
        >
          {isSubmitting
            ? "Buchungsanfrage wird gesendet..."
            : "Buchungsanfrage vorbereiten"}
        </button>
      </div>
    </form>
  );
}
