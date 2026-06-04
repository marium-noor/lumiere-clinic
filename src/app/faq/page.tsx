import type { Metadata } from "next";
import { FAQS } from "@/lib/data";
import { FAQItem } from "@/components/faq/FAQItem";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Frequently asked questions about consultations, treatments, payment, and policies at Lumière Skin & Aesthetics.",
};

const CATEGORIES = [...new Set(FAQS.map((f) => f.category))];

export default function FAQPage() {
  return (
    <div className="pt-24">
      <section className="bg-yellow-bg py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 text-center lg:px-8">
          <h1 className="font-serif text-4xl font-semibold text-charcoal md:text-5xl">
            Frequently Asked Questions
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted">
            Everything you need to know before your visit. Can&apos;t find your
            answer? Contact us — we&apos;re happy to help.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          {CATEGORIES.map((category) => {
            const items = FAQS.filter((f) => f.category === category);
            return (
              <div key={category} className="mb-12">
                <h2 className="mb-6 font-serif text-2xl font-semibold text-charcoal">
                  {category}
                </h2>
                <div className="rounded-2xl bg-white px-6 shadow-sm">
                  {items.map((faq) => (
                    <FAQItem
                      key={faq.question}
                      question={faq.question}
                      answer={faq.answer}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-sage-light/50 py-16 text-center lg:py-20">
        <div className="mx-auto max-w-2xl px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-semibold text-charcoal">
            Still have questions?
          </h2>
          <p className="mt-4 text-muted">
            Our team is here to guide you through every step of your aesthetic
            journey.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button href="/contact">Contact Us</Button>
            <Button href="/booking" variant="secondary">
              Book Consultation
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
