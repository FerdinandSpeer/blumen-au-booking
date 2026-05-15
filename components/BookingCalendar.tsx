"use client";

import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import type { DateSelectArg } from "@fullcalendar/core";

type BookingCalendarProps = {
  onDateSelect?: (startDate: string, endDate: string) => void;
};

export default function BookingCalendar({ onDateSelect }: BookingCalendarProps) {
  function handleDateSelect(selection: DateSelectArg) {
    const startDate = selection.startStr;
    const endDate = selection.endStr;

    if (onDateSelect) {
      onDateSelect(startDate, endDate);
    }
  }

  return (
    <div className="overflow-hidden rounded-lg border border-stone-200 bg-white p-4 shadow-sm">
      <FullCalendar
        plugins={[dayGridPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        selectable={true}
        select={handleDateSelect}
        height="auto"
        locale="de"
        buttonText={{
          today: "Heute",
          month: "Monat",
          week: "Woche",
          day: "Tag",
        }}
        events={[
          {
            title: "Belegt",
            start: "2026-07-10",
            end: "2026-07-15",
            color: "#2563eb",
          },
          {
            title: "Angefragt",
            start: "2026-08-03",
            end: "2026-08-06",
            color: "#d97706",
          },
        ]}
      />
    </div>
  );
}
