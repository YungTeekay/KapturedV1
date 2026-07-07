import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/Hero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import TestimonialCard from "@/components/TestimonialCard";
import Button from "@/components/Button";
import { SERVICES } from "@/lib/data/services";
import { TESTIMONIALS } from "@/lib/data/testimonials";
import { getFeatured } from "@/lib/data/portfolio";
import { CATEGORY_LABELS } from "@/lib/data/categories";

const SECTION = "mx-auto max-w-content px-6 lg:px-16";

export default function HomePage() {
  const featured = getFeatured();

  return (
    <>
      <Hero />

      {/* Intro / philosophy */}
      <section className={`${SECTION} py-24 sm:py-32`}>
        <Reveal>
          <p className="max-w-3xl font-heading text-2xl font-normal leading-relaxed text-ink sm:text-3xl">
            Kaptured is a small studio built around a simple idea: the best
            images are the ones that feel true. No spectacle, no rush — just a
            steady eye on the moments that were always going to matter.
          </p>
        </Reveal>
      </section>

      {/* Services strip */}
      <section className={`${SECTION} pb-24 sm:pb-32`}>
        <Reveal>
          <SectionHeading
            eyebrow="What I shoot"
            title="Four things, done properly."
            intro="Every shoot is different, but it usually falls into one of these. Follow any of them into the full portfolio."
          />
        </Reveal>
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, i) => (
            <Reveal key={service.slug} delay={i * 0.06}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Selected work */}
      <section className="border-t border-border bg-surface/40">
        <div className={`${SECTION} py-24 sm:py-32`}>
          <Reveal>
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <SectionHeading
                eyebrow="Selected work"
                title="A taste of the portfolio."
              />
              <Button href="/portfolio" variant="ghost" className="shrink-0">
                View everything →
              </Button>
            </div>
          </Reveal>

          <div className="mt-14 columns-1 gap-6 sm:columns-2 lg:columns-3">
            {featured.map((item, i) => (
              <Reveal key={item.id} delay={(i % 3) * 0.05} className="mb-6 block break-inside-avoid">
                <Link
                  href={`/portfolio?category=${item.category}`}
                  className="group block overflow-hidden border border-border bg-surface"
                  aria-label={`${item.title} — see more ${CATEGORY_LABELS[item.category]}`}
                >
                  <div
                    className="relative w-full"
                    style={{ aspectRatio: `${item.width} / ${item.height}` }}
                  >
                    <Image
                      src={item.imageUrl}
                      alt={item.alt}
                      fill
                      loading="lazy"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                    <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-4 text-xs font-medium text-bg opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      {CATEGORY_LABELS[item.category]}
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Social proof */}
      <section className={`${SECTION} py-24 sm:py-32`}>
        <Reveal>
          <SectionHeading eyebrow="In their words" title="Quietly recommended." />
        </Reveal>
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.id} delay={i * 0.06} className="h-full">
              <TestimonialCard testimonial={t} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Closing CTA band */}
      <section className="border-t border-border bg-ink">
        <div className={`${SECTION} py-24 text-center sm:py-32`}>
          <Reveal>
            <h2 className="mx-auto max-w-2xl font-heading text-3xl font-normal leading-tight text-bg sm:text-5xl">
              If the date’s in mind, let’s talk.
            </h2>
            <div className="mt-10 flex justify-center">
              <Button
                href="/contact"
                variant="secondary"
                size="lg"
                className="!border-bg !text-bg hover:!bg-bg hover:!text-ink"
              >
                Get in Touch
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
