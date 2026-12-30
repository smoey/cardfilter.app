// A host can connect its consent-managed analytics tag to this allowlist.
// Never emit query strings, saved slugs, region, spend or free-form input.
export const eventNames = [
  "match_started",
  "match_completed",
  "match_empty",
  "report_shared",
  "report_saved",
  "card_saved",
  "compare_created",
  "calculator_used",
  "search",
  "search_no_result",
  "filter_used",
  "apply_clicked",
  "card_view",
] as const;
type EventName = (typeof eventNames)[number];
export function track(event: EventName) {
  if (typeof window === "undefined" || navigator.doNotTrack === "1") return;
  if ("globalPrivacyControl" in navigator && navigator.globalPrivacyControl)
    return;
  window.dispatchEvent(
    new CustomEvent("cardfilter:event", { detail: { event } }),
  );
  if (process.env.NEXT_PUBLIC_USAGE_COUNTS === "1") {
    void fetch("/api/events", {
      method: "POST",
      credentials: "omit",
      referrerPolicy: "no-referrer",
      headers: { "X-CardFilter-Event": event },
      keepalive: true,
    }).catch(() => {
      /* Metrics never block a user action. */
    });
  }
}
