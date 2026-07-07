import { Mail, Phone, MessageCircle, Instagram, Facebook, MapPin } from "lucide-react";
import { SITE } from "@/lib/data/site";

/** Direct-contact panel shown alongside the form. Icon-only links carry aria-labels. */
export default function ContactInfoPanel() {
  return (
    <aside className="border border-border bg-surface p-8">
      <h2 className="font-heading text-2xl font-normal">Prefer to reach out directly?</h2>
      <p className="mt-2 text-xs leading-relaxed text-ink-soft">
        Message any way that suits you — I usually reply within a day.
      </p>

      <ul className="mt-8 space-y-5 text-base">
        <li>
          <a
            href={`mailto:${SITE.email}`}
            className="inline-flex items-center gap-3 text-ink transition-colors duration-200 hover:text-accent-strong"
          >
            <Mail size={20} strokeWidth={1.5} className="shrink-0 text-ink-soft" />
            {SITE.email}
          </a>
        </li>
        <li>
          <a
            href={`tel:${SITE.phoneE164}`}
            className="inline-flex items-center gap-3 text-ink transition-colors duration-200 hover:text-accent-strong"
          >
            <Phone size={20} strokeWidth={1.5} className="shrink-0 text-ink-soft" />
            {SITE.phoneDisplay}
          </a>
        </li>
        <li className="flex items-start gap-3 text-ink-soft">
          <MapPin size={20} strokeWidth={1.5} className="mt-0.5 shrink-0" />
          <span className="text-xs leading-relaxed">{SITE.serviceArea}</span>
        </li>
      </ul>

      <a
        href={`https://wa.me/${SITE.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-sm border border-ink px-6 py-3.5 text-xs font-medium text-ink transition-colors duration-200 hover:bg-ink hover:text-bg"
      >
        <MessageCircle size={20} strokeWidth={1.5} />
        Message on WhatsApp
      </a>

      <div className="mt-8 border-t border-border pt-6">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink">
          Follow along
        </p>
        <div className="mt-4 flex items-center gap-5">
          <a
            href={SITE.instagram}
            aria-label="Kaptured on Instagram"
            target="_blank"
            rel="noopener noreferrer"
            className="text-ink-soft transition-colors duration-200 hover:text-accent-strong"
          >
            <Instagram size={24} strokeWidth={1.5} />
          </a>
          <a
            href={SITE.facebook}
            aria-label="Kaptured on Facebook"
            target="_blank"
            rel="noopener noreferrer"
            className="text-ink-soft transition-colors duration-200 hover:text-accent-strong"
          >
            <Facebook size={24} strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </aside>
  );
}
