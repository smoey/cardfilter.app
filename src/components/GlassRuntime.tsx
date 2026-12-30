"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { track } from "@/lib/events";
import { TOAST_MOUNT_EVENT } from "@/lib/toast";
import type { Locale } from "@/types/card";

const LazyGlassToaster = dynamic(
  () => import("./GlassToasterLazy").then((mod) => mod.GlassToasterLazy),
  { ssr: false }
);

export function GlassRuntime({ locale }: { locale: Locale }) {
  const path = usePathname();
  const [toasterReady, setToasterReady] = useState(false);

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
    if (toasterReady) return;
    const onMountNeeded = () => setToasterReady(true);
    window.addEventListener(TOAST_MOUNT_EVENT, onMountNeeded, { once: true });
    return () => window.removeEventListener(TOAST_MOUNT_EVENT, onMountNeeded);
  }, [toasterReady]);

  return toasterReady ? <LazyGlassToaster locale={locale} /> : null;
}
