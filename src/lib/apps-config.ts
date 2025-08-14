import type { LucideIcon } from "lucide-react";
import { Camera, BrainCircuit, LayoutList, Wand2 } from "lucide-react";

export interface App {
  name: string;
  slug: string;
  description: string;
  url: string;
  icon: LucideIcon;
}

export const apps: App[] = [
  {
    name: "NutriSnap Analyzer",
    slug: "nutrisnap-analyzer",
    description: "Analyze food nutrition from a photo.",
    url: "https://www.google.com/search?igu=1&q=nutritional+analysis+of+an+apple",
    icon: Camera,
  },
  {
    name: "NutriSage AI",
    slug: "nutrisage-ai",
    description: "AI-powered diet and nutrition advice.",
    url: "https://www.google.com/search?igu=1&q=ai+nutrition+advisor",
    icon: BrainCircuit,
  },
  {
    name: "Food Diet Tracker",
    slug: "food-diet-tracker",
    description: "Track your daily food intake and diet.",
    url: "https://www.google.com/search?igu=1&q=online+food+diary",
    icon: LayoutList,
  },
  {
    name: "DietGenius",
    slug: "dietgenius",
    description: "Generate personalized diet plans.",
    url: "https://www.google.com/search?igu=1&q=personalized+diet+plan+generator",
    icon: Wand2,
  },
];
