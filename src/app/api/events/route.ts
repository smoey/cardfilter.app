import { eventNames } from "@/lib/events";

// Best-effort counts, not unique visitors. Reuse PM2's rotated stdout log.
// Fixed event keys, one timer per process, no raw payload or identifier storage.
const counts = new Map<string, number>();
let timer: NodeJS.Timeout | undefined;
export function POST(request: Request) {
  if (process.env.NEXT_PUBLIC_USAGE_COUNTS !== "1")
    return new Response(null, { status: 404 });
  const name = request.headers.get("x-cardfilter-event");
  if (
    request.headers.get("sec-fetch-site") !== "same-origin" ||
    request.headers.get("dnt") === "1" ||
    request.headers.get("sec-gpc") === "1" ||
    !name ||
    !eventNames.some((key) => key === name)
  )
    return new Response(null, { status: 400 });
  counts.set(name, (counts.get(name) ?? 0) + 1);
  if (!timer) {
    timer = setTimeout(() => {
      console.info(
        "cardfilter:counts",
        JSON.stringify({
          end: new Date().toISOString(),
          events: Object.fromEntries(counts),
        }),
      );
      counts.clear();
      timer = undefined;
    }, 60000);
    timer.unref();
  }
  return new Response(null, { status: 204 });
}
