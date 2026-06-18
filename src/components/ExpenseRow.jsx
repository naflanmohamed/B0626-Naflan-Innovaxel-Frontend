import CategoryTag from "./CategoryTag";
import { formatCurrency, formatDate } from "../utils/format";

export default function ExpenseRow({ expense, onEdit, onDelete }) {
  return (
    <div className="expense-row px-4 py-4 transition-colors hover:bg-paper/60 sm:px-5">
      {/* Date — desktop only */}
      <div className="hidden text-sm text-ink-soft sm:flex" style={{ gridArea: "date" }}>
        {formatDate(expense.date)}
      </div>

      {/* Title + notes */}
      <div className="min-w-0" style={{ gridArea: "title" }}>
        <p className="truncate font-medium text-ink">{expense.title}</p>
        {expense.notes && (
          <p className="mt-0.5 truncate text-sm text-ink-soft">{expense.notes}</p>
        )}
      </div>

      {/* Category — desktop only */}
      <div className="hidden sm:flex" style={{ gridArea: "category" }}>
        <CategoryTag categoryId={expense.category} />
      </div>

      {/* Mobile meta row: date + category */}
      <div className="flex items-center gap-2 sm:hidden" style={{ gridArea: "meta" }}>
        <span className="text-sm text-ink-soft">{formatDate(expense.date)}</span>
        <CategoryTag categoryId={expense.category} />
      </div>

      {/* Amount */}
      <div
        className="ledger-amount text-right text-base font-semibold text-ink sm:text-[0.95rem]"
        style={{ gridArea: "amount" }}
      >
        {formatCurrency(expense.amount)}
      </div>

      {/* Actions */}
      <div className="flex items-center justify-end gap-1.5" style={{ gridArea: "actions" }}>
        <button
          type="button"
          onClick={() => onEdit(expense)}
          aria-label={`Edit ${expense.title}`}
          className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-sm font-medium text-ink-soft transition hover:bg-paper-dark hover:text-forest cursor-pointer"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4"
          >
            <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
          </svg>
          <span className="hidden sm:inline">Edit</span>
        </button>
        <button
          type="button"
          onClick={() => onDelete(expense)}
          aria-label={`Delete ${expense.title}`}
          className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-sm font-medium text-ink-soft transition hover:bg-danger-light hover:text-danger cursor-pointer"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4"
          >
            <path d="M3 6h18" />
            <path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2" />
            <path d="M19 6l-1 14a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1L5 6" />
            <path d="M10 11v6" />
            <path d="M14 11v6" />
          </svg>
          <span className="hidden sm:inline">Delete</span>
        </button>
      </div>
    </div>
  );
}
