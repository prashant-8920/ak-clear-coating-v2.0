import { Layers, Home, Bath, Syringe, Link2, Wrench } from "lucide-react";

// Set `image` to a path inside /public (e.g. "/images/services/terrace.jpg") when you have photos.
export const services = [
  { id: "underground", title: "Underground Structures", icon: Layers, image: null,
    description: "Crystalline and membrane systems that protect basements, tanks and foundations from seepage." },
  { id: "terrace", title: "Terrace & Roof Areas", icon: Home, image: null,
    description: "Seamless coatings that stop roof leakage and handle heat, rain and foot traffic." },
  { id: "wet-areas", title: "Toilets, Balconies & Kitchens", icon: Bath, image: null,
    description: "Leak-proofing for wet areas, applied with care so your finishes stay intact." },
  { id: "grouting", title: "Injection Grouting", icon: Syringe, image: null,
    description: "Pressure injection that seals cracks and active leaks in concrete quickly." },
  { id: "joints", title: "Expansion Joint Treatment", icon: Link2, image: null,
    description: "Flexible sealing for movement joints so water cannot enter as buildings shift." },
  { id: "repair", title: "Structural Repair", icon: Wrench, image: null,
    description: "Repair and protection of damaged concrete before waterproofing is applied." },
];
