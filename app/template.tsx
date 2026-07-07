"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * Route-transition fade. template.tsx re-mounts on navigation, so each route
 * fades in (~250ms). Static under prefers-reduced-motion.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const reduceMotion = useReducedMotion();
  if (reduceMotion) return <>{children}</>;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
