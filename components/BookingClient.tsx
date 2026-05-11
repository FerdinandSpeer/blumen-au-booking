"use client";

import { useState } from "react";
import BookingCalendar from "./BookingCalendar";
import BookingForm from "./BookingForm";

export default function BookingClient() {
  const [startDate, setStartDate] = useState<string>("");
  const [endDate, setEndDate] = useState<string>("");

  function handleDateSelect(selectedStartDate: string, selectedEndDate: string) {
    setStartDate(selectedStartDate);
    setEndDate(selectedEndDate);
  }

  return (
    <div className="mt-8 space-y-6">
      <BookingCalendar onDateSelect={handleDateSelect} />

      <div className="rounded-xl bg-green-50 p-5 text-green-900">
        <h2 className="text-lg font-semibold">Ausgewählter Zeitraum</h2>

        {startDate && endDate ? (
          <p className="mt-2">
            Von <strong>{startDate}</strong> bis <strong>{endDate}</strong>
          </p>
        ) : (
          <p className="mt-2 text-green-800">
            Bitte markiere einen Zeitraum im Kalender.
          </p>
        )}
      </div>
      {startDate && endDate ? (
  <BookingForm startDate={startDate} endDate={endDate} />
) : null}
    </div>
  );
}