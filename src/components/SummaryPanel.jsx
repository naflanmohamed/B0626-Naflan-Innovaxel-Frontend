import { useMemo, useState } from "react";
import { Doughnut, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
} from "chart.js";
import { CATEGORIES } from "../data/categories";
import { formatCurrency } from "../utils/format";

ChartJS.register(ArcElement, BarElement, CategoryScale, LinearScale, Tooltip);

export default function SummaryPanel({ expenses, isFiltered }) {
  const [chartType, setChartType] = useState("donut");

  const { total, breakdown } = useMemo(() => {
    const totals = new Map();
    let sum = 0;
    for (const exp of expenses) {
      sum += exp.amount;
      totals.set(exp.category, (totals.get(exp.category) || 0) + exp.amount);
    }
    const rows = CATEGORIES.map((cat) => ({
      ...cat,
      amount: totals.get(cat.id) || 0,
    }))
      .filter((row) => row.amount > 0)
      .sort((a, b) => b.amount - a.amount);

    return { total: sum, breakdown: rows };
  }, [expenses]);

  const hasData = breakdown.length > 0;

  const chartData = {
    labels: breakdown.map((b) => b.label),
    datasets: [
      {
        data: breakdown.map((b) => b.amount),
        backgroundColor: breakdown.map((b) => b.color),
        borderColor: "#fffdf8",
        borderWidth: chartType === "donut" ? 2 : 0,
        borderRadius: chartType === "bar" ? 4 : 0,
        hoverOffset: chartType === "donut" ? 6 : 0,
      },
    ],
  };

  const tooltipFormatter = {
    callbacks: {
      label: (ctx) => {
        const value = ctx.parsed?.r ?? ctx.parsed?.x ?? ctx.parsed?.y ?? ctx.raw;
        const pct = total > 0 ? ((value / total) * 100).toFixed(1) : "0.0";
        return `${formatCurrency(value)}  (${pct}%)`;
      },
    },
  };

  const donutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "68%",
    plugins: {
      legend: { display: false },
      tooltip: tooltipFormatter,
    },
  };

  const barOptions = {
    indexAxis: "y",
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: tooltipFormatter,
    },
    scales: {
      x: {
        grid: { color: "#ece4d4" },
        ticks: {
          color: "#6b6258",
          font: { family: "Work Sans", size: 11 },
          callback: (value) => formatCurrency(value),
        },
      },
      y: {
        grid: { display: false },
        ticks: { color: "#232821", font: { family: "Work Sans", size: 12 } },
      },
    },
  };

  return (
    <section className="grid grid-cols-1 gap-4 lg:grid-cols-5">
      {/* Total card */}
      <div className="flex flex-col justify-between rounded-xl border border-line bg-surface p-5 sm:p-6 lg:col-span-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-soft">
            Total Spent
          </p>
          <p className="ledger-amount mt-3 text-4xl font-semibold text-ink sm:text-5xl">
            {formatCurrency(total)}
          </p>
        </div>
        <div className="double-rule mt-6 flex items-center justify-between text-sm text-ink-soft">
          <span>
            {expenses.length} {expenses.length === 1 ? "entry" : "entries"}
            {isFiltered ? " (filtered)" : ""}
          </span>
          <span className="font-display italic">Balance the books</span>
        </div>
      </div>

      {/* Breakdown card */}
      <div className="rounded-xl border border-line bg-surface p-5 sm:p-6 lg:col-span-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-soft">
            Spending by Category
          </p>
          {hasData && (
            <div className="flex rounded-full border border-line bg-paper p-0.5 text-xs font-medium">
              <button
                type="button"
                onClick={() => setChartType("donut")}
                className={`rounded-full px-3 py-1 transition cursor-pointer ${
                  chartType === "donut"
                    ? "bg-forest text-paper"
                    : "text-ink-soft hover:text-ink"
                }`}
              >
                Donut
              </button>
              <button
                type="button"
                onClick={() => setChartType("bar")}
                className={`rounded-full px-3 py-1 transition cursor-pointer ${
                  chartType === "bar"
                    ? "bg-forest text-paper"
                    : "text-ink-soft hover:text-ink"
                }`}
              >
                Bar
              </button>
            </div>
          )}
        </div>

        {!hasData ? (
          <div className="flex h-48 flex-col items-center justify-center gap-2 text-center text-sm text-ink-soft">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-9 w-9 text-line"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v5l3 3" />
            </svg>
            <p>No expenses to summarize yet.</p>
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 sm:items-center">
            <div className="h-52 sm:h-56">
              {chartType === "donut" ? (
                <Doughnut data={chartData} options={donutOptions} />
              ) : (
                <Bar data={chartData} options={barOptions} />
              )}
            </div>
            <ul className="scrollbar-thin flex max-h-56 flex-col gap-2.5 overflow-y-auto pr-1">
              {breakdown.map((row) => {
                const pct = total > 0 ? (row.amount / total) * 100 : 0;
                return (
                  <li key={row.id}>
                    <div className="flex items-center justify-between gap-3 text-sm">
                      <span className="flex items-center gap-2 truncate text-ink">
                        <span
                          className="h-2.5 w-2.5 shrink-0 rounded-full"
                          style={{ backgroundColor: row.color }}
                          aria-hidden="true"
                        />
                        <span className="truncate">{row.label}</span>
                      </span>
                      <span className="ledger-amount shrink-0 text-ink-soft">
                        {formatCurrency(row.amount)}
                      </span>
                    </div>
                    <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-paper-dark">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{ width: `${pct}%`, backgroundColor: row.color }}
                      />
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
