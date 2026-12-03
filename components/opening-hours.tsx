"use client";

import { useSyncExternalStore } from "react";
import { OPENING_HOURS } from "@/lib/site";
import { Clock } from "./icons";

/** Minutes before closing time from which we show "Schließt bald". */
const CLOSING_SOON = 60;

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const fmt = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Berlin",
  weekday: "short",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

/** Current club time as "day index (Mo=0) * 1440 + minute of day" – a primitive, so the snapshot stays stable. */
function getSnapshot() {
  const parts = Object.fromEntries(
    fmt.formatToParts(new Date()).map((p) => [p.type, p.value]),
  );
  return (
    WEEKDAYS.indexOf(parts.weekday) * 1440 +
    Number(parts.hour) * 60 +
    Number(parts.minute)
  );
}

function subscribe(onChange: () => void) {
  const id = setInterval(onChange, 20_000);
  return () => clearInterval(id);
}

const time = (m: number) =>
  `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

type Status = { kind: "open" | "soon" | "closed"; label: string; hint: string };

function statusFor(day: number, minute: number): Status {
  const hours = OPENING_HOURS[day].hours;
  if (hours && minute >= hours[0] && minute < hours[1]) {
    const left = hours[1] - minute;
    return left <= CLOSING_SOON
      ? {
          kind: "soon",
          label: "Schließt bald",
          hint: `noch ${left} Min. · bis ${time(hours[1])} Uhr`,
        }
      : {
          kind: "open",
          label: "Gerade geöffnet",
          hint: `bis ${time(hours[1])} Uhr`,
        };
  }
  if (hours && minute < hours[0]) {
    return {
      kind: "closed",
      label: "Geschlossen",
      hint: `öffnet heute um ${time(hours[0])} Uhr`,
    };
  }
  // find next opening day
  for (let i = 1; i <= 7; i++) {
    const next = OPENING_HOURS[(day + i) % 7];
    if (next.hours) {
      return {
        kind: "closed",
        label: "Geschlossen",
        hint: `öffnet ${i === 1 ? "morgen" : next.day} um ${time(next.hours[0])} Uhr`,
      };
    }
  }
  return { kind: "closed", label: "Geschlossen", hint: "" };
}

const dot = {
  open: "bg-emerald-400",
  soon: "bg-amber-400",
  closed: "bg-red-400",
};

function StatusPill({ status, dark }: { status: Status; dark?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${
        dark ? "bg-white/10 text-white" : "bg-ink/5 text-ink"
      }`}
    >
      <span className="relative flex size-2">
        {status.kind !== "closed" && (
          <span
            className={`absolute inline-flex size-full animate-ping rounded-full opacity-75 ${dot[status.kind]}`}
          />
        )}
        <span
          className={`relative inline-flex size-2 rounded-full ${dot[status.kind]}`}
        />
      </span>
      {status.label}
    </span>
  );
}

export function OpeningHours() {
  // null on the server / first paint → no live status until the client knows the time.
  const now = useSyncExternalStore(subscribe, getSnapshot, () => null);
  const today = now === null ? -1 : Math.floor(now / 1440);
  const status = now === null ? null : statusFor(today, now % 1440);

  return (
    <div className="rounded-3xl bg-white p-8 sm:p-12 lg:col-span-2">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <span className="inline-flex items-center gap-2 text-brand">
            <Clock className="size-6" />
            <span className="text-sm font-semibold tracking-wide uppercase">
              Öffnungszeiten
            </span>
          </span>
          <h2 className="mt-4 text-4xl leading-tight font-medium tracking-tight">
            Täglich für dich da.
          </h2>
        </div>
        <p className="min-h-7 text-ink/60" aria-live="polite">
          {status && (
            <span className="flex flex-wrap items-center gap-3">
              <StatusPill status={status} />
              {status.hint}
            </span>
          )}
        </p>
      </div>

      <ul className="mt-10 grid gap-2 lg:grid-cols-7 lg:gap-3">
        {OPENING_HOURS.map((d, i) => {
          const isToday = i === today;
          return (
            <li
              key={d.day}
              aria-current={isToday ? "date" : undefined}
              className={`flex items-center justify-between gap-4 rounded-2xl px-5 py-4 lg:min-h-44 lg:flex-col lg:items-stretch lg:p-5 ${
                isToday ? "bg-ink text-white" : "bg-paper"
              }`}
            >
              <div className="flex items-center gap-3 lg:justify-between">
                <span className="font-semibold">
                  <span className="lg:hidden">{d.day}</span>
                  <span className="hidden lg:inline">{d.short}</span>
                </span>
                {isToday && (
                  <span className="text-xs font-semibold text-brand-light">
                    Heute
                  </span>
                )}
              </div>
              <div className="flex flex-col items-end gap-2 lg:items-start">
                <p
                  className={`font-semibold tabular-nums lg:text-lg ${d.hours ? "" : "opacity-40"}`}
                >
                  {d.hours
                    ? `${time(d.hours[0])} – ${time(d.hours[1])}`
                    : "Geschlossen"}
                </p>
                {isToday && status && (
                  <span className="inline-flex items-center gap-2 text-xs font-medium whitespace-nowrap text-white/80">
                    <span
                      className={`size-2 rounded-full ${dot[status.kind]}`}
                    />
                    {status.kind === "open" ? "Geöffnet" : status.label}
                  </span>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
