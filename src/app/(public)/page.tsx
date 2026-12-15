import { Hero } from "@/components/home/Hero";
import { Suspense } from "react";
import {
  FeaturedProducts,
  FeaturedProductsSkeleton,
} from "@/components/home/FeaturedProducts";
import { Testimonials } from "@/components/home/Testimonials";
import { ContactCTA } from "@/components/home/ContactCTA";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/",
  title: "Начало",
  description:
    "Професионална изработка на кухни, спални, гардероби и други мебели по поръчка. Качество и внимание към всеки детайл от Андрей Какрински.",
  shareTitle: "Мебели Андрей Какрински - Начало",
  shareDescription: "Изработка на уникални мебели по поръчка за вашия дом.",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <Suspense fallback={<FeaturedProductsSkeleton />}>
        <FeaturedProducts />
      </Suspense>
      <Testimonials />
      <ContactCTA />
    </>
  );
}
