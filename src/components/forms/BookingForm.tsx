"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { SERVICES } from "@/lib/data";
import { Button } from "@/components/ui/Button";

export function BookingForm() {
  const searchParams = useSearchParams();
  const preselected = searchParams.get("service") ?? "";

  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: preselected,
    date: "",
    time: "",
    notes: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-2xl bg-sage-light p-10 text-center">
        <h3 className="font-serif text-2xl font-semibold text-charcoal">
          Appointment Request Received
        </h3>
        <p className="mt-4 text-muted">
          Thank you, {form.name}! We&apos;ll confirm your appointment within 24
          hours via email or phone.
        </p>
        <Button href="/" variant="secondary" className="mt-8">
          Back to Home
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block text-sm font-medium text-charcoal">
            Full Name *
          </label>
          <input
            id="name"
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full rounded-xl border border-charcoal/15 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-sage"
            placeholder="Jane Doe"
          />
        </div>
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-medium text-charcoal">
            Email *
          </label>
          <input
            id="email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full rounded-xl border border-charcoal/15 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-sage"
            placeholder="jane@email.com"
          />
        </div>
      </div>

      <div>
        <label htmlFor="phone" className="mb-2 block text-sm font-medium text-charcoal">
          Phone Number *
        </label>
        <input
          id="phone"
          type="tel"
          required
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          className="w-full rounded-xl border border-charcoal/15 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-sage"
          placeholder="(312) 555-0000"
        />
      </div>

      <div>
        <label htmlFor="service" className="mb-2 block text-sm font-medium text-charcoal">
          Select Service *
        </label>
        <select
          id="service"
          required
          value={form.service}
          onChange={(e) => setForm({ ...form, service: e.target.value })}
          className="w-full rounded-xl border border-charcoal/15 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-sage"
        >
          <option value="">Choose a service...</option>
          {SERVICES.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name} — {s.price}
            </option>
          ))}
        </select>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="date" className="mb-2 block text-sm font-medium text-charcoal">
            Preferred Date *
          </label>
          <input
            id="date"
            type="date"
            required
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            className="w-full rounded-xl border border-charcoal/15 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-sage"
          />
        </div>
        <div>
          <label htmlFor="time" className="mb-2 block text-sm font-medium text-charcoal">
            Preferred Time *
          </label>
          <select
            id="time"
            required
            value={form.time}
            onChange={(e) => setForm({ ...form, time: e.target.value })}
            className="w-full rounded-xl border border-charcoal/15 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-sage"
          >
            <option value="">Select a time...</option>
            {[
              "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
              "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM",
            ].map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="notes" className="mb-2 block text-sm font-medium text-charcoal">
          Additional Notes
        </label>
        <textarea
          id="notes"
          rows={4}
          value={form.notes}
          onChange={(e) => setForm({ ...form, notes: e.target.value })}
          className="w-full rounded-xl border border-charcoal/15 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-sage"
          placeholder="Any allergies, concerns, or special requests..."
        />
      </div>

      <Button type="submit" size="lg" className="w-full sm:w-auto">
        Request Appointment
      </Button>
    </form>
  );
}
