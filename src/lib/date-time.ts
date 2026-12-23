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

export function formatSlotRange(start: string) {
  const hour = (Number(start.slice(0, 2)) + 1) % 24;
  return start + " – " + String(hour).padStart(2, "0") + start.slice(2);
}
