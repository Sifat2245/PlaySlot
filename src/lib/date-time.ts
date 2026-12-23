const dhakaClock = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Asia/Dhaka",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

export function getDhakaDateTime() {
  return dhakaClock.format(Date.now());
}

export function subscribeToClock(tick: () => void) {
  const timer = window.setInterval(tick, 30000);
  window.addEventListener("focus", tick);

  return () => {
    window.clearInterval(timer);
    window.removeEventListener("focus", tick);
  };
}

export function nextDay(date: string) {
  const day = new Date(date + "T00:00:00Z");
  day.setUTCDate(day.getUTCDate() + 1);

  return day.toISOString().slice(0, 10);
}

export function minutes(time: string) {
  return Number(time.slice(0, 2)) * 60 + Number(time.slice(3));
}

export function clockTime(value: number) {
  const hh = Math.floor(value / 60) % 24;

  return (
    String(hh).padStart(2, "0") + ":" + String(value % 60).padStart(2, "0")
  );
}

export function formatSlotRange(start: string, duration = 60) {
  return start + " – " + clockTime(minutes(start) + duration);
}

export function slotPrice(hourlyRate: number, duration = 60) {
  return Math.max(1, Math.round((hourlyRate * duration) / 60));
}

export function isDate(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value))
    return false;

  const date = new Date(value);

  return (
    Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value
  );
}
