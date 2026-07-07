"use client";

import { CATEGORIES, type CategorySlug } from "@/lib/data/categories";

export type FilterValue = "all" | CategorySlug;

interface PortfolioFilterBarProps {
  active: FilterValue;
  onChange: (value: FilterValue) => void;
}

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: "all", label: "All" },
  ...CATEGORIES.map((c) => ({ value: c.slug as FilterValue, label: c.label })),
];

/** Active filter marked with a bronze underline (not a filled pill). */
export default function PortfolioFilterBar({
  active,
  onChange,
}: PortfolioFilterBarProps) {
  return (
    <div className="border-b border-border">
      <div
        role="tablist"
        aria-label="Filter portfolio by service"
        className="-mb-px flex flex-wrap gap-x-6 gap-y-2"
      >
        {FILTERS.map((f) => {
          const isActive = f.value === active;
          return (
            <button
              key={f.value}
              role="tab"
              aria-selected={isActive}
              type="button"
              onClick={() => onChange(f.value)}
              className={`border-b-2 pb-3 pt-1 text-xs font-medium transition-colors duration-200 ${
                isActive
                  ? "border-accent text-ink"
                  : "border-transparent text-ink-soft hover:text-ink"
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
