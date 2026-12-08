import type { Credential } from "./model";

// Calendar files are generated locally. Imported calendars may send reminders
// according to the user's calendar app settings; MedCV sends no notifications.
const escapeText = (value: string) =>
  value.replace(/\\/g, "\\\\").replace(/\r\n|\r|\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\\;");

function validDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value + "T00:00:00Z");
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

// RFC 5545: fold at 75 UTF-8 octets, without breaking a code point.
function fold(line: string) {
  const encoder = new TextEncoder();
  let current = "", size = 0;
  const parts: string[] = [];
  for (const char of line) {
    const bytes = encoder.encode(char).length;
    if (size + bytes > 75) {
      parts.push(current);
      current = " ";
      size = 1;
    }
    current += char;
    size += bytes;
  }
  parts.push(current);
  return parts.join("\r\n");
}

export function credentialCalendar(credentials: Credential[], now = new Date()): string {
  const stamp = now.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//MedCV//Credential Reminders//EN", "CALSCALE:GREGORIAN"];
  const seen = new Set<string>();
  for (const credential of credentials) {
    if (!validDate(credential.expiry) || !credential.name.trim() || seen.has(credential.id)) continue;
    seen.add(credential.id);
    const uid = encodeURIComponent(credential.id) + "@medcv.local";
    lines.push("BEGIN:VEVENT", "UID:" + uid, "DTSTAMP:" + stamp,
      "DTSTART;VALUE=DATE:" + credential.expiry.replace(/-/g, ""),
      "SUMMARY:" + escapeText("Renew: " + credential.name),
      "TRANSP:TRANSPARENT",
      "DESCRIPTION:Verify renewal requirements with your registering authority.",
      ...[30, 7, 1].flatMap(days => ["BEGIN:VALARM", "ACTION:DISPLAY", "TRIGGER:-P" + days + "D", "DESCRIPTION:Credential renewal reminder", "END:VALARM"]),
      "END:VEVENT");
  }
  lines.push("END:VCALENDAR");
  return lines.map(fold).join("\r\n") + "\r\n";
}
