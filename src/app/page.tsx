import { Hero, Philosophy } from "@/components/home/Hero";
import { FeaturedServices } from "@/components/home/FeaturedServices";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { Testimonials } from "@/components/home/Testimonials";
import { BlogInsights } from "@/components/home/BlogInsights";
import { Promotions } from "@/components/home/Promotions";
import { ContactSection, BookingCTA } from "@/components/home/ContactSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Philosophy />
      <WhyChooseUs />
      <FeaturedServices />
      <Promotions />
      <Testimonials />
      <BlogInsights />
      <ContactSection />
      <BookingCTA />
    </>
  );
}
