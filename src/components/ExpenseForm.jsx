import { useState } from "react";
import { CATEGORIES } from "../data/categories";
import { CURRENCY, todayISO } from "../utils/format";
import { validateExpense, hasErrors, TITLE_MAX, NOTES_MAX } from "../utils/validation";

const EMPTY_VALUES = {
  title: "",
  amount: "",
  category: "",
  date: todayISO(),
  notes: "",
};

export default function ExpenseForm({ initialValues, onSubmit, onCancel }) {
  const isEditing = Boolean(initialValues);
  const [values, setValues] = useState(() => ({
    ...EMPTY_VALUES,
    ...(initialValues
      ? { ...initialValues, amount: String(initialValues.amount) }
      : {}),
  }));
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  function handleChange(field, value) {
    const next = { ...values, [field]: value };
    setValues(next);
    if (touched[field]) {
      setErrors(validateExpense(next));
    }
  }

  function handleBlur(field) {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors(validateExpense(values));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validateExpense(values);
    setErrors(validationErrors);
    setTouched({ title: true, amount: true, category: true, date: true, notes: true });

    if (hasErrors(validationErrors)) return;

    onSubmit({
      title: values.title.trim(),
      amount: Number(values.amount),
      category: values.category,
      date: values.date,
      notes: values.notes.trim(),
    });
  }

  const fieldBaseClasses =
    "w-full rounded-lg border bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-soft/60 transition focus:bg-surface focus:outline-none focus:ring-2 focus:ring-forest/40";

  function fieldClasses(field) {
    return `${fieldBaseClasses} ${
      errors[field] ? "border-danger focus:ring-danger/30" : "border-line"
    }`;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {/* Title */}
      <div>
        <label htmlFor="title" className="mb-1.5 block text-sm font-medium text-ink">
          Title
        </label>
        <input
          id="title"
          type="text"
          value={values.title}
          onChange={(e) => handleChange("title", e.target.value)}
          onBlur={() => handleBlur("title")}
          placeholder="e.g. Dinner with friends"
          maxLength={TITLE_MAX}
          className={fieldClasses("title")}
          aria-invalid={Boolean(errors.title)}
          aria-describedby={errors.title ? "title-error" : undefined}
        />
        {errors.title && (
          <p id="title-error" className="mt-1.5 text-xs text-danger">
            {errors.title}
          </p>
        )}
      </div>

      {/* Amount + Category */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="amount" className="mb-1.5 block text-sm font-medium text-ink">
            Amount
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center font-mono text-sm text-ink-soft">
              {CURRENCY.symbol}
            </span>
            <input
              id="amount"
              type="number"
              inputMode="decimal"
              min="0.01"
              step="0.01"
              value={values.amount}
              onChange={(e) => handleChange("amount", e.target.value)}
              onBlur={() => handleBlur("amount")}
              placeholder="0.00"
              className={`${fieldClasses("amount")} pl-11 ledger-amount`}
              aria-invalid={Boolean(errors.amount)}
              aria-describedby={errors.amount ? "amount-error" : undefined}
            />
          </div>
          {errors.amount && (
            <p id="amount-error" className="mt-1.5 text-xs text-danger">
              {errors.amount}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="category" className="mb-1.5 block text-sm font-medium text-ink">
            Category
          </label>
          <select
            id="category"
            value={values.category}
            onChange={(e) => handleChange("category", e.target.value)}
            onBlur={() => handleBlur("category")}
            className={`${fieldClasses("category")} cursor-pointer appearance-none`}
            aria-invalid={Boolean(errors.category)}
            aria-describedby={errors.category ? "category-error" : undefined}
          >
            <option value="" disabled>
              Select a category
            </option>
            {CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.label}
              </option>
            ))}
          </select>
          {errors.category && (
            <p id="category-error" className="mt-1.5 text-xs text-danger">
              {errors.category}
            </p>
          )}
        </div>
      </div>

      {/* Date */}
      <div>
        <label htmlFor="date" className="mb-1.5 block text-sm font-medium text-ink">
          Date
        </label>
        <input
          id="date"
          type="date"
          value={values.date}
          onChange={(e) => handleChange("date", e.target.value)}
          onBlur={() => handleBlur("date")}
          className={`${fieldClasses("date")} cursor-pointer`}
          aria-invalid={Boolean(errors.date)}
          aria-describedby={errors.date ? "date-error" : undefined}
        />
        {errors.date && (
          <p id="date-error" className="mt-1.5 text-xs text-danger">
            {errors.date}
          </p>
        )}
      </div>

      {/* Notes */}
      <div>
        <div className="mb-1.5 flex items-baseline justify-between">
          <label htmlFor="notes" className="block text-sm font-medium text-ink">
            Notes <span className="font-normal text-ink-soft">(optional)</span>
          </label>
          <span className="text-xs text-ink-soft">
            {values.notes.length}/{NOTES_MAX}
          </span>
        </div>
        <textarea
          id="notes"
          rows={3}
          value={values.notes}
          onChange={(e) => handleChange("notes", e.target.value)}
          onBlur={() => handleBlur("notes")}
          maxLength={NOTES_MAX}
          placeholder="Add any extra detail..."
          className={`${fieldClasses("notes")} resize-none`}
          aria-invalid={Boolean(errors.notes)}
          aria-describedby={errors.notes ? "notes-error" : undefined}
        />
        {errors.notes && (
          <p id="notes-error" className="mt-1.5 text-xs text-danger">
            {errors.notes}
          </p>
        )}
      </div>

      {/* Actions */}
      <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border border-line bg-surface px-4 py-2.5 text-sm font-medium text-ink transition hover:bg-paper-dark cursor-pointer"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="rounded-lg bg-forest px-4 py-2.5 text-sm font-semibold text-paper shadow-sm transition hover:bg-forest-light active:scale-[0.98] cursor-pointer"
        >
          {isEditing ? "Save changes" : "Add expense"}
        </button>
      </div>
    </form>
  );
}
