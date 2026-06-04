import type { Metadata } from "next";
import Image from "next/image";
import { TEAM, VALUES } from "@/lib/data";
import { CLINIC } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Lumière Skin & Aesthetics — our mission, values, and licensed team of aesthetic professionals in Chicago.",
};

export default function AboutPage() {
  return (
    <div className="pt-24">
      <section className="hero-pattern py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <h1 className="font-serif text-4xl font-semibold text-charcoal md:text-5xl">
              About Lumière
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              Founded in the heart of Chicago, Lumière Skin & Aesthetics was
              created with a simple vision: to deliver medical-grade aesthetic
              treatments in an environment that feels as nurturing as a luxury
              spa.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              Our clinic at {CLINIC.address.full} is a sanctuary where science
              meets serenity. Every treatment is guided by our commitment to
              safety, transparency, and results that look naturally beautiful.
            </p>
            <Button href="/booking" className="mt-8">
              Schedule a Visit
            </Button>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
            <Image
              src="https://images.unsplash.com/photo-1629909613654-28e377c37b62?w=800&h=600&fit=crop"
              alt="Lumière clinic interior"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            title="Our Mission & Values"
            subtitle="We believe everyone deserves to feel confident in their skin."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((value) => (
              <div
                key={value.title}
                className="rounded-2xl bg-white p-6 shadow-sm"
              >
                <h3 className="font-serif text-lg font-semibold text-charcoal">
                  {value.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sage-light/50 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            title="Meet Our Team"
            subtitle="Licensed professionals dedicated to your aesthetic wellness."
          />
          <div className="grid gap-8 md:grid-cols-3">
            {TEAM.map((member) => (
              <div
                key={member.name}
                className="overflow-hidden rounded-2xl bg-white shadow-sm"
              >
                <div className="relative aspect-[4/5]">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-6">
                  <p className="text-xs font-medium uppercase tracking-wider text-sage">
                    {member.credentials}
                  </p>
                  <h3 className="mt-1 font-serif text-xl font-semibold text-charcoal">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-muted">
                    {member.role}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 text-center lg:py-20">
        <div className="mx-auto max-w-2xl px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-semibold text-charcoal">
            Ready to begin your journey?
          </h2>
          <p className="mt-4 text-muted">
            Book a complimentary consultation and discover what Lumière can do for
            you.
          </p>
          <Button href="/booking" className="mt-8">
            Book Consultation
          </Button>
        </div>
      </section>
    </div>
  );
}
