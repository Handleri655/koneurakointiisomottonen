"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";
import { curtains, wipe } from "@/lib/curtains";

function isModifiedClick(event: MouseEvent) {
  return event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0;
}

function isInternalPath(url: URL) {
  return (
    url.origin === window.location.origin &&
    !url.pathname.startsWith("/api") &&
    url.protocol !== "mailto:" &&
    url.protocol !== "tel:"
  );
}

function sameLocation(url: URL) {
  return (
    url.pathname === window.location.pathname &&
    url.search === window.location.search
  );
}

function waitForPath(pathname: string, timeoutMs = 2500) {
  const norm = (path: string) => path.replace(/\/$/, "") || "/";
  const target = norm(pathname);

  return new Promise<void>((resolve) => {
    const start = performance.now();
    const tick = () => {
      if (norm(window.location.pathname) === target || performance.now() - start > timeoutMs) {
        requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
        return;
      }
      requestAnimationFrame(tick);
    };
    tick();
  });
}

export function PageTransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const busy = useRef(false);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || isModifiedClick(event)) return;

      const link = (event.target as HTMLElement | null)?.closest?.("a");
      if (!link || link.target === "_blank" || link.hasAttribute("download") || link.dataset.noWipe !== undefined) {
        return;
      }

      let url: URL;
      try {
        url = new URL(link.href);
      } catch {
        return;
      }

      if (!isInternalPath(url) || sameLocation(url)) return;
      if (busy.current) {
        event.preventDefault();
        return;
      }

      event.preventDefault();
      busy.current = true;

      const href = `${url.pathname}${url.search}${url.hash}`;

      void curtains(
        async () => {
          router.push(href);
          await waitForPath(url.pathname);
        },
        { effect: wipe({ direction: "left", angle: 12 }) },
      ).finally(() => {
        busy.current = false;
      });
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router]);

  return children;
}
