import { Hero } from "@/components/home/Hero";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { Testimonials } from "@/components/home/Testimonials";
import { ContactCTA } from "@/components/home/ContactCTA";
import { type Metadata } from "next";

export const metadata: Metadata = {
  title: "Начало",
  description:
    "Професионална изработка на кухни, спални, гардероби и други мебели по поръчка. Качество и внимание към всеки детайл от Андрей Какрински.",
  openGraph: {
    title: "Мебели Андрей Какрински - Начало",
    description:
      "Изработка на уникални мебели по поръчка за вашия дом в София и Нови Искър.",
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedProducts />
      <Testimonials />
      <ContactCTA />
    </>
  );
}
