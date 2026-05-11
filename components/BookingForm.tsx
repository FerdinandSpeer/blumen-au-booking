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

  function handlePrepareBooking() {
    // Sicherheitsprüfung: Ohne Zeitraum soll keine Anfrage vorbereitet werden.
    if (!startDate || !endDate) {
      alert("Bitte wähle zuerst einen Buchungszeitraum aus.");
      return;
    }

    // Pflichtfeld: Name des Hauptgastes.
    if (!mainGuestName.trim()) {
      alert("Bitte gib den Namen des Hauptgastes ein.");
      return;
    }

    // Pflichtfeld: E-Mail-Adresse.
    if (!mainGuestEmail.trim()) {
      alert("Bitte gib eine E-Mail-Adresse ein.");
      return;
    }

    // Einfache E-Mail-Prüfung.
    // Später ersetzen wir das durch eine bessere Validierung mit Zod.
    if (!mainGuestEmail.includes("@")) {
      alert("Bitte gib eine gültige E-Mail-Adresse ein.");
      return;
    }

    // Personenanzahl von Text in Zahl umwandeln.
    const guestsAsNumber = Number(numberOfGuests);

    // Personenanzahl muss mindestens 1 sein.
    if (!guestsAsNumber || guestsAsNumber < 1) {
      alert("Bitte gib eine gültige Personenanzahl ein.");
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
    alert("Die Buchungsdaten sind vollständig und wurden testweise vorbereitet.");
  }

  return (
    <form className="rounded-xl border border-stone-200 bg-white p-5">
      <h2 className="text-xl font-semibold text-stone-900">
        Buchungsdaten eintragen
      </h2>

      <p className="mt-2 text-sm text-stone-600">
        Der ausgewählte Zeitraum wird später zusammen mit den Gästedaten
        übermittelt.
      </p>

      <div className="mt-6 grid gap-4">
        <div>
          <label className="block text-sm font-medium text-stone-700">
            Anreise
          </label>
          <input
            type="text"
            value={startDate}
            readOnly
            className="mt-1 w-full rounded-lg border border-stone-300 bg-stone-100 px-3 py-2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-stone-700">
            Abreise
          </label>
          <input
            type="text"
            value={endDate}
            readOnly
            className="mt-1 w-full rounded-lg border border-stone-300 bg-stone-100 px-3 py-2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-stone-700">
            Buchungstyp
          </label>
          <select
            value={bookingType}
            onChange={(event) =>
              setBookingType(event.target.value as BookingType)
            }
            className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2"
          >
            <option value="single">Einzelperson</option>
            <option value="group">Gruppe</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-stone-700">
            Name des Hauptgastes
          </label>
          <input
            type="text"
            value={mainGuestName}
            onChange={(event) => setMainGuestName(event.target.value)}
            placeholder="Max Mustermann"
            className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-stone-700">
            E-Mail-Adresse
          </label>
          <input
            type="email"
            value={mainGuestEmail}
            onChange={(event) => setMainGuestEmail(event.target.value)}
            placeholder="max@example.com"
            className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-stone-700">
            Telefonnummer
          </label>
          <input
            type="tel"
            value={mainGuestPhone}
            onChange={(event) => setMainGuestPhone(event.target.value)}
            placeholder="+49 ..."
            className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-stone-700">
            Anzahl Personen
          </label>
          <input
            type="number"
            min="1"
            value={numberOfGuests}
            onChange={(event) => setNumberOfGuests(event.target.value)}
            className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-stone-700">
            Bemerkung
          </label>
          <textarea
            rows={4}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Besondere Wünsche, Fragen oder Hinweise..."
            className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2"
          />
        </div>

        {bookingType === "group" ? (
          <div className="rounded-xl border border-green-200 bg-green-50 p-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold text-green-900">
                  Teilnehmerdaten
                </h3>

                <p className="mt-1 text-sm text-green-800">
                  Erfasse hier die weiteren Personen der Gruppe.
                </p>
              </div>

              <button
                type="button"
                onClick={addGroupGuest}
                className="rounded-lg bg-white px-3 py-2 text-sm font-semibold text-green-800 ring-1 ring-green-300 hover:bg-green-100"
              >
                + Teilnehmer
              </button>
            </div>

            <div className="mt-5 space-y-5">
              {groupGuests.map((guest, index) => (
                <div
                  key={guest.id}
                  className="rounded-xl border border-green-200 bg-white p-4"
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
                        className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2"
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
                        className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2"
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
                        className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2"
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
                        className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        <button
          type="button"
          onClick={handlePrepareBooking}
          className="rounded-lg bg-green-700 px-4 py-3 font-semibold text-white hover:bg-green-800"
        >
          Buchungsanfrage vorbereiten
        </button>
      </div>
    </form>
  );
}