import Script from "next/script";
import { site } from "@/config/site";

/**
 * Google Tag Manager.
 * site.gtmId boşsa hiçbir script yüklenmez — sayfa hızı etkilenmez.
 * GA4, Google Ads dönüşümleri ve Meta Pixel/CAPI bu tek konteynerden yönetilir.
 * Consent Mode v2 varsayılanı "denied" olarak başlatılır; çerez onayı verilince güncellenir.
 */
export function GtmScript() {
  if (!site.gtmId) return null;
  return (
    <>
      <Script id="consent-default" strategy="beforeInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag('consent','default',{'ad_storage':'denied','ad_user_data':'denied','ad_personalization':'denied','analytics_storage':'denied','wait_for_update':500});
try{if(localStorage.getItem('barkyard-consent')==='accepted'){gtag('consent','update',{'ad_storage':'granted','ad_user_data':'granted','ad_personalization':'granted','analytics_storage':'granted'});}}catch(e){}`}
      </Script>
      <Script id="gtm" strategy="afterInteractive">
        {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});
var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';
j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${site.gtmId}');`}
      </Script>
    </>
  );
}

/**
 * Google etiketi (gtag.js) — Google Ads ve GA4, GTM kurulmadan tek script ile yüklenir.
 * site.googleAdsId ve site.ga4Id ikisi de boşsa hiçbir script yüklenmez.
 * Consent Mode v2 varsayılanı "denied" kalır (GtmScript ile aynı politika);
 * ziyaretçi ConsentBanner'da "Kabul et" deyince gtag('consent','update',…) ile güncellenir
 * (önceki ziyarette verilen onay aşağıdaki başlangıç script'inde hemen uygulanır).
 * Onay verilmeden Google Ads ve GA4 yalnızca çerezsiz sinyal alır; url_passthrough açıktır.
 * Dönüşüm ve GA4 olayları src/lib/track.ts içinden gönderilir.
 */
export function GoogleAdsScript() {
  const ids = [site.ga4Id, site.googleAdsId].filter(Boolean);
  if (ids.length === 0) return null;
  const consentDefault = site.gtmId
    ? ""
    : "gtag('consent','default',{'ad_storage':'denied','ad_user_data':'denied','ad_personalization':'denied','analytics_storage':'denied','wait_for_update':500});";
  const configs = ids.map((id) => `gtag('config','${id}');`).join("\n");
  return (
    <>
      <Script id="google-ads-init" strategy="beforeInteractive">
        {`window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){dataLayer.push(arguments);};
${consentDefault}
try{if(localStorage.getItem('barkyard-consent')==='accepted'){gtag('consent','update',{'ad_storage':'granted','ad_user_data':'granted','ad_personalization':'granted','analytics_storage':'granted'});}}catch(e){}
gtag('set','url_passthrough',true);
gtag('js',new Date());
${configs}`}
      </Script>
      <Script
        id="google-ads-gtag"
        src={`https://www.googletagmanager.com/gtag/js?id=${ids[0]}`}
        strategy="afterInteractive"
      />
    </>
  );
}

export function GtmNoScript() {
  if (!site.gtmId) return null;
  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${site.gtmId}`}
        height="0"
        width="0"
        style={{ display: "none", visibility: "hidden" }}
        title="Google Tag Manager"
      />
    </noscript>
  );
}
