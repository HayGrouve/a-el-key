import { Award, Ruler, Hammer, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

const BENEFITS = [
  {
    icon: Award,
    title: "25+ Години Опит",
    description: "Над четвърт век традиция и майсторство в изработката на мебели по поръчка.",
  },
  {
    icon: Ruler,
    title: "Индивидуален Дизайн",
    description: "Всеки проект е уникален и съобразен с Вашето пространство и стил.",
  },
  {
    icon: Hammer,
    title: "Първокласни Материали",
    description: "Използваме само сертифицирана дървесина и висококачествен обков.",
  },
  {
    icon: ShieldCheck,
    title: "Пълен Цикъл",
    description: "От първоначалното заснемане на размерите до финалния монтаж в дома Ви.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-brand-blue">
            Защо да изберете нас?
          </h2>
          <div className="h-1 w-20 bg-brand-green mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {BENEFITS.map((benefit, index) => (
            <div
              key={index}
              className={cn(
                "bg-white p-8 rounded-2xl border border-muted/60 shadow-sm hover:shadow-md transition-all group animate-in fade-in slide-in-from-bottom-2 duration-700 ease-in-out fill-mode-both will-change-[opacity,transform]",
                index > 0 && `delay-${(index * 150) % 1000}`
              )}
            >
              <div className="bg-brand-blue/5 p-4 rounded-xl w-fit mb-6 group-hover:bg-brand-blue group-hover:text-white transition-colors">
                <benefit.icon className="size-8" />
              </div>
              <h3 className="text-xl font-bold text-brand-blue mb-3">{benefit.title}</h3>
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

