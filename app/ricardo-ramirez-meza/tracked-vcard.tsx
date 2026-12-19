"use client";

import { useEffect, useRef, type MouseEvent, type ReactNode } from "react";
import { pushDataLayerEvent } from "@/lib/analytics";
import { CONSENT_EVENT, getConsent } from "@/lib/consent";

export function TrackedVCard({ children }: { children: ReactNode }) {
  const viewed = useRef(false);

  useEffect(() => {
    function trackView() {
      if (viewed.current || !getConsent()?.analytics) return;
      viewed.current = true;
      pushDataLayerEvent({ event: "view_vcard", page_type: "digital_card" });
    }

    trackView();
    window.addEventListener(CONSENT_EVENT, trackView);
    return () => window.removeEventListener(CONSENT_EVENT, trackView);
  }, []);

  function trackClick(event: MouseEvent<HTMLElement>) {
    if (!(event.target instanceof Element)) return;
    const link = event.target.closest(':is(a, button)[id^="vcard-"]');
    if (!link || !getConsent()?.analytics) return;

    pushDataLayerEvent({
      event: "vcard_click",
      page_type: "digital_card",
      element_id: link.id,
      contact_action: link.id.slice("vcard-".length).replaceAll("-", "_"),
    });
  }

  return (
    <article onClickCapture={trackClick} className="relative w-full max-w-md rounded-3xl border bg-background p-5 text-center shadow-xl shadow-primary/10 sm:p-8">
      {children}
    </article>
  );
}
