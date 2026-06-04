import Image from "next/image";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { CLINIC } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export function ContactSection() {
  return (
    <section className="bg-cream py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          title="Visit Us in Chicago"
          subtitle="Located in the heart of the city, our clinic offers a serene escape for your aesthetic journey."
        />

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="overflow-hidden rounded-3xl">
            <iframe
              src={CLINIC.mapEmbedUrl}
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Lumière Skin & Aesthetics location"
              className="h-full min-h-[300px] w-full"
            />
          </div>

          <div className="flex flex-col justify-center rounded-3xl bg-white p-8 shadow-sm lg:p-10">
            <h3 className="font-serif text-2xl font-semibold text-charcoal">
              {CLINIC.name}
            </h3>

            <ul className="mt-6 space-y-4">
              <li className="flex items-start gap-3 text-sm text-muted">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-sage" />
                {CLINIC.address.full}
              </li>
              <li>
                <a
                  href={CLINIC.phoneHref}
                  className="flex items-center gap-3 text-sm text-muted transition-colors hover:text-sage"
                >
                  <Phone className="h-5 w-5 shrink-0 text-sage" />
                  {CLINIC.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CLINIC.email}`}
                  className="flex items-center gap-3 text-sm text-muted transition-colors hover:text-sage"
                >
                  <Mail className="h-5 w-5 shrink-0 text-sage" />
                  {CLINIC.email}
                </a>
              </li>
            </ul>

            <div className="mt-6 border-t border-charcoal/10 pt-6">
              <div className="flex items-center gap-2 text-sm font-medium text-charcoal">
                <Clock className="h-4 w-4 text-sage" />
                Business Hours
              </div>
              <ul className="mt-3 space-y-1">
                {CLINIC.hours.map((h) => (
                  <li key={h.days} className="text-sm text-muted">
                    <span className="font-medium text-charcoal">{h.days}:</span>{" "}
                    {h.time}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/booking">Book Appointment</Button>
              <Button href="/contact" variant="secondary">
                Contact Us
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function BookingCTA() {
  return (
    <section className="relative overflow-hidden py-20 lg:py-28">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1515377901643-ea5a28911f83?w=1600&h=600&fit=crop"
          alt=""
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-charcoal/60" />
      </div>

      <div className="relative mx-auto max-w-3xl px-6 text-center lg:px-8">
        <h2 className="font-serif text-3xl font-semibold text-white md:text-4xl lg:text-5xl">
          Book an Appointment
        </h2>
        <p className="mt-4 text-lg text-white/80">
          Choose your ritual, and we&apos;ll prepare the rest.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button href="/booking" size="lg">
            Schedule Now
          </Button>
          <Button href={CLINIC.phoneHref} variant="secondary" size="lg">
            Call Now
          </Button>
        </div>
      </div>
    </section>
  );
}
