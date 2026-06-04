import { Clock } from "lucide-react";
import type { Service } from "@/lib/data";
import { Button } from "@/components/ui/Button";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <div className="flex flex-col rounded-2xl bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex items-start justify-between gap-4">
        <h3 className="font-serif text-lg font-semibold text-charcoal">
          {service.name}
        </h3>
        <span className="shrink-0 text-lg font-semibold text-sage">
          {service.price}
        </span>
      </div>

      <div className="mt-2 flex items-center gap-1 text-xs text-muted">
        <Clock className="h-3.5 w-3.5" />
        {service.duration}
      </div>

      <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">
        {service.description}
      </p>

      <Button
        href={`/booking?service=${service.id}`}
        size="sm"
        className="mt-6 w-full"
      >
        Book This Treatment
      </Button>
    </div>
  );
}
