import { Heart, FlaskConical, Leaf } from "lucide-react";
import { WHY_CHOOSE_US } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";

const ICONS = {
  heart: Heart,
  flask: FlaskConical,
  leaf: Leaf,
} as const;

export function WhyChooseUs() {
  return (
    <section className="bg-sage-light/50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          title="Why Choose Lumière"
          subtitle="We combine clinical expertise with a luxurious, personalized experience."
        />

        <div className="grid gap-8 md:grid-cols-3">
          {WHY_CHOOSE_US.map((item) => {
            const Icon = ICONS[item.icon as keyof typeof ICONS];
            return (
              <div
                key={item.title}
                className="rounded-2xl bg-white p-8 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-lime/20">
                  <Icon className="h-5 w-5 text-sage" strokeWidth={1.5} />
                </div>
                <h3 className="font-serif text-xl font-semibold text-charcoal">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
