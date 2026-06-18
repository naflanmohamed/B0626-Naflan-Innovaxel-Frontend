const STORAGE_KEY = "ledger.expenses.v1";

/** Generate a reasonably unique id without external deps */
export function generateId() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `exp_${Date.now()}_${Math.random().toString(16).slice(2)}`;
}

function isoOffset(daysAgo) {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  const offset = d.getTimezoneOffset();
  const local = new Date(d.getTime() - offset * 60 * 1000);
  return local.toISOString().slice(0, 10);
}

/** A small set of realistic sample entries shown on first launch */
function seedExpenses() {
  return [
    {
      id: generateId(),
      title: "Dinner with friends",
      amount: 2200,
      category: "food",
      date: isoOffset(1),
      notes: "Birthday celebration at the new ramen place",
      createdAt: Date.now() - 1000 * 6,
    },
    {
      id: generateId(),
      title: "Monthly electricity bill",
      amount: 8450,
      category: "utilities",
      date: isoOffset(3),
      notes: "",
      createdAt: Date.now() - 1000 * 5,
    },
    {
      id: generateId(),
      title: "Ride to the airport",
      amount: 1350,
      category: "transport",
      date: isoOffset(4),
      notes: "Cab fare, including toll",
      createdAt: Date.now() - 1000 * 4,
    },
    {
      id: generateId(),
      title: "Grocery run",
      amount: 6720,
      category: "food",
      date: isoOffset(6),
      notes: "Weekly groceries from the supermarket",
      createdAt: Date.now() - 1000 * 3,
    },
    {
      id: generateId(),
      title: "Movie night",
      amount: 1800,
      category: "entertainment",
      date: isoOffset(8),
      notes: "Two tickets + popcorn",
      createdAt: Date.now() - 1000 * 2,
    },
    {
      id: generateId(),
      title: "New running shoes",
      amount: 5600,
      category: "shopping",
      date: isoOffset(12),
      notes: "",
      createdAt: Date.now() - 1000 * 1,
    },
  ];
}

/** Load expenses from localStorage. Seeds demo data on first run. */
export function loadExpenses() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) {
      const seeded = seedExpenses();
      saveExpenses(seeded);
      return seeded;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch (err) {
    console.error("Failed to load expenses from storage", err);
    return [];
  }
}

/** Persist the full expenses array to localStorage. */
export function saveExpenses(expenses) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
  } catch (err) {
    console.error("Failed to save expenses to storage", err);
  }
}
