/**
 * Dönüşüm sinyali gönderimi.
 *
 * Olaylar window.dataLayer'a yazılır (ileride GTM kurulursa oradan okunur).
 * site.ga4Id doluysa aynı olay gtag ile GA4'e de gönderilir; WhatsApp ve
 * telefon tıklamaları ayrıca Google Ads dönüşümü olarak gönderilir.
 * Çerez kullanımı ConsentBanner'daki onaya bağlıdır (Consent Mode v2).
 *
 * Tanımlı olaylar:
 *   whatsapp_click          WhatsApp bağlantısına tıklama
 *   phone_click             Telefon bağlantısına tıklama
 *   directions_click        Yol tarifi / harita bağlantısı
 *   lead_form_whatsapp_open İletişim formu doğrulandı ve WhatsApp açıldı
 *   service_page_view       Hizmet sayfası görüntülendi (sayfa başına bir kez)
 *
 * Her bağlantıda tek bir onClick vardır; aynı etkileşim iki event üretmez.
 */

import { site } from "@/config/site";

export type EventName =
  | "whatsapp_click"
  | "phone_click"
  | "directions_click"
  | "lead_form_whatsapp_open"
  | "service_page_view";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function track(event: EventName, params: Record<string, string> = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event,
    ...params,
    page_path: window.location.pathname,
  });

  // GA4 olayı (onay yoksa çerezsiz sinyal olarak gider).
  if (site.ga4Id && typeof window.gtag === "function") {
    window.gtag("event", event, {
      ...params,
      page_path: window.location.pathname,
      send_to: site.ga4Id,
    });
  }

  // Google Ads dönüşümleri. Aynı tıklama tek dönüşüm üretir;
  // GA4'ten ayrıca içe aktarılmamalıdır (çift sayım).
  const label =
    event === "whatsapp_click" || event === "lead_form_whatsapp_open"
      ? site.googleAdsLabels.whatsapp
      : event === "phone_click"
        ? site.googleAdsLabels.phone
        : "";
  if (site.googleAdsId && label && typeof window.gtag === "function") {
    window.gtag("event", "conversion", { send_to: `${site.googleAdsId}/${label}` });
  }
}
