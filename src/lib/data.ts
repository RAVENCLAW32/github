import { PlaceHolderImages } from "./placeholder-images";
import {
  Baby,
  ClipboardCheck,
  HeartPulse,
  Siren,
  Sparkles,
  Stethoscope,
  Wand2,
} from "lucide-react";
import { DentalImplantIcon, OrthodonticsIcon } from "@/components/icons";

const findImage = (id: string) => {
  const image = PlaceHolderImages.find((img) => img.id === id);
  if (!image) {
    return {
      imageUrl: "https://placehold.co/600x400",
      imageHint: "placeholder",
    };
  }
  return { imageUrl: image.imageUrl, imageHint: image.imageHint };
};

export const heroSlides = [
  {
    id: "slide1",
    ...findImage("hero-1"),
    title: "Expert Dental Care You Can Trust",
    description: "Led by Dr. Anya Sharma, a renowned specialist in cosmetic and restorative dentistry.",
    specialization: "Cosmetic Dentistry",
  },
  {
    id: "slide2",
    ...findImage("hero-2"),
    title: "A Gentle Approach to a Healthier Smile",
    description: "We prioritize your comfort, using the latest technology for a painless experience.",
    specialization: "Family Dentistry",
  },
  {
    id: "slide3",
    ...findImage("hero-3"),
    title: "State-of-the-Art Facility",
    description: "Our clinic is equipped with advanced technology to provide top-tier dental solutions.",
    specialization: "Advanced Technology",
  },
];

export const aboutDoctor = {
  ...findImage("about-doctor"),
  name: "Dr. Anya Sharma",
  title: "Founder & Lead Dentist, DDS",
  bio: "Dr. Anya Sharma has over 15 years of experience in creating beautiful, healthy smiles. A graduate of the University of Dental Excellence, she is a leader in digital dentistry and patient-focused care. Her philosophy is simple: provide compassionate, high-quality dental services that are tailored to each individual's needs. She believes in building lasting relationships with her patients based on trust and open communication.",
};

export const features = [
  {
    icon: Stethoscope,
    title: "Personalized Care",
    description: "Tailored treatment plans to meet your unique dental needs and goals.",
  },
  {
    icon: Wand2,
    title: "Modern Technology",
    description: "Utilizing the latest dental tech for efficient and comfortable treatments.",
  },
  {
    icon: HeartPulse,
    title: "Comfort-First",
    description: "A relaxing and welcoming environment to make you feel at ease.",
  },
];

export const services = [
  {
    id: "implants",
    name: "Dental Implants",
    icon: DentalImplantIcon,
    ...findImage("service-implants"),
    description: "Permanent solutions for missing teeth that look and feel natural.",
  },
  {
    id: "orthodontics",
    name: "Orthodontics",
    icon: OrthodonticsIcon,
    ...findImage("service-orthodontics"),
    description: "Straighten your smile with modern braces and clear aligners.",
  },
  {
    id: "whitening",
    name: "Teeth Whitening",
    icon: Sparkles,
    ...findImage("service-whitening"),
    description: "Professional whitening services for a brighter, more confident smile.",
  },
  {
    id: "root-canal",
    name: "Root Canal Therapy",
    icon: HeartPulse,
    ...findImage("service-root-canal"),
    description: "Save your natural teeth with our gentle and effective root canal treatments.",
  },
  {
    id: "checkup",
    name: "General Check-ups",
    icon: ClipboardCheck,
    ...findImage("service-checkup"),
    description: "Comprehensive dental exams and cleanings for optimal oral health.",
  },
  {
    id: "pediatric",
    name: "Pediatric Dentistry",
    icon: Baby,
    ...findImage("service-pediatric"),
    description: "Friendly and gentle dental care for our youngest patients.",
  },
  {
    id: "cosmetic",
    name: "Cosmetic Dentistry",
    icon: Wand2,
    ...findImage("service-cosmetic"),
    description: "Transform your smile with veneers, bonding, and other cosmetic treatments.",
  },
  {
    id: "emergency",
    name: "Emergency Care",
    icon: Siren,
    ...findImage("service-emergency"),
    description: "Prompt and effective treatment for dental emergencies when you need it most.",
  },
];

export const footerInfo = {
  address: "123 Dental Way, Smileville, ST 12345",
  phone: "(123) 456-7890",
  email: "contact@medisnap.com",
  hours: [
    "Monday - Friday: 9:00 AM - 5:00 PM",
    "Saturday: 10:00 AM - 2:00 PM",
    "Sunday: Closed",
  ],
};
