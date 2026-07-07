"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { PORTFOLIO, type PortfolioItem } from "@/lib/data/portfolio";
import type { CategorySlug } from "@/lib/data/categories";
import PortfolioFilterBar, { type FilterValue } from "./PortfolioFilterBar";

// Lightbox is only pulled in once the visitor actually opens an image.
const Lightbox = dynamic(() => import("./Lightbox"), { ssr: false });

interface PortfolioGridProps {
  initialCategory?: FilterValue;
}

function MasonryTile({
  item,
  onOpen,
  priority,
}: {
  item: PortfolioItem;
  onOpen: () => void;
  priority: boolean;
}) {
  const [loaded, setLoaded] = useState(false);
  return (
    <button
      type="button"
      onClick={onOpen}
      className="group mb-6 block w-full break-inside-avoid overflow-hidden border border-border bg-surface text-left"
      aria-label={`Open ${item.title}`}
    >
      <div
        className={`relative w-full ${loaded ? "" : "shimmer"}`}
        // Reserve exact space from intrinsic ratio to prevent layout shift.
        style={{ aspectRatio: `${item.width} / ${item.height}` }}
      >
        <Image
          src={item.imageUrl}
          alt={item.alt}
          fill
          loading={priority ? "eager" : "lazy"}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          onLoad={() => setLoaded(true)}
          className={`object-cover transition-[transform,opacity] duration-300 ease-out group-hover:scale-[1.03] ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
        />
        {/* Caption fades in on hover */}
        <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-4 text-xs font-medium text-bg opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          {item.title}
        </span>
      </div>
    </button>
  );
}

export default function PortfolioGrid({
  initialCategory = "all",
}: PortfolioGridProps) {
  const [active, setActive] = useState<FilterValue>(initialCategory);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();

  const items = useMemo(
    () =>
      active === "all"
        ? PORTFOLIO
        : PORTFOLIO.filter((i) => i.category === (active as CategorySlug)),
    [active],
  );

  return (
    <>
      <PortfolioFilterBar
        active={active}
        onChange={(v) => {
          setActive(v);
          setOpenIndex(null);
        }}
      />

      <div className="mt-10 min-h-[40vh]">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            {items.length === 0 ? (
              <div className="flex min-h-[40vh] items-center justify-center border border-dashed border-border">
                <p className="text-base text-ink-soft">
                  More from this category coming soon.
                </p>
              </div>
            ) : (
              <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
                {items.map((item, i) => (
                  <MasonryTile
                    key={item.id}
                    item={item}
                    priority={i < 3}
                    onOpen={() => setOpenIndex(i)}
                  />
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {openIndex !== null && (
          <Lightbox
            items={items}
            index={openIndex}
            onClose={() => setOpenIndex(null)}
            onNavigate={setOpenIndex}
          />
        )}
      </AnimatePresence>
    </>
  );
}
