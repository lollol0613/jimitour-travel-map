"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type CalendarEvent = {
  id: string;
  name: string;
  category: string | null;
  start_date: string;
  end_date: string | null;
};

type EventCalendarProps = {
  events: CalendarEvent[];
};

function getEventColor(category: string | null) {
  const value = category?.toLowerCase() ?? "";

  if (value.includes("festival")) {
    return "bg-red-100 text-red-700 border-red-200";
  }

  if (value.includes("marathon")) {
    return "bg-green-100 text-green-700 border-green-200";
  }

  if (value.includes("parade")) {
    return "bg-purple-100 text-purple-700 border-purple-200";
  }

  return "bg-blue-100 text-blue-700 border-blue-200";
}

function formatDateKey(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export default function EventCalendar({ events }: EventCalendarProps) {
  const today = new Date();

  const [currentMonth, setCurrentMonth] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1),
  );

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  const calendarDays = useMemo(() => {
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);

    const start = new Date(firstDay);
    start.setDate(firstDay.getDate() - firstDay.getDay());

    const end = new Date(lastDay);
    end.setDate(lastDay.getDate() + (6 - lastDay.getDay()));

    const days: Date[] = [];

    const cursor = new Date(start);

    while (cursor <= end) {
      days.push(new Date(cursor));
      cursor.setDate(cursor.getDate() + 1);
    }

    return days;
  }, [year, month]);

  function previousMonth() {
    setCurrentMonth(new Date(year, month - 1, 1));
  }

  function nextMonth() {
    setCurrentMonth(new Date(year, month + 1, 1));
  }

  function goToday() {
    setCurrentMonth(new Date(today.getFullYear(), today.getMonth(), 1));
  }

  return (
    <div className="rounded-xl border border-zinc-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-zinc-200 p-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={goToday}
            className="rounded-md border border-zinc-300 px-3 py-1.5 text-sm font-medium hover:bg-zinc-50"
          >
            오늘
          </button>

          <button
            type="button"
            onClick={previousMonth}
            className="rounded-md px-2 py-1.5 text-lg hover:bg-zinc-100"
          >
            ←
          </button>

          <button
            type="button"
            onClick={nextMonth}
            className="rounded-md px-2 py-1.5 text-lg hover:bg-zinc-100"
          >
            →
          </button>
        </div>

        <h2 className="text-lg font-semibold">
          {year}년 {month + 1}월
        </h2>
      </div>

      <div className="grid grid-cols-7 border-b border-zinc-200 bg-zinc-50 text-center text-xs font-medium text-zinc-500">
        <div className="py-2 text-red-500">SUN</div>
        <div className="py-2">MON</div>
        <div className="py-2">TUE</div>
        <div className="py-2">WED</div>
        <div className="py-2">THU</div>
        <div className="py-2">FRI</div>
        <div className="py-2 text-blue-500">SAT</div>
      </div>

      <div className="grid grid-cols-7">
        {calendarDays.map((date) => {
          const dateKey = formatDateKey(date);

          const isCurrentMonth = date.getMonth() === month;

          const isToday = dateKey === formatDateKey(today);

          const eventsForDay = events.filter((event) => {
            const start = event.start_date;
            const end = event.end_date ?? event.start_date;

            return dateKey >= start && dateKey <= end;
          });

          return (
            <div
              key={dateKey}
              className={`min-h-[120px] border-b border-r border-zinc-100 p-2 ${
                !isCurrentMonth ? "bg-zinc-50" : "bg-white"
              }`}
            >
              <div
                className={`mb-2 flex h-7 w-7 items-center justify-center rounded-full text-sm ${
                  isToday
                    ? "bg-blue-600 font-semibold text-white"
                    : isCurrentMonth
                      ? "text-zinc-800"
                      : "text-zinc-400"
                }`}
              >
                {date.getDate()}
              </div>

              <div className="space-y-1">
                {eventsForDay.map((event) => (
                  <Link
                    key={event.id}
                    href={`/events/${event.id}`}
                    className={`block truncate rounded-md border px-2 py-1 text-xs font-medium hover:opacity-80 ${getEventColor(
                      event.category,
                    )}`}
                    title={event.name}
                  >
                    {event.name}
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
