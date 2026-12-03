"use client";

import { useEffect, useState } from "react";

// About 5,800 diagnoses a day is one every 14.9 seconds. Counts up while the page is open.
const EVERY_MS = 14900;

export default function LiveCount() {
  const [n, setN] = useState(0);
  useEffect(() => {
    const start = Date.now();
    const id = setInterval(() => setN(Math.floor((Date.now() - start) / EVERY_MS)), 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <p className="mt-5 flex items-center gap-3 border-t border-ink/15 pt-5 text-base" aria-live="off">
      <span className="flow-pulse block h-2.5 w-2.5 shrink-0 rounded-full bg-accent" />
      <span>
        Since you opened this page: <strong className="tabular-nums text-accent">{n}</strong>
      </span>
    </p>
  );
}
