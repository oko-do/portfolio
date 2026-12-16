"use client";

import { track } from "@vercel/analytics";
import { useLocale } from "next-intl";
import { useEffect, useRef, type ReactNode } from "react";

export function CaseAnalytics({
  slug,
  canRead = true,
  children,
}: {
  slug: string;
  canRead?: boolean;
  children: ReactNode;
}) {
  const locale = useLocale();
  const containerRef = useRef<HTMLDivElement>(null);
  const opened = useRef(false);
  const milestones = useRef(new Set<number>());

  useEffect(() => {
    if (opened.current) return;
    opened.current = true;
    track("case_opened", { case_slug: slug, locale });
  }, [slug, locale]);

  useEffect(() => {
    if (!canRead) return;
    const container = containerRef.current;
    const article = container?.querySelector("[data-case-article]");
    if (!container || !article) return;

    let frame: number | undefined;
    function checkDepth() {
      frame = undefined;
      if (!container || !article || document.visibilityState !== "visible") return;
      const start = container.getBoundingClientRect().top;
      const total = article.getBoundingClientRect().bottom - start;
      if (total <= 0 || window.scrollY <= 0) return;
      const depth = (window.innerHeight - start) / total;
      for (const [threshold, event] of [
        [0.5, "case_read_50"],
        [0.9, "case_read_90"],
      ] as const) {
        if (depth >= threshold && !milestones.current.has(threshold)) {
          milestones.current.add(threshold);
          track(event, { case_slug: slug, locale });
        }
      }
    }

    function onScroll() {
      frame ??= window.requestAnimationFrame(checkDepth);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame !== undefined) window.cancelAnimationFrame(frame);
    };
  }, [canRead, slug, locale]);

  return <div ref={containerRef}>{children}</div>;
}
