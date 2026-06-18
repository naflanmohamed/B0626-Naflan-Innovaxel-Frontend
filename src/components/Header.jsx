export default function Header({ onAddExpense }) {
  return (
    <header className="border-b border-line bg-surface">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-forest text-paper">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5.5 w-5.5"
            >
              <path d="M4 4h16v4H4z" />
              <path d="M4 8v12h16V8" />
              <path d="M9 12h6" />
              <path d="M9 16h6" />
            </svg>
          </div>
          <div>
            <h1 className="font-display text-2xl font-semibold leading-tight text-ink sm:text-[1.7rem]">
              Ledger
            </h1>
            <p className="text-sm text-ink-soft">Track every rupee, see the whole picture</p>
          </div>
        </div>

        <button
          type="button"
          onClick={onAddExpense}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-clay px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-clay/90 active:scale-[0.98] cursor-pointer"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4"
          >
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Add expense
        </button>
      </div>
    </header>
  );
}
