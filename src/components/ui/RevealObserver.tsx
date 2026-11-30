"use client";

import { useEffect } from "react";

/**
 * One observer for the whole site: any element with `data-reveal` fades/slides in
 * the first time it scrolls into view. Server components only add the attribute
 * (and an optional `--d` delay), so they stay server-rendered.
 */
export function RevealObserver() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            el.classList.add("is-in");
            io.unobserve(el);
            // Once revealed, drop the attribute so the element's own hover transitions take over.
            const delay = parseFloat(getComputedStyle(el).getPropertyValue("--d")) || 0;
            window.setTimeout(() => {
              el.removeAttribute("data-reveal");
              el.classList.remove("is-in");
            }, delay + 1100);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );

    const scan = (root: ParentNode) =>
      root.querySelectorAll("[data-reveal]:not(.is-in)").forEach((el) => io.observe(el));

    scan(document);

    const mo = new MutationObserver((mutations) => {
      for (const m of mutations) {
        m.addedNodes.forEach((node) => {
          if (!(node instanceof Element)) return;
          if (node.matches("[data-reveal]:not(.is-in)")) io.observe(node);
          scan(node);
        });
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return null;
}
