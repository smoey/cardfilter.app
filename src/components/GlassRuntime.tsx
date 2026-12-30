"use client";

import { usePathname } from "next/navigation";
import { track } from "@/lib/events";
import { useEffect } from "react";
import { setGlassTempo } from "@/components/liquid-glass/engine";
import { GlassToaster } from "@/components/liquid-glass/glass-toast";
import type { Locale } from "@/types/card";

export function GlassRuntime({ locale }: { locale: Locale }) {
  const path = usePathname();
  useEffect(() => {
    if (path.includes("/cards/")) track("card_view");
    const onClick = (e: MouseEvent) => {
      if (
        e.target instanceof Element &&
        e.target.closest('a[rel~="sponsored"]')
      )
        track("apply_clicked");
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [path]);
  useEffect(() => {
    setGlassTempo("quick");
  }, []);

  return (
    <GlassToaster
      side="top"
      className="max-md:mt-14"
      align="end"
      title={locale === "zh" ? "通知" : "Updates"}
      labels={
        locale === "zh"
          ? { less: "收起", clear: "清空" }
          : { less: "Show less", clear: "Clear" }
      }
    />
  );
}
