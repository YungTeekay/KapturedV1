import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/lib/data/services";

interface ServiceCardProps {
  service: Service;
}

export default function ServiceCard({ service }: ServiceCardProps) {
  return (
    <Link
      href={`/portfolio?category=${service.slug}`}
      className="group block border border-border bg-surface transition-colors duration-300 hover:border-accent"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <Image
          src={service.imageUrl}
          alt={service.alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex items-start justify-between gap-3 p-6">
        <div>
          <h3 className="font-heading text-2xl font-normal leading-snug">
            {service.title}
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-ink-soft">
            {service.copy}
          </p>
        </div>
        <ArrowUpRight
          size={20}
          strokeWidth={1.5}
          className="mt-1 shrink-0 text-ink-soft transition-colors duration-200 group-hover:text-accent-strong"
        />
      </div>
    </Link>
  );
}
