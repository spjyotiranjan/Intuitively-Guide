const [format, ...occupiedTimes] = process.argv.slice(2);
const indiaOffset = 330 * 60 * 1000;
const longFormDays = new Set([0, 1, 3, 5]);

function parseTimestamp(value) {
  const instant = Date.parse(value);
  if (!/T.*(?:Z|[+-]\d{2}:\d{2})$/i.test(value) || !Number.isFinite(instant)) {
    throw new Error(`Use a timestamp with a UTC offset: ${value}`);
  }
  return instant;
}

function nextSlot(now, occupied) {
  // Shift the calendar to IST and use UTC date methods so the host timezone has no effect.
  const day = new Date(now + indiaOffset);
  day.setUTCHours(0, 0, 0, 0);
  for (;;) {
    const longFormDay = longFormDays.has(day.getUTCDay());
    const minutes = format === "long"
      ? (longFormDay ? [17 * 60] : [])
      : (longFormDay ? [12 * 60 + 30] : [12 * 60 + 30, 18 * 60]);
    for (const minute of minutes) {
      const local = day.getTime() + minute * 60 * 1000;
      const instant = local - indiaOffset;
      if (instant > now && !occupied.has(instant)) {
        return new Date(local).toISOString().slice(0, 19) + "+05:30";
      }
    }
    day.setUTCDate(day.getUTCDate() + 1);
  }
}

try {
  if (format !== "short" && format !== "long") {
    throw new Error("Usage: node scripts/next-slot.mjs <short|long> [occupied ISO timestamps...]");
  }
  const occupied = new Set(occupiedTimes.map(parseTimestamp));
  const now = process.env.SLOT_NOW ? parseTimestamp(process.env.SLOT_NOW) : Date.now();
  console.log(nextSlot(now, occupied));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
