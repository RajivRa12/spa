import heroAsset from "@/assets/hero.jpg.asset.json";
import heroVideoAsset from "@/assets/hero-loop.mp4.asset.json";
import aboutAsset from "@/assets/about.jpg.asset.json";
import reflexologyAsset from "@/assets/reflexology.jpg.asset.json";
import backTherapyAsset from "@/assets/back-therapy.jpg.asset.json";
import stretchAsset from "@/assets/stretch.jpg.asset.json";
import headTherapyAsset from "@/assets/head-therapy.jpg.asset.json";
import fullBodyAsset from "@/assets/full-body.jpg.asset.json";
import interiorAsset from "@/assets/interior.jpg.asset.json";

export const media = {
  hero: heroAsset.url,
  heroVideo: heroVideoAsset.url,
  about: aboutAsset.url,
  interior: interiorAsset.url,
};

export const navigation = [
  { label: "Home", target: "home" },
  { label: "About", target: "about" },
  { label: "Treatments", target: "treatments" },
  { label: "Services", target: "services" },
  { label: "Packages", target: "packages" },
  { label: "Contact", target: "contact" },
];

// Demonstration prices only. Replace these values before publishing for a real business.
export const treatments = [
  {
    id: "foot-reflexology",
    name: "Foot Reflexology",
    duration: "60 minutes",
    price: "$60",
    description:
      "A focused foot ritual with thoughtful pressure techniques to help you slow down and unwind.",
    image: reflexologyAsset.url,
    alt: "A professional foot reflexology session in a warm spa setting",
  },
  {
    id: "foot-back-shoulder",
    name: "Foot, Back & Shoulder Therapy",
    duration: "60 minutes",
    price: "$75",
    description:
      "A balanced combination session that pairs foot therapy with attention to the back and shoulders.",
    image: backTherapyAsset.url,
    alt: "A professional shoulder therapy session in a calm treatment room",
  },
  {
    id: "foot-stretch",
    name: "Foot with Stretch Therapy",
    duration: "60 minutes",
    price: "$65",
    description:
      "Gentle assisted stretches complement a relaxing foot session for a renewed sense of ease.",
    image: stretchAsset.url,
    alt: "A gentle assisted leg and foot stretch therapy session",
  },
  {
    id: "back-shoulder-head",
    name: "Back, Shoulder & Head or Hand Therapy",
    duration: "75 minutes",
    price: "$85",
    description:
      "A personalised upper-body session with your choice of head or hand therapy to complete the experience.",
    image: headTherapyAsset.url,
    alt: "A relaxing professional head and shoulder massage",
  },
  {
    id: "full-body",
    name: "Full Body Wellness Session",
    duration: "90 minutes",
    price: "$110",
    description:
      "Our most spacious experience, allowing time for full-body relaxation at an unhurried pace.",
    image: fullBodyAsset.url,
    alt: "An elegant private spa treatment suite prepared with cream linens",
  },
];

export const packages = [
  {
    name: "The Reset",
    category: "Individual wellness",
    duration: "60 minutes",
    price: "$60",
    description: "A dedicated moment to pause, settle and reconnect.",
    inclusions: ["Foot reflexology", "Comfort consultation", "Herbal refreshment"],
    featured: false,
  },
  {
    name: "The Restore",
    category: "Combination therapy",
    duration: "75 minutes",
    price: "$85",
    description: "A considered combination for deeper relaxation.",
    inclusions: ["Back and shoulder therapy", "Choice of head or hand therapy", "Herbal refreshment"],
    featured: true,
  },
  {
    name: "The Retreat",
    category: "Full-body experience",
    duration: "90 minutes",
    price: "$110",
    description: "An unhurried wellness session from head to toe.",
    inclusions: ["Full-body wellness session", "Personalised treatment pace", "Herbal refreshment"],
    featured: false,
  },
];

export const contactDetails = {
  phone: "[Your business phone]",
  whatsapp: "[Your WhatsApp number]",
  email: "[Your email address]",
  location: "[Your business location]",
  hours: "[Your opening hours]",
  // Add digits only, including country code, to enable direct WhatsApp conversations.
  whatsappNumber: "",
};

export const sampleTestimonials = [
  {
    quote:
      "The atmosphere felt calm from the moment I arrived, and the session gave me time to properly switch off.",
    name: "Sample client A",
    treatment: "Foot Reflexology",
  },
  {
    quote:
      "I appreciated the unhurried pace and the way the treatment was adapted to how I wanted to feel.",
    name: "Sample client B",
    treatment: "Combination Therapy",
  },
  {
    quote:
      "A beautiful, quiet setting and an easy booking experience. The whole visit felt thoughtfully considered.",
    name: "Sample client C",
    treatment: "Full Body Wellness",
  },
];
