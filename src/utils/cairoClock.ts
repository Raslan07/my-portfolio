export interface CairoClockSnapshot {
  time: string;
  zone: string;
  offset: string;
  formatted: string;
}

const timeFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Africa/Cairo",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

const zoneFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: "Africa/Cairo",
  timeZoneName: "short",
});

const offsetFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Africa/Cairo",
  timeZoneName: "shortOffset",
});

function extractPart(
  formatter: Intl.DateTimeFormat,
  date: Date,
  type: Intl.DateTimeFormatPartTypes,
): string {
  return formatter.formatToParts(date).find((part) => part.type === type)?.value ?? "";
}

export function getCairoClock(now: Date = new Date()): CairoClockSnapshot {
  const time = timeFormatter.format(now);
  const rawZone = extractPart(zoneFormatter, now, "timeZoneName");
  const rawOffset = extractPart(offsetFormatter, now, "timeZoneName");

  const offset = rawOffset.replace(/^GMT/, "UTC") || "UTC+2";
  // en-US returns "EET" or "EEST" or "GMT+2"/"GMT+3" depending on ICU data
  const zone =
    rawZone === "EET" || rawZone === "EEST"
      ? rawZone
      : offset === "UTC+3"
        ? "EEST"
        : "EET";

  return {
    time,
    zone,
    offset,
    formatted: `${time} ${zone} ${offset}`,
  };
}

export function formatRelativeTime(isoDate: string, nowMs: number = Date.now()): string {
  const diffSec = Math.max(0, Math.floor((nowMs - new Date(isoDate).getTime()) / 1000));
  if (diffSec < 60) return "just now";
  const mins = Math.floor(diffSec / 60);
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  return `${months}mo ago`;
}
