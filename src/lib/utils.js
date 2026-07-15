import {
  MULTI_KEYS,
  METRIC_BOUNDS,
  METRICS,
  CATEGORICAL,
  FILTER_LABELS,
} from "@/lib/constants";

/** Capitalize the first letter. */
export const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

/** Check if a metric range is active. */
export function isRangeActive(filters, m) {
  const [lo, hi] = filters[m] || METRIC_BOUNDS[m];
  const [bLo, bHi] = METRIC_BOUNDS[m];
  return lo > bLo || hi < bHi;
}

/** Build a list of active filter chips. */
export function buildFilterChips(filters, { includeSearch = false } = {}) {
  const chips = [];
  CATEGORICAL.forEach(({ key }) => {
    (filters[key] || []).forEach((v) =>
      chips.push({ key, label: FILTER_LABELS[key] || key, value: v })
    );
  });
  METRICS.forEach((m) => {
    if (isRangeActive(filters, m)) {
      const [lo, hi] = filters[m];
      chips.push({ key: m, label: cap(m), value: `${lo}–${hi}`, isRange: true });
    }
  });
  if (includeSearch && filters.q) {
    chips.push({ key: "q", label: "Search", value: filters.q });
  }
  return chips;
}
export function removeFilterChip(filters, chip, set) {
  if (chip.key === "q") set("q", "");
  else if (chip.isRange) set(chip.key, [...METRIC_BOUNDS[chip.key]]);
  else
    set(
      chip.key,
      (filters[chip.key] || []).filter((v) => String(v) !== String(chip.value))
    );
}

/** Fresh default filter state. */
export function initialFilters() {
  const f = {};
  MULTI_KEYS.forEach((k) => (f[k] = []));
  f.intensity = [...METRIC_BOUNDS.intensity];
  f.likelihood = [...METRIC_BOUNDS.likelihood];
  f.relevance = [...METRIC_BOUNDS.relevance];
  f.q = "";
  return f;
}

/** Convert filters object to api-filters object. */
export function toApiFilters(filters) {
  const out = {};
  MULTI_KEYS.forEach((k) => (out[k] = filters[k] || []));
  for (const m of ["intensity", "likelihood", "relevance"]) {
    const [lo, hi] = filters[m] || METRIC_BOUNDS[m];
    const [bLo, bHi] = METRIC_BOUNDS[m];
    if (lo > bLo || hi < bHi) out[m] = [lo, hi];
  }
  if (filters.q) out.q = filters.q;
  return out;
}

/** Convert filters object to api-params object. */
export function buildParams(filters = {}, extra = {}) {
  const params = new URLSearchParams();

  for (const key of MULTI_KEYS) {
    (filters[key] || []).forEach((v) => params.append(key, v));
  }
  for (const metric of ["intensity", "likelihood", "relevance"]) {
    const range = filters[metric];
    if (range) {
      if (range[0] != null) params.append(`${metric}_min`, range[0]);
      if (range[1] != null) params.append(`${metric}_max`, range[1]);
    }
  }
  if (filters.q && String(filters.q).trim()) params.append("q", filters.q.trim());

  for (const [k, v] of Object.entries(extra)) {
    if (v !== undefined && v !== null) params.append(k, v);
  }
  return params;
}
export function filtersToSearchParams(filters = {}) {
  const p = new URLSearchParams();
  MULTI_KEYS.forEach((k) => (filters[k] || []).forEach((v) => p.append(k, v)));
  for (const m of ["intensity", "likelihood", "relevance"]) {
    const [lo, hi] = filters[m] || METRIC_BOUNDS[m];
    const [bLo, bHi] = METRIC_BOUNDS[m];
    if (lo > bLo || hi < bHi) {
      p.set(`${m}_min`, lo);
      p.set(`${m}_max`, hi);
    }
  }
  if (filters.q) p.set("q", filters.q);
  return p;
}

export function searchParamsToFilters(sp) {
  const f = initialFilters();
  MULTI_KEYS.forEach((k) => {
    const vals = sp.getAll(k);
    if (vals.length) f[k] = vals;
  });
  for (const m of ["intensity", "likelihood", "relevance"]) {
    const lo = sp.get(`${m}_min`);
    const hi = sp.get(`${m}_max`);
    if (lo != null || hi != null) {
      const [bLo, bHi] = METRIC_BOUNDS[m];
      f[m] = [lo != null ? Number(lo) : bLo, hi != null ? Number(hi) : bHi];
    }
  }
  const q = sp.get("q");
  if (q) f.q = q;
  return f;
}

/** Count how many filters are actively narrowing the data. */
export function countActiveFilters(filters) {
  const cats = MULTI_KEYS.reduce(
    (n, k) => n + ((filters[k] || []).length ? 1 : 0),
    0
  );
  const ranges = ["intensity", "likelihood", "relevance"].reduce((n, m) => {
    const [lo, hi] = filters[m] || METRIC_BOUNDS[m];
    const [bLo, bHi] = METRIC_BOUNDS[m];
    return n + (lo > bLo || hi < bHi ? 1 : 0);
  }, 0);
  return cats + ranges;
}
