// Multi-select filter keys.
export const MULTI_KEYS = [
  "end_year",
  "topic",
  "sector",
  "region",
  "pestle",
  "source",
  "swot",
  "country",
  "city",
];

// Numeric metric slider bounds (derived from the dataset).
export const METRIC_BOUNDS = {
  intensity: [1, 96],
  likelihood: [1, 4],
  relevance: [1, 7],
};

// Human-readable labels for toast messages / UI.
export const FILTER_LABELS = {
  end_year: "End Year",
  topic: "Topics",
  sector: "Sector",
  region: "Region",
  pestle: "PEST",
  source: "Source",
  swot: "SWOT",
  country: "Country",
  city: "City",
};

// The sidebar categorical filter controls, in display order.
export const CATEGORICAL = [
  { key: "end_year", label: "End Year" },
  { key: "topic", label: "Topics" },
  { key: "sector", label: "Sector" },
  { key: "region", label: "Region" },
  { key: "pestle", label: "PEST (PESTLE)" },
  { key: "source", label: "Source" },
  { key: "swot", label: "SWOT", emptyNote: "SWOT is not present in the provided dataset." },
  { key: "country", label: "Country" },
  { key: "city", label: "City", emptyNote: "City is not present in the provided dataset." },
];
