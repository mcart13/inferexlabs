export async function initCalUi(namespace: string): Promise<void> {
  if (typeof window === "undefined") return;

  const { getCalApi } = await import("@calcom/embed-react");
  const cal = await getCalApi({ namespace });

  cal("ui", {
    cssVarsPerTheme: {
      light: { "cal-brand": "#ffbf00" },
      dark: { "cal-brand": "#ffbf00" }
    },
    hideEventTypeDetails: false,
    layout: "month_view"
  });

  // Track actual booking confirmations (not just button clicks)
  cal("on", {
    action: "bookingSuccessful",
    callback: (e) => {
      if (
        typeof window !== "undefined" &&
        (window as unknown as { dataLayer?: unknown[] }).dataLayer
      ) {
        const detail = e.detail as { data?: { booking?: { title?: string } } };
        (window as unknown as { dataLayer: unknown[] }).dataLayer.push({
          event: "booking_confirmed",
          booking_source: "cal_embed",
          booking_title: detail?.data?.booking?.title ?? "Discovery call"
        });
      }
    }
  });
}
