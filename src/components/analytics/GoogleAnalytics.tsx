"use client";

import { Suspense, useEffect, useRef } from "react";
import Script from "next/script";
import { usePathname, useSearchParams } from "next/navigation";
import {
  GA_MEASUREMENT_ID,
  trackContactClick,
  trackPageView,
} from "@/lib/analytics";

function AnalyticsRouteAndContactTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const lastTrackedUrlRef = useRef<string>("");

  // Track SPA navigations accurately without duplicate page_view firings
  useEffect(() => {
    if (!GA_MEASUREMENT_ID) return;
    const query = searchParams.toString();
    const fullPath = query ? `${pathname}?${query}` : pathname;
    const absoluteUrl = `${window.location.origin}${fullPath}`;

    if (lastTrackedUrlRef.current === absoluteUrl) return;
    lastTrackedUrlRef.current = absoluteUrl;

    // Defer slightly so document.title reflects the new App Router route metadata
    const timer = window.setTimeout(() => {
      trackPageView(absoluteUrl, document.title);
    }, 60);

    return () => window.clearTimeout(timer);
  }, [pathname, searchParams]);

  // Passive delegated listener for outbound WhatsApp, Phone, Email & Maps clicks (zero PII)
  useEffect(() => {
    if (!GA_MEASUREMENT_ID) return;

    const onDocumentClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;

      const href = anchor.getAttribute("href") || "";
      const currentPath = window.location.pathname;

      if (href.startsWith("https://wa.me/")) {
        trackContactClick("whatsapp", currentPath);
      } else if (href.startsWith("tel:")) {
        trackContactClick("phone", currentPath);
      } else if (href.startsWith("mailto:")) {
        trackContactClick("email", currentPath);
      } else if (
        href.includes("maps.app.goo.gl") ||
        href.includes("google.com/maps")
      ) {
        trackContactClick("maps", currentPath);
      }
    };

    document.addEventListener("click", onDocumentClick, { passive: true });
    return () => document.removeEventListener("click", onDocumentClick);
  }, []);

  return null;
}

export function GoogleAnalytics() {
  if (!GA_MEASUREMENT_ID) {
    return null;
  }

  return (
    <>
      <Script id="ga4-consent-and-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('consent', 'default', {
            analytics_storage: 'granted',
            ad_storage: 'denied',
            ad_user_data: 'denied',
            ad_personalization: 'denied',
            functionality_storage: 'granted',
            security_storage: 'granted'
          });
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}', {
            send_page_view: false,
            anonymize_ip: true
          });
        `}
      </Script>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Suspense fallback={null}>
        <AnalyticsRouteAndContactTracker />
      </Suspense>
    </>
  );
}
