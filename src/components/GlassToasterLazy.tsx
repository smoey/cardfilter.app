"use client";

import { useEffect } from "react";
import { setGlassTempo } from "@/components/liquid-glass/engine";
import { GlassToaster } from "@/components/liquid-glass/glass-toast";
import type { Locale } from "@/types/card";

export function GlassToasterLazy({ locale }: { locale: Locale }) {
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
