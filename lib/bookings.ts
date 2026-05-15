export type BookingStatus = "pending" | "confirmed" | "rejected";
export type BookingType = "single" | "group";

export type BookingGuest = {
  firstName: string;
  lastName: string;
  email?: string;
  phone?: string;
};

export type BookingRequest = {
  startDate: string;
  endDate: string;
  bookingType: BookingType;
  mainGuestName: string;
  mainGuestEmail: string;
  mainGuestPhone?: string;
  numberOfGuests: number;
  message?: string;
  guests: BookingGuest[];
};

export type StoredBooking = BookingRequest & {
  id: string;
  status: BookingStatus;
  createdAt: string;
};

declare global {
  var blumenAuBookings: StoredBooking[] | undefined;
}

const seedBookings: StoredBooking[] = [
  {
    id: "booking-001",
    startDate: "2026-07-10",
    endDate: "2026-07-15",
    status: "pending",
    mainGuestName: "Max Mustermann",
    mainGuestEmail: "max@example.com",
    numberOfGuests: 1,
    bookingType: "single",
    guests: [],
    createdAt: "2026-05-15T09:00:00.000Z",
  },
  {
    id: "booking-002",
    startDate: "2026-08-03",
    endDate: "2026-08-06",
    status: "confirmed",
    mainGuestName: "Erika Musterfrau",
    mainGuestEmail: "erika@example.com",
    numberOfGuests: 4,
    bookingType: "group",
    guests: [
      {
        firstName: "Lena",
        lastName: "Beispiel",
        email: "lena@example.com",
        phone: "+49 111 222",
      },
      {
        firstName: "Jonas",
        lastName: "Beispiel",
        email: "jonas@example.com",
      },
      {
        firstName: "Mila",
        lastName: "Beispiel",
      },
    ],
    createdAt: "2026-05-15T09:10:00.000Z",
  },
  {
    id: "booking-003",
    startDate: "2026-09-12",
    endDate: "2026-09-19",
    status: "rejected",
    mainGuestName: "Sofia Sommer",
    mainGuestEmail: "sofia@example.com",
    numberOfGuests: 2,
    bookingType: "single",
    guests: [],
    createdAt: "2026-05-15T09:20:00.000Z",
  },
];

function getBookingStore() {
  // Dieser Speicher ist nur fuer den Lernschritt gedacht.
  // Nach einem Server-Neustart sind neue Testbuchungen wieder weg.
  globalThis.blumenAuBookings ??= [...seedBookings];

  return globalThis.blumenAuBookings;
}

export function listBookings() {
  return getBookingStore();
}

export function createBooking(booking: BookingRequest) {
  const storedBooking: StoredBooking = {
    ...booking,
    id: `booking-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    status: "pending",
    createdAt: new Date().toISOString(),
  };

  getBookingStore().unshift(storedBooking);

  return storedBooking;
}

export function updateBookingStatus(
  bookingId: string,
  nextStatus: BookingStatus,
) {
  const bookings = getBookingStore();
  const bookingIndex = bookings.findIndex((booking) => booking.id === bookingId);

  if (bookingIndex === -1) {
    return null;
  }

  bookings[bookingIndex] = {
    ...bookings[bookingIndex],
    status: nextStatus,
  };

  return bookings[bookingIndex];
}
