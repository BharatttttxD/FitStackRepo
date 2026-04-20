import { useMemo } from "react";

/**
 * Groups a flat array of diary entries by date (YYYY-MM-DD).
 * Returns an array of { date, label, entries } sorted newest first.
 */
export default function useGroupedEntries(entries) {
  return useMemo(() => {
    const map = {};

    entries.forEach((entry) => {
      const key = entry.date?.slice(0, 10) ?? "unknown";
      if (!map[key]) map[key] = [];
      map[key].push(entry);
    });

    return Object.entries(map)
      .sort(([a], [b]) => (a < b ? 1 : -1))   // newest first
      .map(([date, items]) => ({
        date,
        label:   formatDateLabel(date),
        entries: items,
      }));
  }, [entries]);
}

function formatDateLabel(dateStr) {
  if (dateStr === "unknown") return "Unknown Date";
  const d         = new Date(dateStr + "T00:00:00");
  const today     = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);

  const fmt = (dt) => dt.toDateString();
  if (fmt(d) === fmt(today))     return "Today";
  if (fmt(d) === fmt(yesterday)) return "Yesterday";

  return d.toLocaleDateString("en-IN", {
    weekday: "long", day: "numeric", month: "long", year: "numeric",
  });
}
