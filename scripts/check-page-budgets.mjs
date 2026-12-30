// Measure the actual standalone package. Warn on regressions without blocking a hotfix.
import { appendFileSync, readdirSync, readFileSync, statSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { join } from "node:path";

const app = ".next/standalone/.next/server/app";
const files = readdirSync(app, { recursive: true });
const lines = [
  "### Static page sizes",
  "| Page | HTML (KiB) | HTML gzip (KiB) | RSC (KiB) |",
  "| --- | ---: | ---: | ---: |",
];
const budgets = {
  "": 400,
  "/calculator": 500,
  "/favorites": 150,
  "/tools/net-cashback": 500,
};
for (const locale of ["en", "zh"]) {
  for (const [route, budget] of Object.entries(budgets)) {
    const page = locale + route;
    const html = readFileSync(join(app, page + ".html"));
    const rsc = statSync(join(app, page + ".rsc")).size;
    lines.push(
      `| /${page} | ${(html.length / 1024).toFixed(1)} | ${(gzipSync(html).length / 1024).toFixed(1)} | ${(rsc / 1024).toFixed(1)} |`,
    );
    if (html.length > budget * 1024)
      console.warn(`::warning::/${page} exceeds ${budget} KiB HTML budget`);
  }
}
let total = 0;
for (const file of files.filter((f) => f.endsWith(".html"))) {
  const { size } = statSync(join(app, file));
  total += size;
  if (size > 1024 ** 2) console.warn(`::warning::${file} exceeds 1 MiB`);
}
const archive = statSync("cardfilter.tar.gz").size;
lines.push(
  "",
  `Total HTML ${(total / 1024 ** 2).toFixed(1)} MiB · Release archive ${(archive / 1024 ** 2).toFixed(1)} MiB`,
  "",
);
const report = lines.join("\n");
console.log(report);
if (process.env.GITHUB_STEP_SUMMARY)
  appendFileSync(process.env.GITHUB_STEP_SUMMARY, report);
