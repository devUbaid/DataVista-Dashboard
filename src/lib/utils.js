import { MULTI_KEYS, METRIC_BOUNDS } from "@/lib/constants";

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
