import { AboutHero } from "@/components/about/AboutHero";
import { AboutQuote } from "@/components/about/AboutQuote";
import { AboutStory } from "@/components/about/AboutStory";
import { WhyChooseUs } from "@/components/about/WhyChooseUs";
import { WorkProcess } from "@/components/about/WorkProcess";
import { ContactCTA } from "@/components/home/ContactCTA";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/about",
  title: "За нас",
  description:
    "Повече от 20 години опит в изработката на уникални мебели по поръчка. Научете историята на нашето майсторство, философия и процес на работа.",
  shareTitle: "За нас - Мебели Андрей Какрински",
  shareDescription: "Нашето майсторство и опит в мебелното производство.",
});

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
