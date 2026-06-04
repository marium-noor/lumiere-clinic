import type { Metadata } from "next";
import { SERVICES, SERVICE_CATEGORIES } from "@/lib/data";
import { ServiceCard } from "@/components/services/ServiceCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore our facial treatments, injectables, body treatments, and special packages at Lumière Skin & Aesthetics.",
};

export default function ServicesPage() {
  return (
    <div className="pt-24">
      <section className="bg-yellow-bg py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 text-center lg:px-8">
          <h1 className="font-serif text-4xl font-semibold text-charcoal md:text-5xl">
            Our Services
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted">
            From rejuvenating facials to advanced injectables, every treatment is
            performed by licensed professionals using premium products.
          </p>
          <Button href="/booking" className="mt-8">
            Book Appointment
          </Button>
        </div>
      </section>

      {SERVICE_CATEGORIES.map((category) => {
        const items = SERVICES.filter((s) => s.category === category.id);
        return (
          <section
            key={category.id}
            id={category.id}
            className="py-16 lg:py-20 even:bg-sage-light/30"
          >
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
              <SectionHeading title={category.label} align="left" className="mb-10" />
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((service) => (
                  <ServiceCard key={service.id} service={service} />
                ))}
              </div>
            </div>
          </section>
        );
      })}

      <section className="bg-charcoal py-16 text-center lg:py-20">
        <div className="mx-auto max-w-2xl px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-semibold text-white">
            Not sure which treatment is right for you?
          </h2>
          <p className="mt-4 text-white/70">
            Schedule a complimentary consultation and our experts will create a
            personalized plan for your skin goals.
          </p>
          <Button href="/booking" className="mt-8">
            Schedule Consultation
          </Button>
        </div>
      </section>
    </div>
  );
}
