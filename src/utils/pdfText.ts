/**
 * Lightweight text normalisation for PDF export.
 * jsPDF's built-in fonts remain Latin-centric; this helper does not add Unicode fonts.
 * It only cleans whitespace, soft hyphens and common control characters so mixed
 * input does not produce empty or broken lines.
 */
export function normalisePdfText(value: string | undefined | null): string {
  if (!value) return "";
  return String(value)
    .replace(/\u00ad/g, "") // soft hyphen
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/\r\n?/g, "\n")
    .replace(/[ \t\f\v]+/g, " ")
    .replace(/ *\n */g, "\n")
    .trim();
}

export function hasNonLatinScript(value: string): boolean {
  // Rough heuristic: characters outside basic Latin + common punctuation.
  return /[^\u0000-\u024F\u1E00-\u1EFF\s\p{P}\p{N}]/u.test(value);
}
