"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { CATEGORY_LABELS } from "@/lib/data/categories";
import type { PortfolioItem } from "@/lib/data/portfolio";

interface LightboxProps {
  items: PortfolioItem[];
  index: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

/**
 * Accessible lightbox: focus-trapped dialog, Esc to close, ← / → to navigate,
 * visible focus rings. Loaded via next/dynamic only when an image is opened.
 */
export default function Lightbox({
  items,
  index,
  onClose,
  onNavigate,
}: LightboxProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion();
  const item = items[index];

  const goPrev = useCallback(
    () => onNavigate((index - 1 + items.length) % items.length),
    [index, items.length, onNavigate],
  );
  const goNext = useCallback(
    () => onNavigate((index + 1) % items.length),
    [index, items.length, onNavigate],
  );

  // Keyboard handling + basic focus trap.
  useEffect(() => {
    previouslyFocused.current = document.activeElement as HTMLElement;
    const dialog = dialogRef.current;
    dialog?.querySelector<HTMLButtonElement>("[data-autofocus]")?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
      } else if (e.key === "Tab" && dialog) {
        const focusables = dialog.querySelectorAll<HTMLElement>(
          'button, [href], [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
      previouslyFocused.current?.focus();
    };
  }, [onClose, goPrev, goNext]);

  if (!item) return null;

  return (
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title}, ${CATEGORY_LABELS[item.category]}`}
      initial={reduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[100] flex flex-col bg-black/90 backdrop-blur-sm"
    >
      {/* Top bar */}
      <div className="flex items-center justify-between px-6 py-4 text-bg">
        <span className="text-xs font-medium uppercase tracking-[0.14em] text-bg/70">
          {CATEGORY_LABELS[item.category]}
        </span>
        <button
          type="button"
          data-autofocus
          onClick={onClose}
          aria-label="Close"
          className="rounded-sm p-1 text-bg transition-colors duration-200 hover:text-accent"
        >
          <X size={24} strokeWidth={1.5} />
        </button>
      </div>

      {/* Image stage */}
      <div className="relative flex flex-1 items-center justify-center px-4 pb-6 sm:px-16">
        {items.length > 1 && (
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous image"
            className="absolute left-2 z-10 rounded-full p-2 text-bg transition-colors duration-200 hover:text-accent sm:left-6"
          >
            <ChevronLeft size={32} strokeWidth={1.5} />
          </button>
        )}

        <figure className="flex max-h-full max-w-5xl flex-col items-center">
          <div className="relative flex items-center justify-center">
            <Image
              src={item.imageUrl}
              alt={item.alt}
              width={item.width}
              height={item.height}
              sizes="90vw"
              className="max-h-[78vh] w-auto object-contain"
            />
          </div>
          <figcaption className="mt-4 text-center text-xs text-bg/70">
            {item.title}
          </figcaption>
        </figure>

        {items.length > 1 && (
          <button
            type="button"
            onClick={goNext}
            aria-label="Next image"
            className="absolute right-2 z-10 rounded-full p-2 text-bg transition-colors duration-200 hover:text-accent sm:right-6"
          >
            <ChevronRight size={32} strokeWidth={1.5} />
          </button>
        )}
      </div>
    </motion.div>
  );
}
