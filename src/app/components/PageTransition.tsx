"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

export default function PageTransition({ children }: { children: ReactNode }) {
  // We wait 2.5s for the initial LoadingScreen component to finish playing its animation
  // before fading in the main content.
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 2.5, duration: 1, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
