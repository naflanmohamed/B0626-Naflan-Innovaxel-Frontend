import { CATEGORIES } from "../data/categories";

export default function FilterBar({ filters, onChange, onClear, hasActiveFilters }) {
  function update(field, value) {
    onChange({ ...filters, [field]: value });
  }

  const fieldClasses =
    "w-full rounded-lg border border-line bg-paper px-3 py-2 text-sm text-ink transition focus:bg-surface focus:outline-none focus:ring-2 focus:ring-forest/40";

  return (
    <section className="rounded-xl border border-line bg-surface p-4 sm:p-5">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_auto]">
        <div>
          <label htmlFor="search" className="mb-1 block text-xs font-medium uppercase tracking-wide text-ink-soft">
            Search
          </label>
          <div className="relative">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              id="search"
              type="text"
              value={filters.search}
              onChange={(e) => update("search", e.target.value)}
              placeholder="Search title or notes"
              className={`${fieldClasses} pl-9`}
            />
          </div>
        </div>

        <div>
          <label htmlFor="filter-category" className="mb-1 block text-xs font-medium uppercase tracking-wide text-ink-soft">
            Category
          </label>
          <select
            id="filter-category"
            value={filters.category}
            onChange={(e) => update("category", e.target.value)}
            className={`${fieldClasses} cursor-pointer`}
          >
            <option value="all">All categories</option>
            {CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="filter-from" className="mb-1 block text-xs font-medium uppercase tracking-wide text-ink-soft">
            From
          </label>
          <input
            id="filter-from"
            type="date"
            value={filters.from}
            max={filters.to || undefined}
            onChange={(e) => update("from", e.target.value)}
            className={`${fieldClasses} cursor-pointer`}
          />
        </div>

        <div>
          <label htmlFor="filter-to" className="mb-1 block text-xs font-medium uppercase tracking-wide text-ink-soft">
            To
          </label>
          <input
            id="filter-to"
            type="date"
            value={filters.to}
            min={filters.from || undefined}
            onChange={(e) => update("to", e.target.value)}
            className={`${fieldClasses} cursor-pointer`}
          />
        </div>

        <div className="flex items-end">
          <button
            type="button"
            onClick={onClear}
            disabled={!hasActiveFilters}
            className="w-full rounded-lg border border-line bg-paper px-3 py-2 text-sm font-medium text-ink-soft transition hover:bg-paper-dark hover:text-ink disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto cursor-pointer"
          >
            Clear
          </button>
        </div>
      </div>
    </section>
  );
}
