import { Award, Ruler, Hammer, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

const BENEFITS = [
  {
    icon: Award,
    title: "20+ Години Опит",
    description:
      "Над две десетилетия традиция и майсторство в изработката на мебели по поръчка.",
  },
  {
    icon: Ruler,
    title: "Индивидуален Дизайн",
    description:
      "Всеки проект е уникален и съобразен с Вашето пространство и стил.",
  },
  {
    icon: Hammer,
    title: "Първокласни Материали",
    description:
      "Използваме само сертифициран материал и висококачествен обков.",
  },
  {
    icon: ShieldCheck,
    title: "Пълен Цикъл",
    description:
      "От първоначалното заснемане на размерите до финалния монтаж в дома Ви.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="bg-muted/30 py-24">
      <div className="container mx-auto px-4">
        <div className="mb-16 space-y-4 text-center">
          <h2 className="font-heading text-brand-blue text-3xl font-bold md:text-4xl">
            Защо да изберете нас?
          </h2>
          <div className="bg-brand-green mx-auto h-1 w-20 rounded-full" />
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map((benefit, index) => (
            <div
              key={index}
              className={cn(
                "border-muted/60 group animate-in fade-in slide-in-from-bottom-2 fill-mode-both rounded-2xl border bg-white p-8 shadow-sm transition-all duration-700 ease-in-out will-change-[opacity,transform] hover:shadow-md",
                index > 0 && `delay-${(index * 150) % 1000}`,
              )}
            >
              <div className="bg-brand-blue/5 group-hover:bg-brand-blue mb-6 w-fit rounded-xl p-4 transition-colors group-hover:text-white">
                <benefit.icon className="size-8" />
              </div>
              <h3 className="text-brand-blue mb-3 text-xl font-bold">
                {benefit.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
