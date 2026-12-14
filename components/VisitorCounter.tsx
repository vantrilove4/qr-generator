"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";

const VISIT_SESSION_KEY = "qrfree-site-visit-counted";

export default function VisitorCounter() {
  const [views, setViews] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      let alreadyCounted = false;
      try {
        alreadyCounted = sessionStorage.getItem(VISIT_SESSION_KEY) === "true";
      } catch {
        // Continue without session de-duplication if browser storage is blocked.
      }

      try {
        const { data, error } = await supabase.rpc(
          alreadyCounted ? "get_site_visit_count" : "register_site_visit",
        );

        if (error || data === null || data === undefined) {
          console.error("Unable to load the site visit counter.");
          return;
        }

        const count = Number(data);
        if (!Number.isSafeInteger(count) || count < 0) {
          console.error("The site visit counter returned an invalid value.");
          return;
        }

        if (!alreadyCounted) {
          try {
            sessionStorage.setItem(VISIT_SESSION_KEY, "true");
          } catch {
            // The database update succeeded; only per-session de-duplication is unavailable.
          }
        }

        if (!cancelled) setViews(count);
      } catch {
        console.error("Unable to load the site visit counter.");
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <p className="mt-2" aria-live="polite">
      👥 Đã phục vụ{" "}
      <span className="font-semibold text-cyan-400">
        {views === null ? "—" : views.toLocaleString("vi-VN")}
      </span>{" "}
      lượt truy cập
    </p>
  );
}
