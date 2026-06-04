import Image from "next/image";
import Link from "next/link";
import { Clock, ArrowRight } from "lucide-react";
import { SERVICES } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

const FEATURED = SERVICES.filter((s) =>
  ["hydrafacial", "botox-dysport", "microneedling", "glow-starter-pack"].includes(
    s.id
  )
);

export function FeaturedServices() {
  return (
    <section className="bg-cream py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          title="Featured Treatments"
          subtitle="Discover our most popular services designed to reveal your best skin."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURED.map((service) => (
            <div
              key={service.id}
              className="group overflow-hidden rounded-2xl bg-white shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-sage-light">
                <Image
                  src={
                    service.category === "injectables"
                      ? "https://images.unsplash.com/photo-1515377901643-ea5a28911f83?w=400&h=300&fit=crop"
                      : "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=400&h=300&fit=crop"
                  }
                  alt={service.name}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 25vw"
                />
              </div>
              <div className="p-6">
                <h3 className="font-serif text-lg font-semibold text-charcoal">
                  {service.name}
                </h3>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-lg font-semibold text-sage">
                    {service.price}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-muted">
                    <Clock className="h-3 w-3" />
                    {service.duration}
                  </span>
                </div>
                <p className="mt-3 line-clamp-2 text-sm text-muted">
                  {service.description}
                </p>
                <Link
                  href={`/booking?service=${service.id}`}
                  className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-sage transition-colors hover:text-sage-dark"
                >
                  Book now
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button href="/services" variant="secondary">
            View All Services
          </Button>
        </div>
      </div>
    </section>
  );
}
