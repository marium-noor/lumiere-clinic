"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { TESTIMONIALS } from "@/lib/data";
import { Button } from "@/components/ui/Button";

export function Testimonials() {
  const [current, setCurrent] = useState(0);
  const testimonial = TESTIMONIALS[current];

  const prev = () =>
    setCurrent((c) => (c === 0 ? TESTIMONIALS.length - 1 : c - 1));
  const next = () =>
    setCurrent((c) => (c === TESTIMONIALS.length - 1 ? 0 : c + 1));

  return (
    <section className="bg-yellow-bg py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="font-serif text-3xl font-semibold leading-tight text-charcoal md:text-4xl lg:text-5xl">
              Proof in Every Transformation
            </h2>

            <div className="mt-8 flex gap-1">
              {Array.from({ length: testimonial.rating }).map((_, i) => (
                <Star
                  key={i}
                  className="h-5 w-5 fill-yellow-soft text-yellow-soft"
                />
              ))}
            </div>

            <blockquote className="mt-6 font-serif text-xl leading-relaxed text-charcoal md:text-2xl">
              &ldquo;{testimonial.quote}&rdquo;
            </blockquote>

            <div className="mt-6">
              <p className="font-semibold text-charcoal">{testimonial.name}</p>
              <p className="text-sm text-muted">{testimonial.role}</p>
            </div>

            <div className="mt-8 flex items-center gap-3">
              <button
                onClick={prev}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/20 transition-colors hover:border-sage hover:text-sage"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={next}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/20 transition-colors hover:border-sage hover:text-sage"
                aria-label="Next testimonial"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <Button href="/booking">Book Appointment</Button>
              <Button href="/services" variant="secondary">
                View Services
              </Button>
            </div>
          </div>

          <div className="relative aspect-[3/4] overflow-hidden rounded-3xl">
            <Image
              src={testimonial.image}
              alt={`${testimonial.name} transformation`}
              fill
              className="object-cover transition-opacity duration-500"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
