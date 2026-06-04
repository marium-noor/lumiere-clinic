export const CLINIC = {
  name: "Lumière Skin & Aesthetics",
  shortName: "Lumière",
  tagline: "Where Beauty Meets Wellness",
  description:
    "Personalized aesthetic and wellness treatments tailored to you at our Chicago medical spa.",
  phone: "(312) 555-0194",
  phoneHref: "tel:+13125550194",
  email: "hello@lumiereskin.com",
  whatsapp: "13125550194",
  address: {
    street: "14 Bloom Street, Suite 3",
    city: "Chicago",
    state: "IL",
    zip: "60601",
    full: "14 Bloom Street, Suite 3, Chicago, IL 60601",
  },
  hours: [
    { days: "Monday – Friday", time: "9:00 AM – 6:00 PM" },
    { days: "Saturday", time: "10:00 AM – 4:00 PM" },
    { days: "Sunday", time: "Closed" },
  ],
  social: {
    instagram: "https://instagram.com/lumiereskin",
    facebook: "https://facebook.com/lumiereskin",
    tiktok: "https://tiktok.com/@lumiereskin",
  },
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2970.122098333!2d-87.629798!3d41.878114!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDHCsDUyJzQxLjIiTiA4N8KwMzcnNDcuMyJX!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus",
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
] as const;
