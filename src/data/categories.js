// Central list of expense categories used across the form, filters and charts.
// Colors are plain hex values so they can be reused directly inside both
// Tailwind inline styles and Chart.js canvas datasets.

export const CATEGORIES = [
  { id: "food", label: "Food & Dining", color: "#d9764a" },
  { id: "transport", label: "Transport", color: "#4a7b9d" },
  { id: "utilities", label: "Utilities", color: "#d4a24e" },
  { id: "entertainment", label: "Entertainment", color: "#8e6c9b" },
  { id: "shopping", label: "Shopping", color: "#5e8c6a" },
  { id: "health", label: "Health", color: "#c0584f" },
  { id: "housing", label: "Housing & Rent", color: "#6f8faf" },
  { id: "education", label: "Education", color: "#b98d4b" },
  { id: "travel", label: "Travel", color: "#4f9c8a" },
  { id: "other", label: "Other", color: "#9a948a" },
];

export const CATEGORY_MAP = Object.fromEntries(CATEGORIES.map((c) => [c.id, c]));

export function getCategory(id) {
  return CATEGORY_MAP[id] || CATEGORY_MAP.other;
}
