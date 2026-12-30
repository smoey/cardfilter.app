import Link from "next/link";
import type { Locale } from "@/types/card";
import { SITE_CONFIG } from "@/config/site";
import { UI_COPY, localePath } from "@/lib/i18n";
import { SCENARIOS } from "@/data/scenarios";
import { BrandLogo } from "@/components/BrandLogo";

interface FooterProps {
  locale: Locale;
}

export function Footer({ locale }: FooterProps) {
  const t = UI_COPY[locale];

  return (
    <footer className="mt-10 sm:mt-14 border-t border-zinc-200/80 dark:border-zinc-800/80 bg-white dark:bg-[#0c0c0e] pb-[var(--dock-clearance)] md:pb-0">
      <div className="mx-auto max-w-6xl px-3.5 py-8 sm:px-6 sm:py-10">
        <div className="grid gap-6 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link href={`${localePath(locale, "/")}`} className="inline-block">
              <BrandLogo size="sm" />
            </Link>
            <p className="mt-2 text-xs text-zinc-600 dark:text-zinc-400 max-w-md leading-relaxed">
              {SITE_CONFIG.tagline[locale]}
            </p>
            <p className="mt-3 text-[11px] text-zinc-400 dark:text-zinc-500 leading-relaxed max-w-lg">
              {t.footer.disclaimer}
            </p>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-wider text-zinc-900 dark:text-zinc-200">
              {t.footer.links}
            </h3>
            <ul className="mt-2.5 space-y-1.5 text-xs text-zinc-600 dark:text-zinc-400">
              <li>
                <Link
                  href={`${localePath(locale, "/")}`}
                  className="hover:text-zinc-950 dark:hover:text-white"
                >
                  {t.nav.explore}
                </Link>
              </li>
              {[["match","Find my card","智能选卡"],["radar","Radar","卡片动态"],["countries","Regions","地区"],["merchants","Merchants","商户"],["rankings","Rankings","排行榜"],["trust","Methodology","数据说明"]].map(([path,en,zh])=>
                <li key={path}><Link prefetch={false} href={localePath(locale,"/"+path)}>{locale==="zh"?zh:en}</Link></li>)}
              <li>
                <Link
                  href={`${localePath(locale, "/tools")}`}
                  className="hover:text-zinc-950 dark:hover:text-white"
                >
                  {t.nav.tools}
                </Link>
              </li>
              <li>
                <Link
                  href={`${localePath(locale, "/guides")}`}
                  className="hover:text-zinc-950 dark:hover:text-white"
                >
                  {t.nav.guides}
                </Link>
              </li>
              <li>
                <Link
                  href={`${localePath(locale, "/calculator")}`}
                  className="hover:text-zinc-950 dark:hover:text-white"
                >
                  {t.nav.calculator}
                </Link>
              </li>
              <li>
                <Link
                  href={`${localePath(locale, "/compare")}`}
                  className="hover:text-zinc-950 dark:hover:text-white"
                >
                  {t.nav.compare}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-wider text-zinc-900 dark:text-zinc-200">
              {t.footer.scenarios}
            </h3>
            <ul className="mt-2.5 space-y-1.5 text-xs text-zinc-600 dark:text-zinc-400">
              {SCENARIOS.map((s) => (
                <li key={s.slug}>
                  <Link
                    prefetch={false}
                    href={`${localePath(locale, `/scenarios/${s.slug}`)}`}
                    className="hover:text-zinc-950 dark:hover:text-white"
                  >
                    {s.shortLabel[locale]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-7 flex flex-col sm:flex-row items-center justify-between gap-2 border-t border-zinc-200/70 dark:border-zinc-800/80 pt-5 text-[11px] text-zinc-400 dark:text-zinc-500">
          <span>
            © 2026 {SITE_CONFIG.brandName}. {SITE_CONFIG.dataUpdatedLabel[locale]}.
          </span>
          <div className="flex flex-wrap items-center gap-2.5">
            <span>{SITE_CONFIG.domain}</span>
            <span>·</span>
            <a href="/llms.txt" className="hover:text-zinc-700 dark:hover:text-zinc-300">
              llms.txt
            </a>
            <span>·</span>
            <a href="/llms-full.txt" className="hover:text-zinc-700 dark:hover:text-zinc-300">
              llms-full.txt
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
