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
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(360px,0.85fr)] lg:items-start">
      <div className="space-y-4">
        <div className="rounded-lg border border-stone-200 bg-white p-4 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-green-700">Kalender</p>
              <h2 className="mt-1 text-2xl font-semibold text-stone-950">
                Freien Zeitraum markieren
              </h2>
            </div>

            <div className="flex gap-2 text-xs font-medium text-stone-600">
              <span className="rounded-full bg-blue-50 px-3 py-1 text-blue-700">
                Belegt
              </span>
              <span className="rounded-full bg-amber-50 px-3 py-1 text-amber-700">
                Angefragt
              </span>
            </div>
          </div>
        </div>

        <BookingCalendar onDateSelect={handleDateSelect} />
      </div>

      <aside className="space-y-4 lg:sticky lg:top-6">
        <div className="rounded-lg border border-stone-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-semibold text-green-700">
            Ausgewählter Zeitraum
          </p>

          {startDate && endDate ? (
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-lg bg-stone-50 p-3">
                <p className="text-xs font-medium text-stone-500">Anreise</p>
                <p className="mt-1 font-semibold text-stone-950">
                  {startDate}
                </p>
              </div>
              <div className="rounded-lg bg-stone-50 p-3">
                <p className="text-xs font-medium text-stone-500">Abreise</p>
                <p className="mt-1 font-semibold text-stone-950">{endDate}</p>
              </div>
            </div>
          ) : (
            <p className="mt-3 text-sm leading-6 text-stone-600">
              Markiere Start- und Enddatum im Kalender.
            </p>
          )}
        </div>

      {startDate && endDate ? (
          <BookingForm startDate={startDate} endDate={endDate} />
        ) : null}
      </aside>
    </div>
  );
}
