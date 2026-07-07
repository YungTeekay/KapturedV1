import type { Metadata } from "next";
import PortfolioGrid from "@/components/PortfolioGrid";
import SectionHeading from "@/components/SectionHeading";
import { CATEGORIES } from "@/lib/data/categories";
import type { FilterValue } from "@/components/PortfolioFilterBar";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Selected photography and videography across events, real estate, matric dances & graduations, and aerial work.",
};

const VALID = new Set<string>(CATEGORIES.map((c) => c.slug));

export default function PortfolioPage({
  searchParams,
}: {
  searchParams: { category?: string };
}) {
  // Deep-link support: /portfolio?category=events
  const raw = searchParams.category;
  const initialCategory: FilterValue =
    raw && VALID.has(raw) ? (raw as FilterValue) : "all";

  return (
    <div className="mx-auto max-w-content px-6 pb-24 pt-28 lg:px-16 lg:pt-36">
      <SectionHeading
        as="h1"
        eyebrow="Portfolio"
        title="The work, unfiltered."
        intro="A running archive across the four things I shoot. Filter to what you’re after, or take it all in."
      />
      <div className="mt-14">
        <PortfolioGrid initialCategory={initialCategory} />
      </div>
    </div>
  );
}
