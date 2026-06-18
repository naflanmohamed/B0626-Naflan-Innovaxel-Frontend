import { useEffect, useMemo, useState } from "react";
import Header from "./components/Header";
import SummaryPanel from "./components/SummaryPanel";
import FilterBar from "./components/FilterBar";
import ExpenseList from "./components/ExpenseList";
import Modal from "./components/Modal";
import ExpenseForm from "./components/ExpenseForm";
import ConfirmDialog from "./components/ConfirmDialog";
import Toast from "./components/Toast";
import { loadExpenses, saveExpenses, generateId } from "./utils/storage";
import { formatCurrency } from "./utils/format";

const EMPTY_FILTERS = { category: "all", from: "", to: "", search: "" };

export default function App() {
  const [expenses, setExpenses] = useState(() => loadExpenses());
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [modal, setModal] = useState(null); // { mode: 'add' | 'edit', expense? }
  const [pendingDelete, setPendingDelete] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    saveExpenses(expenses);
  }, [expenses]);

  const hasActiveFilters =
    filters.category !== "all" ||
    Boolean(filters.from) ||
    Boolean(filters.to) ||
    Boolean(filters.search.trim());

  const filteredExpenses = useMemo(() => {
    const search = filters.search.trim().toLowerCase();
    return expenses
      .filter((exp) => {
        if (filters.category !== "all" && exp.category !== filters.category) return false;
        if (filters.from && exp.date < filters.from) return false;
        if (filters.to && exp.date > filters.to) return false;
        if (search) {
          const haystack = `${exp.title} ${exp.notes || ""}`.toLowerCase();
          if (!haystack.includes(search)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (a.date !== b.date) return a.date < b.date ? 1 : -1;
        return (b.createdAt || 0) - (a.createdAt || 0);
      });
  }, [expenses, filters]);

  function showToast(message, type = "success") {
    setToast({ message, type, key: Date.now() });
  }

  function handleAddExpense() {
    setModal({ mode: "add" });
  }

  function handleEditExpense(expense) {
    setModal({ mode: "edit", expense });
  }

  function handleFormSubmit(values) {
    if (modal?.mode === "edit") {
      setExpenses((prev) =>
        prev.map((exp) => (exp.id === modal.expense.id ? { ...exp, ...values } : exp))
      );
      showToast("Expense updated");
    } else {
      const newExpense = {
        id: generateId(),
        ...values,
        createdAt: Date.now(),
      };
      setExpenses((prev) => [newExpense, ...prev]);
      showToast("Expense added");
    }
    setModal(null);
  }

  function handleRequestDelete(expense) {
    setPendingDelete(expense);
  }

  function handleConfirmDelete() {
    if (!pendingDelete) return;
    setExpenses((prev) => prev.filter((exp) => exp.id !== pendingDelete.id));
    showToast(`Deleted "${pendingDelete.title}" (${formatCurrency(pendingDelete.amount)})`, "danger");
    setPendingDelete(null);
  }

  function handleClearFilters() {
    setFilters(EMPTY_FILTERS);
  }

  return (
    <div className="min-h-screen">
      <Header onAddExpense={handleAddExpense} />

      <main className="paper-texture">
        <div className="mx-auto flex max-w-5xl flex-col gap-5 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          <SummaryPanel expenses={filteredExpenses} isFiltered={hasActiveFilters} />

          <FilterBar
            filters={filters}
            onChange={setFilters}
            onClear={handleClearFilters}
            hasActiveFilters={hasActiveFilters}
          />

          <ExpenseList
            expenses={filteredExpenses}
            totalCount={expenses.length}
            onEdit={handleEditExpense}
            onDelete={handleRequestDelete}
            onAddExpense={handleAddExpense}
            onClearFilters={handleClearFilters}
            hasActiveFilters={hasActiveFilters}
          />

          <footer className="pb-4 pt-2 text-center text-xs text-ink-soft">
            <div>Developed by <a href="https://github.com/naflanmohamed"> Naflan Mohamed </a></div>
          </footer>
          
        </div>
      </main>

      {modal && (
        <Modal
          title={modal.mode === "edit" ? "Edit expense" : "Add expense"}
          onClose={() => setModal(null)}
        >
          <ExpenseForm
            initialValues={modal.mode === "edit" ? modal.expense : null}
            onSubmit={handleFormSubmit}
            onCancel={() => setModal(null)}
          />
        </Modal>
      )}

      {pendingDelete && (
        <ConfirmDialog
          title="Delete this expense?"
          description={`This will permanently remove "${pendingDelete.title}" (${formatCurrency(
            pendingDelete.amount
          )}) from your records. This action can't be undone.`}
          confirmLabel="Delete"
          onConfirm={handleConfirmDelete}
          onCancel={() => setPendingDelete(null)}
        />
      )}

      {toast && (
        <Toast
          key={toast.key}
          message={toast.message}
          type={toast.type}
          onDismiss={() => setToast(null)}
        />
      )}
    </div>
  );
}
