import { type Metadata } from "next";
import { AboutHero } from "@/components/about/AboutHero";
import { AboutQuote } from "@/components/about/AboutQuote";
import { AboutStory } from "@/components/about/AboutStory";
import { WhyChooseUs } from "@/components/about/WhyChooseUs";
import { WorkProcess } from "@/components/about/WorkProcess";
import { ContactCTA } from "@/components/home/ContactCTA";

export const metadata: Metadata = {
  title: "За нас",
  description:
    "Повече от 25 години опит в изработката на уникални мебели по поръчка. Научете историята на нашето майсторство, философия и процес на работа.",
  openGraph: {
    title: "За нас - Мебели Андрей Какрински",
    description: "Нашето майсторство и опит в мебелното производство.",
  },
};

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      <AboutHero />
      <AboutQuote />
      <AboutStory />
      <WhyChooseUs />
      <WorkProcess />
      <div className="bg-white">
        <ContactCTA />
      </div>
    </div>
  );
}

