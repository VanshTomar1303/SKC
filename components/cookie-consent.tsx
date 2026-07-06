"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";

import { Button } from "@/components/ui/button";

const STORAGE_KEY = "skc-cookie-consent";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) setVisible(true);
  }, []);

  function respond(choice: "accepted" | "essential-only") {
    window.localStorage.setItem(STORAGE_KEY, choice);
    setVisible(false);
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-4 bottom-4 z-[60] mx-auto max-w-xl sm:inset-x-auto sm:right-6"
        >
          <div className="glass-strong flex flex-col gap-4 rounded-2xl p-5 sm:flex-row sm:items-center">
            <p className="text-xs leading-relaxed text-muted-foreground">
              We use cookies to improve your experience and understand site usage. Read our{" "}
              <Link href="/cookie-policy" className="text-primary underline">
                Cookie Policy
              </Link>
              .
            </p>
            <div className="flex shrink-0 gap-2.5">
              <Button size="sm" variant="outline" onClick={() => respond("essential-only")}>
                Essential Only
              </Button>
              <Button size="sm" onClick={() => respond("accepted")}>
                Accept All
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
