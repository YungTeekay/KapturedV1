"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Button from "./Button";

/**
 * Full-bleed hero. Uses a placeholder image below — SWAPPABLE:
 * to use a looping muted video instead, replace the <Image> with:
 *   <video autoPlay muted loop playsInline poster="/placeholder/hero-poster.jpg"
 *          className="absolute inset-0 h-full w-full object-cover">
 *     <source src="/placeholder/hero.mp4" type="video/mp4" />
 *   </video>
 * A dark gradient scrim sits above it for text legibility.
 */
export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  // Parallax on the background layer only, ~12% travel, disabled if reduced-motion.
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduceMotion ? "0%" : "12%"]);

  return (
    <section
      ref={ref}
      className="relative flex h-[100svh] min-h-[560px] items-end overflow-hidden"
    >
      {/* Background image layer (parallax) */}
      <motion.div style={{ y }} className="absolute inset-0 -z-10 scale-110">
        <Image
          src="https://picsum.photos/seed/kaptured-hero/2400/1600"
          alt="A quiet, candid moment captured by Kaptured"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>

      {/* Dark gradient scrim — ensures 4.5:1+ text contrast over any image */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-t from-black/75 via-black/40 to-black/30"
      />

      <div className="mx-auto w-full max-w-content px-6 pb-16 pt-32 lg:px-16 lg:pb-24">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.2em] text-bg/80">
            Photography &amp; Videography
          </p>
          <h1 className="font-heading text-5xl font-normal leading-[1.05] text-bg sm:text-6xl 2xl:text-8xl">
            The moments worth keeping, kept quietly.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-bg/85">
            A small studio for events, property, milestones and the view from
            above — unhurried, considered, and yours to keep.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button href="/portfolio" variant="secondary" size="lg"
              className="!border-bg !text-bg hover:!bg-bg hover:!text-ink">
              View the Portfolio
            </Button>
            <Button href="/contact" variant="ghost" size="lg"
              className="!text-bg hover:!text-bg hover:decoration-bg">
              Book a Shoot
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
