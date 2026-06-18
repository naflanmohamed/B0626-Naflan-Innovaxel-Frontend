import { getCategory } from "../data/categories";

export default function CategoryTag({ categoryId, className = "" }) {
  const category = getCategory(categoryId);
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-2.5 py-1 text-xs font-medium text-ink whitespace-nowrap ${className}`}
    >
      <span
        className="h-2 w-2 rounded-full"
        style={{ backgroundColor: category.color }}
        aria-hidden="true"
      />
      {category.label}
    </span>
  );
}
