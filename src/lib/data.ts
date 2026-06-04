export type Service = {
  id: string;
  name: string;
  price: string;
  duration: string;
  description: string;
  category: "facial" | "injectables" | "body" | "packages";
};

export const SERVICES: Service[] = [
  {
    id: "hydrafacial",
    name: "HydraFacial",
    price: "$175",
    duration: "60 min",
    category: "facial",
    description:
      "A multi-step treatment that cleanses, exfoliates, extracts, and hydrates for instantly glowing skin with no downtime.",
  },
  {
    id: "chemical-peel-light",
    name: "Chemical Peel (Light)",
    price: "$120",
    duration: "45 min",
    category: "facial",
    description:
      "A gentle peel to brighten complexion, smooth texture, and address mild pigmentation with minimal peeling.",
  },
  {
    id: "chemical-peel-medium",
    name: "Chemical Peel (Medium)",
    price: "$220",
    duration: "60 min",
    category: "facial",
    description:
      "A deeper peel targeting fine lines, sun damage, and uneven tone for more dramatic rejuvenation.",
  },
  {
    id: "microneedling",
    name: "Microneedling",
    price: "$280",
    duration: "75 min",
    category: "facial",
    description:
      "Collagen-induction therapy using fine needles to improve scars, pores, and skin firmness over a series of treatments.",
  },
  {
    id: "led-light-therapy",
    name: "LED Light Therapy",
    price: "$80",
    duration: "30 min",
    category: "facial",
    description:
      "Non-invasive light treatment to reduce inflammation, boost collagen, and accelerate healing after procedures.",
  },
  {
    id: "dermaplaning",
    name: "Dermaplaning",
    price: "$110",
    duration: "45 min",
    category: "facial",
    description:
      "Manual exfoliation that removes dead skin and peach fuzz for a silky-smooth, luminous finish.",
  },
  {
    id: "botox-dysport",
    name: "Botox / Dysport",
    price: "$14 per unit",
    duration: "30 min",
    category: "injectables",
    description:
      "FDA-approved neuromodulators to soften dynamic wrinkles on the forehead, crow's feet, and frown lines.",
  },
  {
    id: "lip-filler",
    name: "Lip Filler",
    price: "$650",
    duration: "45 min",
    category: "injectables",
    description:
      "Hyaluronic acid filler to enhance lip volume, shape, and hydration with natural-looking results.",
  },
  {
    id: "cheek-filler",
    name: "Cheek Filler",
    price: "$750",
    duration: "45 min",
    category: "injectables",
    description:
      "Restore youthful contour and lift to the mid-face using premium dermal fillers.",
  },
  {
    id: "tear-trough-filler",
    name: "Tear Trough Filler",
    price: "$800",
    duration: "45 min",
    category: "injectables",
    description:
      "Target under-eye hollows and dark circles for a refreshed, well-rested appearance.",
  },
  {
    id: "jawline-filler",
    name: "Jawline Filler",
    price: "$1,400",
    duration: "60 min",
    category: "injectables",
    description:
      "Define and sculpt the jawline for improved facial balance and a more contoured profile.",
  },
  {
    id: "coolsculpting",
    name: "CoolSculpting",
    price: "$750/area",
    duration: "60 min",
    category: "body",
    description:
      "Non-surgical fat reduction that freezes stubborn fat cells for gradual, natural-looking body contouring.",
  },
  {
    id: "laser-hair-small",
    name: "Laser Hair Removal (Small Area)",
    price: "$99",
    duration: "20 min",
    category: "body",
    description:
      "Permanent hair reduction for small areas such as upper lip, chin, or underarms.",
  },
  {
    id: "laser-hair-medium",
    name: "Laser Hair Removal (Medium Area)",
    price: "$180",
    duration: "30 min",
    category: "body",
    description:
      "Effective laser treatment for medium areas including bikini line, lower arms, or lower legs.",
  },
  {
    id: "laser-hair-large",
    name: "Laser Hair Removal (Large Area)",
    price: "$280",
    duration: "45 min",
    category: "body",
    description:
      "Full-coverage laser hair removal for large areas such as full legs, back, or chest.",
  },
  {
    id: "glow-starter-pack",
    name: "Glow Starter Pack",
    price: "$395",
    duration: "90 min",
    category: "packages",
    description:
      "HydraFacial plus dermaplaning and LED therapy — the perfect introduction to professional skincare.",
  },
  {
    id: "anti-age-intensive",
    name: "Anti-Age Intensive",
    price: "$1,200",
    duration: "3 sessions",
    category: "packages",
    description:
      "A three-session series combining microneedling, medium peel, and LED for comprehensive anti-aging results.",
  },
  {
    id: "clear-skin-program",
    name: "Clear Skin Program",
    price: "$580",
    duration: "4 sessions",
    category: "packages",
    description:
      "Four tailored facials with light peels and LED to address acne, congestion, and post-inflammatory marks.",
  },
  {
    id: "new-patient-special",
    name: "New Patient Special",
    price: "$99",
    duration: "45 min",
    category: "packages",
    description:
      "First-time clients enjoy a complimentary skin analysis and customized mini facial at a special rate.",
  },
];

export const SERVICE_CATEGORIES = [
  { id: "facial" as const, label: "Facial Treatments" },
  { id: "injectables" as const, label: "Injectables" },
  { id: "body" as const, label: "Body Treatments" },
  { id: "packages" as const, label: "Packages & Promotions" },
];

export const WHY_CHOOSE_US = [
  {
    title: "Personalized Care",
    description:
      "Every treatment plan is tailored to your unique skin type, goals, and lifestyle.",
    icon: "heart",
  },
  {
    title: "Science & Expertise",
    description:
      "Board-certified providers using evidence-based protocols and premium products.",
    icon: "flask",
  },
  {
    title: "Holistic Wellness",
    description:
      "We treat the whole you — combining aesthetics with wellness for lasting confidence.",
    icon: "leaf",
  },
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Sarah M.",
    role: "Microneedling Client",
    quote:
      "After my microneedling session at Lumière, my skin has never looked better. The team is incredibly knowledgeable and made me feel completely at ease.",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=600&h=800&fit=crop",
  },
  {
    id: 2,
    name: "Jennifer L.",
    role: "HydraFacial Regular",
    quote:
      "I've tried many spas in Chicago, but Lumière stands out. The results are visible immediately and the atmosphere is so calming and luxurious.",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&h=800&fit=crop",
  },
  {
    id: 3,
    name: "Amanda K.",
    role: "Injectables Client",
    quote:
      "Dr. Chen has the most natural touch with fillers. I look refreshed, not overdone. I trust Lumière completely with my aesthetic goals.",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=600&h=800&fit=crop",
  },
];

export const BLOG_POSTS = [
  {
    id: 1,
    title: "5 Habits for Healthy, Glowing Skin",
    excerpt: "Simple daily rituals that transform your complexion from the inside out.",
    image:
      "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600&h=400&fit=crop",
  },
  {
    id: 2,
    title: "Understanding Microneedling Benefits",
    excerpt: "What to expect before, during, and after your collagen-induction treatment.",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&h=400&fit=crop",
  },
  {
    id: 3,
    title: "Your Guide to Injectable Treatments",
    excerpt: "Botox vs. fillers — how to choose the right treatment for your goals.",
    image:
      "https://images.unsplash.com/photo-1515377901643-ea5a28911f83?w=600&h=400&fit=crop",
  },
];

export const TEAM = [
  {
    name: "Dr. Elena Chen, MD",
    role: "Medical Director & Lead Injector",
    bio: "Board-certified dermatologist with 12+ years specializing in aesthetic medicine and advanced injectables.",
    credentials: "MD, FAAD",
    image:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=500&fit=crop",
  },
  {
    name: "Maria Santos, RN",
    role: "Aesthetic Nurse Injector",
    bio: "Certified aesthetic nurse with expertise in dermal fillers, Botox, and non-surgical facial rejuvenation.",
    credentials: "RN, CANS",
    image:
      "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=500&fit=crop",
  },
  {
    name: "Jessica Park, LE",
    role: "Licensed Esthetician",
    bio: "Master esthetician specializing in advanced facials, chemical peels, and personalized skincare regimens.",
    credentials: "LE, CME",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=500&fit=crop",
  },
];

export const FAQS = [
  {
    category: "Consultations",
    question: "Do you offer complimentary consultations?",
    answer:
      "Yes! We offer a complimentary 15-minute consultation for new patients. During this visit, we'll assess your skin, discuss your goals, and recommend a personalized treatment plan. Book online or call us to schedule.",
  },
  {
    category: "Consultations",
    question: "What should I bring to my first appointment?",
    answer:
      "Please bring a list of current medications, any relevant medical history, and photos of your aesthetic goals if helpful. Arrive with a clean face (no makeup) for skin assessments.",
  },
  {
    category: "Appointment Preparation",
    question: "How should I prepare for injectable treatments?",
    answer:
      "Avoid blood thinners (aspirin, ibuprofen, fish oil) for 7 days before treatment. Skip alcohol 24 hours prior. Come with a clean face and inform us of any recent illnesses or medications.",
  },
  {
    category: "Appointment Preparation",
    question: "Can I wear makeup to my facial appointment?",
    answer:
      "We recommend arriving with a clean face so we can properly assess your skin. We'll remove any makeup during the treatment. You may apply makeup after most facials unless otherwise advised.",
  },
  {
    category: "Downtime",
    question: "Is there downtime after Botox or fillers?",
    answer:
      "Botox has no downtime — you can return to normal activities immediately. Fillers may cause mild swelling or bruising for 2–7 days. We recommend avoiding strenuous exercise for 24 hours.",
  },
  {
    category: "Downtime",
    question: "What is the recovery like after microneedling?",
    answer:
      "Expect mild redness for 24–48 hours, similar to a sunburn. Avoid sun exposure and active skincare for 3–5 days. Most clients return to work the next day with mineral makeup if desired.",
  },
  {
    category: "Payment",
    question: "What payment methods do you accept?",
    answer:
      "We accept all major credit cards, debit cards, cash, and HSA/FSA cards. Payment is due at the time of service unless otherwise arranged.",
  },
  {
    category: "Payment",
    question: "Do you offer financing options?",
    answer:
      "Yes, we partner with Cherry and CareCredit to offer flexible monthly payment plans for qualifying treatments over $200. Ask our front desk for details during your visit.",
  },
  {
    category: "Cancellation",
    question: "What is your cancellation policy?",
    answer:
      "We require 24 hours notice for cancellations or rescheduling. Late cancellations or no-shows may incur a $50 fee. We understand emergencies happen — please call us as soon as possible.",
  },
  {
    category: "Results",
    question: "How long do treatment results last?",
    answer:
      "Results vary by treatment: Botox lasts 3–4 months, fillers 6–18 months, HydraFacial results 4–6 weeks, and CoolSculpting results are permanent once fat cells are eliminated.",
  },
  {
    category: "Results",
    question: "How many sessions will I need?",
    answer:
      "This depends on your goals. Some treatments like HydraFacial show immediate results in one session, while microneedling and laser hair removal typically require a series of 3–6 treatments.",
  },
  {
    category: "Parking",
    question: "Is parking available at the clinic?",
    answer:
      "Street parking is available on Bloom Street and surrounding blocks. A public parking garage is located one block east on Michigan Avenue. We validate parking for garage visits over 2 hours.",
  },
  {
    category: "Insurance",
    question: "Do you accept insurance?",
    answer:
      "Cosmetic and aesthetic treatments are generally not covered by insurance. However, HSA and FSA cards are accepted for eligible medical spa services. We provide receipts for your records.",
  },
  {
    category: "Products",
    question: "What skincare brands do you use?",
    answer:
      "We use medical-grade products from SkinCeuticals, Alastin, ZO Skin Health, and Revision Skincare. All products are selected for safety, efficacy, and compatibility with our treatments.",
  },
  {
    category: "Gift Cards",
    question: "Do you offer gift cards?",
    answer:
      "Yes! Gift cards are available in any denomination and make perfect gifts for birthdays, holidays, or special occasions. Purchase in-clinic or contact us to arrange a digital gift card.",
  },
];

export const VALUES = [
  {
    title: "Integrity",
    description: "Honest recommendations — we never upsell treatments you don't need.",
  },
  {
    title: "Excellence",
    description: "Continuous education and the highest standards of clinical care.",
  },
  {
    title: "Compassion",
    description: "A welcoming environment where every client feels heard and valued.",
  },
  {
    title: "Innovation",
    description: "The latest evidence-based treatments and technology for optimal results.",
  },
];
