import Link from "next/link";

import { services } from "@/content/services";
import { MoreLabel, Section, SectionHeading } from "@/components/ui";

/**
 * Hizmet sayfalarına iç bağlantı bloğu.
 * Hizmet dışı sayfalarda (tesis, hakkımızda) kullanılır; Google'ın hizmet sayfalarını
 * keşfetmesine ve önemini anlamasına yardımcı olur.
 */
export default function ServiceLinks({ title = "Hizmetlerimiz" }: { title?: string }) {
  return (
    <Section tone="paper" labelledBy="hizmet-linkleri-baslik">
      <SectionHeading id="hizmet-linkleri-baslik" title={title} />
      <ul className="mt-10 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
        {services.map((s) => (
          <li key={s.slug} className="flex">
            <Link
              href={`/${s.slug}/`}
              className="group flex w-full flex-col rounded-[var(--radius-card)] bg-white p-6 transition-shadow hover:shadow-[var(--shadow-lift)]"
            >
              <h3 className="text-[1.375rem]">{s.cardTitle}</h3>
              <p className="mt-3 flex-1 text-[16px] leading-relaxed text-ink-700">{s.cardSummary}</p>
              <MoreLabel />
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
