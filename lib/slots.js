const zone = "America/Chicago";

const dayFormat = new Intl.DateTimeFormat("en-CA", { timeZone: zone });

/** The UTC moment of a wall-clock time (minutes after midnight) in our time zone. */
function zonedTime(date, minuteOfDay) {
  const [year, month, day] = date.split("-").map(Number);
  const guess = Date.UTC(year, month - 1, day, 0, minuteOfDay);
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      timeZone: zone,
      hourCycle: "h23",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    })
      .formatToParts(new Date(guess))
      .map((part) => [part.type, part.value]),
  );
  const shown = Date.UTC(+parts.year, parts.month - 1, +parts.day, +parts.hour, +parts.minute);
  return new Date(guess + (guess - shown));
}

/** Open call times on the next 3 working days, at least one hour from now. */
export function openSlots({ booking }, taken = [], now = new Date()) {
  const { openHour, closeHour, minutes, closedDates } = booking;
  const takenTimes = new Set(taken.map((time) => new Date(time).toISOString()));
  const earliest = now.getTime() + 60 * 60 * 1000;
  const slots = [];
  let openDays = 0;
  const [year, month, today] = dayFormat.format(now).split("-").map(Number);
  for (let ahead = 0; ahead < 20 && openDays < 3; ahead++) {
    const day = new Date(Date.UTC(year, month - 1, today + ahead));
    const date = day.toISOString().slice(0, 10);
    const weekend = [0, 6].includes(day.getUTCDay());
    if (weekend || closedDates.includes(date)) continue;
    const times = [];
    for (let at = 60 * openHour; at + minutes <= 60 * closeHour; at += minutes) {
      const time = zonedTime(date, at);
      if (time.getTime() >= earliest) times.push(time.toISOString());
    }
    if (times.length) openDays++;
    slots.push(...times.filter((time) => !takenTimes.has(time)));
  }
  return slots;
}
