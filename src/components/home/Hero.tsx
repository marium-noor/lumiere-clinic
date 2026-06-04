import Image from "next/image";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import { CLINIC } from "@/lib/constants";
import { Button } from "@/components/ui/Button";

const HERO_CHECKS = [
  "Personalized treatment",
  "Expert practitioners",
  "Holistic approach",
];

const TREATMENT_LABELS = [
  { label: "Hair Restoration", top: "18%", left: "55%" },
  { label: "Natural Formula", top: "42%", left: "62%" },
  { label: "Fotona Micropeel", top: "58%", left: "48%" },
];

export function Hero() {
  return (
    <section className="hero-pattern relative min-h-screen overflow-hidden pt-24">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-6 py-12 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:py-20">
        <div className="animate-fade-in-up">
          <h1 className="font-serif text-4xl font-semibold leading-tight text-charcoal md:text-5xl lg:text-6xl">
            {CLINIC.tagline}
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">
            {CLINIC.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="/booking" size="lg">
              Book Appointment
            </Button>
            <Button href="/services" variant="secondary" size="lg">
              View Services
            </Button>
          </div>

          <ul className="mt-10 space-y-3">
            {HERO_CHECKS.map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm text-charcoal">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-sage-light">
                  <Check className="h-3 w-3 text-sage" strokeWidth={3} />
                </span>
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-10 flex items-center gap-4">
            <div className="flex -space-x-3">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-10 w-10 overflow-hidden rounded-full border-2 border-white bg-cream-dark"
                >
                  <Image
                    src={`https://i.pravatar.cc/80?img=${i + 10}`}
                    alt=""
                    width={40}
                    height={40}
                    className="h-full w-full object-cover"
                  />
                </div>
              ))}
            </div>
            <p className="text-sm text-muted">
              <span className="font-semibold text-charcoal">300+</span> individuals
              who have trusted Lumière
            </p>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
          <div className="relative aspect-[3/4] overflow-hidden rounded-3xl">
            <Image
              src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=800&h=1000&fit=crop"
              alt="Woman receiving aesthetic skincare treatment"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            {TREATMENT_LABELS.map((item) => (
              <div
                key={item.label}
                className="absolute hidden sm:block"
                style={{ top: item.top, left: item.left }}
              >
                <span className="rounded-full border border-white/80 bg-white/20 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Philosophy() {
  return (
    <section className="bg-cream py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="font-serif text-3xl font-semibold leading-tight text-charcoal md:text-4xl lg:text-5xl">
              Embrace Your Inner Peace and Discover True Beauty at Lumière
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              At Lumière, we believe true beauty begins with inner wellness. Our
              serene Chicago clinic combines advanced medical aesthetics with a
              holistic approach — so every visit feels like a ritual of self-care,
              not just a procedure.
            </p>
            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-sage transition-colors hover:text-sage-dark"
            >
              Learn about our philosophy
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div className="aspect-square overflow-hidden rounded-full">
              <Image
                src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&h=600&fit=crop"
                alt="Esthetician performing facial treatment"
                width={500}
                height={500}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
