import Link from "next/link";
import { Sparkles } from "lucide-react";
import { SERVICES } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

const PACKAGES = SERVICES.filter((s) => s.category === "packages");

export function Promotions() {
  return (
    <section className="bg-sage-light/30 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          title="Special Packages & Promotions"
          subtitle="Save on curated treatment bundles designed for maximum results."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className="relative overflow-hidden rounded-2xl bg-white p-6 shadow-sm"
            >
              {pkg.id === "new-patient-special" && (
                <span className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-lime/30 px-3 py-1 text-xs font-semibold text-sage-dark">
                  <Sparkles className="h-3 w-3" />
                  Limited Offer
                </span>
              )}
              <h3 className="font-serif text-lg font-semibold text-charcoal">
                {pkg.name}
              </h3>
              <p className="mt-2 text-2xl font-semibold text-sage">
                {pkg.price}
              </p>
              <p className="mt-1 text-xs text-muted">{pkg.duration}</p>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                {pkg.description}
              </p>
              <Link
                href={`/booking?service=${pkg.id}`}
                className="mt-6 block text-center text-sm font-medium text-sage transition-colors hover:text-sage-dark"
              >
                Book this package →
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button href="/booking">Schedule Consultation</Button>
        </div>
      </div>
    </section>
  );
}
