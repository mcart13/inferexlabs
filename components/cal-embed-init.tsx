"use client";

import { useEffect } from "react";
import { initCalUi } from "@/lib/init-cal-ui";

export function CalEmbedInit() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.__calEmbedInitialized || window.__calEmbedInitPending) return;

    window.__calEmbedInitPending = true;

    (async () => {
      try {
        await initCalUi("booking");
        window.__calEmbedInitialized = true;
      } catch (error) {
        console.warn("Cal.com embed init failed", error);
        window.__calEmbedInitialized = false;
      } finally {
        window.__calEmbedInitPending = false;
      }
    })();
  }, []);

  return null;
}
