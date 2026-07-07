import type { Testimonial } from "@/lib/data/testimonials";

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <figure className="flex h-full flex-col border border-border bg-surface p-8">
      <blockquote className="flex-1">
        <p className="font-heading text-lg font-normal leading-relaxed text-ink sm:text-2xl">
          “{testimonial.quote}”
        </p>
      </blockquote>
      <figcaption className="mt-8 flex items-center gap-3 text-xs">
        <span aria-hidden className="h-px w-6 bg-accent" />
        <span className="font-medium text-ink">{testimonial.name}</span>
        <span className="text-ink-soft">— {testimonial.booked}</span>
      </figcaption>
    </figure>
  );
}
