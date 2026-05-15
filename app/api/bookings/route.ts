import {
  createBooking,
  listBookings,
  updateBookingStatus,
  type BookingGuest,
  type BookingRequest,
  type BookingStatus,
  type BookingType,
} from "@/lib/bookings";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const datePattern = /^\d{4}-\d{2}-\d{2}$/;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function readString(
  data: Record<string, unknown>,
  key: string,
  errors: string[],
): string {
  const value = data[key];

  if (typeof value !== "string") {
    errors.push(`${key} muss ein Text sein.`);
    return "";
  }

  return value.trim();
}

function readOptionalString(
  data: Record<string, unknown>,
  key: string,
  errors: string[],
): string | undefined {
  const value = data[key];

  if (value === undefined || value === null) {
    return undefined;
  }

  if (typeof value !== "string") {
    errors.push(`${key} muss ein Text sein.`);
    return undefined;
  }

  const trimmedValue = value.trim();

  return trimmedValue || undefined;
}

function parseBooking(data: unknown) {
  const errors: string[] = [];

  if (!isRecord(data)) {
    return {
      booking: null,
      errors: ["Die Anfrage muss ein JSON-Objekt enthalten."],
    };
  }

  const startDate = readString(data, "startDate", errors);
  const endDate = readString(data, "endDate", errors);
  const bookingType = readString(data, "bookingType", errors);
  const mainGuestName = readString(data, "mainGuestName", errors);
  const mainGuestEmail = readString(data, "mainGuestEmail", errors);
  const mainGuestPhone = readOptionalString(data, "mainGuestPhone", errors);
  const message = readOptionalString(data, "message", errors);
  const numberOfGuests = data.numberOfGuests;
  const guests = data.guests ?? [];

  if (!datePattern.test(startDate)) {
    errors.push("startDate muss im Format YYYY-MM-DD angegeben werden.");
  }

  if (!datePattern.test(endDate)) {
    errors.push("endDate muss im Format YYYY-MM-DD angegeben werden.");
  }

  if (
    datePattern.test(startDate) &&
    datePattern.test(endDate) &&
    startDate >= endDate
  ) {
    errors.push("endDate muss nach startDate liegen.");
  }

  if (bookingType !== "single" && bookingType !== "group") {
    errors.push("bookingType muss single oder group sein.");
  }

  if (!mainGuestName) {
    errors.push("mainGuestName ist erforderlich.");
  }

  if (!emailPattern.test(mainGuestEmail)) {
    errors.push("mainGuestEmail muss eine gültige E-Mail-Adresse sein.");
  }

  if (typeof numberOfGuests !== "number" || !Number.isInteger(numberOfGuests)) {
    errors.push("numberOfGuests muss eine ganze Zahl sein.");
  } else if (numberOfGuests < 1) {
    errors.push("numberOfGuests muss mindestens 1 sein.");
  }

  if (!Array.isArray(guests)) {
    errors.push("guests muss eine Liste sein.");
  }

  const cleanedGuests: BookingGuest[] = Array.isArray(guests)
    ? guests.map((guest, index) => {
        if (!isRecord(guest)) {
          errors.push(`guests[${index}] muss ein Objekt sein.`);
          return {
            firstName: "",
            lastName: "",
          };
        }

        return {
          firstName: readString(guest, "firstName", errors),
          lastName: readString(guest, "lastName", errors),
          email: readOptionalString(guest, "email", errors),
          phone: readOptionalString(guest, "phone", errors),
        };
      })
    : [];

  if (bookingType === "single" && cleanedGuests.length > 0) {
    errors.push("Einzelbuchungen dürfen keine zusätzlichen Gäste enthalten.");
  }

  if (bookingType === "group" && cleanedGuests.length === 0) {
    errors.push("Gruppenbuchungen benötigen mindestens einen zusätzlichen Gast.");
  }

  cleanedGuests.forEach((guest, index) => {
    if (!guest.firstName) {
      errors.push(`guests[${index}].firstName ist erforderlich.`);
    }

    if (!guest.lastName) {
      errors.push(`guests[${index}].lastName ist erforderlich.`);
    }

    if (guest.email && !emailPattern.test(guest.email)) {
      errors.push(`guests[${index}].email muss gültig sein.`);
    }
  });

  if (errors.length > 0) {
    return { booking: null, errors };
  }

  const booking: BookingRequest = {
    startDate,
    endDate,
    bookingType: bookingType as BookingType,
    mainGuestName,
    mainGuestEmail,
    mainGuestPhone,
    numberOfGuests: numberOfGuests as number,
    message,
    guests: cleanedGuests,
  };

  return { booking, errors };
}

export async function GET() {
  return Response.json({
    ok: true,
    bookings: listBookings(),
  });
}

export async function POST(request: Request) {
  let data: unknown;

  try {
    data = await request.json();
  } catch {
    return Response.json(
      { ok: false, errors: ["Die Anfrage enthält kein gültiges JSON."] },
      { status: 400 },
    );
  }

  const { booking, errors } = parseBooking(data);

  if (!booking) {
    return Response.json({ ok: false, errors }, { status: 400 });
  }

  const storedBooking = createBooking(booking);

  console.log("Neue Buchungsanfrage:", storedBooking);

  return Response.json({
    ok: true,
    booking: storedBooking,
    message: "Buchungsanfrage wurde serverseitig entgegengenommen.",
  });
}

export async function PATCH(request: Request) {
  let data: unknown;

  try {
    data = await request.json();
  } catch {
    return Response.json(
      { ok: false, errors: ["Die Anfrage enthält kein gültiges JSON."] },
      { status: 400 },
    );
  }

  if (!isRecord(data)) {
    return Response.json(
      { ok: false, errors: ["Die Anfrage muss ein JSON-Objekt enthalten."] },
      { status: 400 },
    );
  }

  const bookingId = readString(data, "id", []);
  const nextStatus = readString(data, "status", []) as BookingStatus;

  if (!bookingId) {
    return Response.json(
      { ok: false, errors: ["id ist erforderlich."] },
      { status: 400 },
    );
  }

  if (
    nextStatus !== "pending" &&
    nextStatus !== "confirmed" &&
    nextStatus !== "rejected"
  ) {
    return Response.json(
      {
        ok: false,
        errors: ["status muss pending, confirmed oder rejected sein."],
      },
      { status: 400 },
    );
  }

  const updatedBooking = updateBookingStatus(bookingId, nextStatus);

  if (!updatedBooking) {
    return Response.json(
      { ok: false, errors: ["Buchung wurde nicht gefunden."] },
      { status: 404 },
    );
  }

  return Response.json({
    ok: true,
    booking: updatedBooking,
  });
}
