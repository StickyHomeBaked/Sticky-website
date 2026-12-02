// DATES YOU CAN'T TAKE ORDERS FOR.
// Add one line per closed day or range, inside the square brackets, then save.
// Use YYYY-MM-DD (year-month-day). A single day is one date; a range is two
// dates joined by " to " (both days included). Keep the quotes and commas.
//
//   '2026-12-25',                       // just Christmas Day
//   '2026-12-24 to 2026-12-26',         // Christmas Eve to Boxing Day
//
export const CLOSED_DATES = [
  // '2026-12-25',
  '2026-12-12 to 2026-12-14',   // closed 12, 13 and 14 December 2026
];

// ---- helpers used by the website (no need to edit below) ----
const pad = (n) => String(n).padStart(2, '0');
const iso = (d) => `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;

export function expandClosedDates(list = CLOSED_DATES) {
  const out = new Set();
  for (const entry of list) {
    const m = /^\s*(\d{4}-\d{2}-\d{2})(?:\s+to\s+(\d{4}-\d{2}-\d{2}))?\s*$/.exec(String(entry));
    if (!m) continue;
    const start = new Date(`${m[1]}T00:00:00Z`);
    const end = new Date(`${m[2] || m[1]}T00:00:00Z`);
    if (Number.isNaN(start) || Number.isNaN(end) || end < start) continue;
    for (let d = start, i = 0; d <= end && i < 400; d = new Date(d.getTime() + 86400000), i++) out.add(iso(d));
  }
  return [...out].sort();
}

export const isClosedDate = (dateStr) => expandClosedDates().includes(dateStr);
