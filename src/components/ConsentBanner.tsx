"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { site } from "@/config/site";

/**
 * Çerez onay şeridi (Consent Mode v2).
 * Google etiketi varsayılan "denied" ile yüklenir (bkz. Gtm.tsx); burada
 * "Kabul et" denince izinler "granted"e çekilir. Tercih localStorage'da tutulur;
 * sonraki ziyaretlerde Gtm.tsx'teki başlangıç script'i onayı sayfa yüklenmeden uygular.
 * Ölçüm ID'si yoksa şerit hiç gösterilmez.
 */
export const CONSENT_KEY = "barkyard-consent";

const GRANTED = {
  ad_storage: "granted",
  ad_user_data: "granted",
  ad_personalization: "granted",
  analytics_storage: "granted",
} as const;

type GtagWindow = Window & { gtag?: (...args: unknown[]) => void };

export default function ConsentBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!site.googleAdsId && !site.ga4Id && !site.gtmId) return;
    try {
      if (localStorage.getItem(CONSENT_KEY) === null) setOpen(true);
    } catch {
      /* localStorage kapalıysa şerit gösterilmez, izinler "denied" kalır */
    }
  }, []);

  const choose = (value: "accepted" | "rejected") => {
    try {
      localStorage.setItem(CONSENT_KEY, value);
    } catch {
      /* yazılamazsa yalnızca bu sayfa için geçerli olur */
    }
    if (value === "accepted") (window as GtagWindow).gtag?.("consent", "update", GRANTED);
    setOpen(false);
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-label="Çerez tercihi"
      className="fixed inset-x-0 bottom-0 z-50 px-4 pb-4"
      style={{ paddingBottom: "calc(env(safe-area-inset-bottom) + 1rem)" }}
    >
      <div className="mx-auto flex max-w-3xl flex-col gap-3 rounded-2xl border border-ink-900/10 bg-paper-50 p-4 shadow-lg sm:flex-row sm:items-center">
        <p className="flex-1 text-[15px] text-ink-900/80">
          Site kullanımını ve reklamlarımızın performansını ölçmek için çerez kullanmak
          istiyoruz. Reddederseniz ölçüm çerezi kaydedilmez.{" "}
          <Link href="/kvkk/" className="font-semibold text-forest-800 underline">
            KVKK ve Gizlilik
          </Link>
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => choose("rejected")}
            className="min-h-11 flex-1 rounded-full border-2 border-forest-800 px-5 text-[15px] font-semibold text-forest-800 sm:flex-none"
          >
            Reddet
          </button>
          <button
            type="button"
            onClick={() => choose("accepted")}
            className="min-h-11 flex-1 rounded-full bg-forest-800 px-5 text-[15px] font-semibold text-paper-50 sm:flex-none"
          >
            Kabul et
          </button>
        </div>
      </div>
    </div>
  );
}
