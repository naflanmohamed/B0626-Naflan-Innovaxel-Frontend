import { useEffect } from "react";

const ICONS = {
  success: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  ),
  danger: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
      <path d="M3 6h18" />
      <path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2" />
      <path d="M19 6l-1 14a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1L5 6" />
    </svg>
  ),
};

export default function Toast({ message, type = "success", onDismiss }) {
  useEffect(() => {
    const timer = setTimeout(onDismiss, 2600);
    return () => clearTimeout(timer);
  }, [onDismiss]);

  const palette =
    type === "danger"
      ? "bg-danger text-white"
      : "bg-forest text-paper";

  return (
    <div
      role="status"
      aria-live="polite"
      className={`animate-toast-in fixed left-1/2 top-5 z-[60] flex -translate-x-1/2 items-center gap-2.5 rounded-full px-4 py-2.5 text-sm font-medium shadow-lg ${palette}`}
    >
      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/15">
        {ICONS[type] || ICONS.success}
      </span>
      {message}
    </div>
  );
}
