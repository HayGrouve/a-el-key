import { type Metadata } from "next";

export const metadata: Metadata = {
  title: "Продукти",
  description:
    "Разгледайте нашия каталог от мебели по поръчка - кухни, спални, гардероби и детски стаи, изработени с майсторство и внимание.",
  openGraph: {
    title: "Продукти - Мебели Андрей Какрински",
    description: "Богат избор от мебели по поръчка за всеки дом.",
  },
};

export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

