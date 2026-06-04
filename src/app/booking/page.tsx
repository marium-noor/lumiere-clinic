import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import { BookingForm } from "@/components/forms/BookingForm";
import { CLINIC } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Book Appointment",
  description: "Schedule your appointment at Lumière Skin & Aesthetics in Chicago.",
};

export default function BookingPage() {
  return (
    <div className="pt-24">
      <section className="bg-yellow-bg py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 text-center lg:px-8">
          <h1 className="font-serif text-4xl font-semibold text-charcoal md:text-5xl">
            Book an Appointment
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted">
            Choose your ritual, and we&apos;ll prepare the rest. Fill out the form
            below and we&apos;ll confirm your appointment within 24 hours.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:px-8">
          <div className="rounded-3xl bg-white p-8 shadow-sm lg:p-10">
            <Suspense fallback={<div className="text-muted">Loading form...</div>}>
              <BookingForm />
            </Suspense>
          </div>

          <div className="flex flex-col gap-8">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
              <Image
                src="https://images.unsplash.com/photo-1515377901643-ea5a28911f83?w=800&h=600&fit=crop"
                alt="Facial treatment at Lumière"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>

            <div className="rounded-2xl bg-sage-light p-8">
              <h3 className="font-serif text-xl font-semibold text-charcoal">
                Prefer to call?
              </h3>
              <p className="mt-3 text-sm text-muted">
                Our team is available during business hours to help you schedule
                your visit.
              </p>
              <a
                href={CLINIC.phoneHref}
                className="mt-4 inline-block text-lg font-semibold text-sage hover:text-sage-dark"
              >
                {CLINIC.phone}
              </a>
              <ul className="mt-6 space-y-2">
                {CLINIC.hours.map((h) => (
                  <li key={h.days} className="text-sm text-muted">
                    <span className="font-medium text-charcoal">{h.days}:</span>{" "}
                    {h.time}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
