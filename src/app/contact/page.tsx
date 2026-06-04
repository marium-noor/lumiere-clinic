import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock, Navigation } from "lucide-react";
import { ContactForm } from "@/components/forms/ContactForm";
import { CLINIC } from "@/lib/constants";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${CLINIC.name}. Call ${CLINIC.phone} or visit us at ${CLINIC.address.full}.`,
};

export default function ContactPage() {
  return (
    <div className="pt-24">
      <section className="bg-yellow-bg py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 text-center lg:px-8">
          <h1 className="font-serif text-4xl font-semibold text-charcoal md:text-5xl">
            Contact Us
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted">
            We&apos;d love to hear from you. Reach out with questions, or visit
            us at our Chicago clinic.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-5 lg:px-8">
          <div className="lg:col-span-3">
            <div className="rounded-3xl bg-white p-8 shadow-sm lg:p-10">
              <h2 className="font-serif text-2xl font-semibold text-charcoal">
                Send Us a Message
              </h2>
              <p className="mt-2 text-sm text-muted">
                Fill out the form and we&apos;ll respond within one business day.
              </p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-2">
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <h3 className="font-serif text-lg font-semibold text-charcoal">
                Get in Touch
              </h3>
              <ul className="mt-4 space-y-4">
                <li>
                  <a
                    href={CLINIC.phoneHref}
                    className="flex items-center gap-3 text-sm text-muted transition-colors hover:text-sage"
                  >
                    <Phone className="h-5 w-5 text-sage" />
                    {CLINIC.phone}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${CLINIC.email}`}
                    className="flex items-center gap-3 text-sm text-muted transition-colors hover:text-sage"
                  >
                    <Mail className="h-5 w-5 text-sage" />
                    {CLINIC.email}
                  </a>
                </li>
                <li className="flex items-start gap-3 text-sm text-muted">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-sage" />
                  {CLINIC.address.full}
                </li>
              </ul>
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(CLINIC.address.full)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-sage hover:text-sage-dark"
              >
                <Navigation className="h-4 w-4" />
                Get Directions
              </a>
            </div>

            <div className="rounded-2xl bg-sage-light p-6">
              <div className="flex items-center gap-2 font-medium text-charcoal">
                <Clock className="h-5 w-5 text-sage" />
                Business Hours
              </div>
              <ul className="mt-4 space-y-2">
                {CLINIC.hours.map((h) => (
                  <li key={h.days} className="text-sm text-muted">
                    <span className="font-medium text-charcoal">{h.days}:</span>{" "}
                    {h.time}
                  </li>
                ))}
              </ul>
            </div>

            <Button href="/booking" className="w-full">
              Book Appointment
            </Button>
          </div>
        </div>
      </section>

      <section className="pb-16 lg:pb-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="overflow-hidden rounded-3xl">
            <iframe
              src={CLINIC.mapEmbedUrl}
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Lumière Skin & Aesthetics on Google Maps"
              className="w-full"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
