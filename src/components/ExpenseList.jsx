import ExpenseRow from "./ExpenseRow";
import EmptyState from "./EmptyState";

export default function ExpenseList({
  expenses,
  totalCount,
  onEdit,
  onDelete,
  onAddExpense,
  onClearFilters,
  hasActiveFilters,
}) {
  if (totalCount === 0) {
    return (
      <section className="rounded-xl border border-line bg-surface">
        <EmptyState
          title="No expenses yet"
          description="Start tracking your spending by adding your first expense."
          actionLabel="Add your first expense"
          onAction={onAddExpense}
        />
      </section>
    );
  }

  if (expenses.length === 0) {
    return (
      <section className="rounded-xl border border-line bg-surface">
        <EmptyState
          title="No matching expenses"
          description="Nothing matches your current filters. Try adjusting or clearing them."
          actionLabel="Clear filters"
          onAction={onClearFilters}
        />
      </section>
    );
  }

  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <h2 className="font-display text-base font-semibold text-ink">
          {hasActiveFilters ? "Filtered Entries" : "All Entries"}
        </h2>
        <span className="text-xs text-ink-soft">
          Sorted by date, most recent first
        </span>
      </div>

      {/* Column headers — desktop only */}
      <div className="expense-row hidden border-b border-line bg-paper/60 px-5 py-2.5 text-xs font-semibold uppercase tracking-wide text-ink-soft sm:grid">
        <div style={{ gridArea: "date" }}>Date</div>
        <div style={{ gridArea: "title" }}>Description</div>
        <div style={{ gridArea: "category" }}>Category</div>
        <div className="text-right" style={{ gridArea: "amount" }}>
          Amount
        </div>
        <div className="text-right" style={{ gridArea: "actions" }}>
          Actions
        </div>
      </div>

      <div className="divide-y divide-line">
        {expenses.map((expense) => (
          <ExpenseRow
            key={expense.id}
            expense={expense}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
    </section>
  );
}
