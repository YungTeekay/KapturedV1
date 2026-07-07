import Link from "next/link";
import { Instagram, Facebook, MessageCircle, Mail, Phone } from "lucide-react";
import { CATEGORIES } from "@/lib/data/categories";
import { SITE } from "@/lib/data/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-bg">
      <div className="mx-auto max-w-content px-6 py-16 lg:px-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <p className="font-heading text-2xl text-ink">Kaptured</p>
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-ink-soft">
              A small studio for events, property, milestones and the view from
              above. {SITE.serviceArea}.
            </p>
          </div>

          {/* Services */}
          <nav aria-label="Services">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-ink">
              Services
            </h2>
            <ul className="mt-4 space-y-2.5">
              {CATEGORIES.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/portfolio?category=${c.slug}`}
                    className="text-xs text-ink-soft transition-colors duration-200 hover:text-accent-strong"
                  >
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact + social */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-ink">
              Get in touch
            </h2>
            <ul className="mt-4 space-y-2.5 text-xs text-ink-soft">
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="inline-flex items-center gap-2 transition-colors duration-200 hover:text-accent-strong"
                >
                  <Mail size={16} strokeWidth={1.5} /> {SITE.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${SITE.phoneE164}`}
                  className="inline-flex items-center gap-2 transition-colors duration-200 hover:text-accent-strong"
                >
                  <Phone size={16} strokeWidth={1.5} /> {SITE.phoneDisplay}
                </a>
              </li>
            </ul>
            <ul className="mt-5 flex items-center gap-4">
              <li>
                <a
                  href={SITE.instagram}
                  aria-label="Kaptured on Instagram"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink-soft transition-colors duration-200 hover:text-accent-strong"
                >
                  <Instagram size={20} strokeWidth={1.5} />
                </a>
              </li>
              <li>
                <a
                  href={SITE.facebook}
                  aria-label="Kaptured on Facebook"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink-soft transition-colors duration-200 hover:text-accent-strong"
                >
                  <Facebook size={20} strokeWidth={1.5} />
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${SITE.whatsapp}`}
                  aria-label="Message Kaptured on WhatsApp"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink-soft transition-colors duration-200 hover:text-accent-strong"
                >
                  <MessageCircle size={20} strokeWidth={1.5} />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-border pt-6 text-xs text-ink-soft sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} Kaptured. All rights reserved.
          </p>
          <p className="text-ink-soft/80">
            Placeholder imagery &amp; copy — a mockup, not final content.
          </p>
        </div>
      </div>
    </footer>
  );
}
