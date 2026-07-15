// -----------------------------------------------------------------------------
// Client-side export helpers (CSV download + generic file download).
// -----------------------------------------------------------------------------

const CSV_COLUMNS = [
  "title",
  "insight",
  "sector",
  "topic",
  "pestle",
  "swot",
  "region",
  "country",
  "city",
  "source",
  "intensity",
  "likelihood",
  "relevance",
  "start_year",
  "end_year",
  "url",
];

function esc(v) {
  if (v == null) return "";
  const s = String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

/** Convert an array of record objects to a CSV string. */
export function recordsToCsv(records) {
  const header = CSV_COLUMNS.join(",");
  const rows = records.map((r) => CSV_COLUMNS.map((c) => esc(r[c])).join(","));
  return [header, ...rows].join("\n");
}

/** Trigger a browser download of arbitrary text content. */
export function downloadFile(filename, content, type = "text/csv;charset=utf-8;") {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
