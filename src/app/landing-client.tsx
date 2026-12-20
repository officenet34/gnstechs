"use client";

import { useEffect, useMemo, useRef } from "react";

type Props = {
  html: string;
};

function splitHtmlAndScripts(raw: string): { markup: string; scripts: string[] } {
  const scripts: string[] = [];
  const markup = raw.replace(
    /<script\b[^>]*>([\s\S]*?)<\/script>/gi,
    (_full, code: string) => {
      const trimmed = String(code || "").trim();
      if (trimmed) scripts.push(trimmed);
      return "";
    },
  );
  return { markup, scripts };
}

export function LandingClient({ html }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const { markup, scripts } = useMemo(() => splitHtmlAndScripts(html), [html]);

  useEffect(() => {
    // Tailwind CDN config (mevcut landing renkleri)
    const w = window as Window & {
      tailwind?: { config?: Record<string, unknown> };
    };
    if (w.tailwind) {
      w.tailwind.config = {
        theme: {
          extend: {
            fontFamily: {
              sans: ["Inter", "system-ui", "sans-serif"],
            },
            colors: {
              navy: {
                950: "#0B1220",
                900: "#0F172A",
                800: "#16223B",
                700: "#1E2F52",
              },
              brand: {
                400: "#60A5FA",
                500: "#3B82F6",
                600: "#2563EB",
                700: "#1D4ED8",
              },
            },
          },
        },
      };
    }

    for (const code of scripts) {
      try {
        // Landing'in mevcut i18n / menü / form JS'i
        // eslint-disable-next-line no-new-func
        new Function(code)();
      } catch (err) {
        console.error("[gnstechs] landing script error", err);
      }
    }
  }, [scripts]);

  return (
    <div
      ref={rootRef}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: markup }}
    />
  );
}
