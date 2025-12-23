import { MapPin, PencilRuler, Zap, CheckCircle2 } from "lucide-react";

const STEPS = [
  {
    icon: MapPin,
    title: "1. Оглед и Размери",
    description: "Посещаваме Вашия обект за точно заснемане и обсъждане на идеите Ви.",
  },
  {
    icon: PencilRuler,
    title: "2. Проектиране",
    description: "Създаваме детален 3D проект, съобразен с Вашите нужди и бюджет.",
  },
  {
    icon: Zap,
    title: "3. Изработка",
    description: "Прецизно производство в нашата работилница с внимание към детайла.",
  },
  {
    icon: CheckCircle2,
    title: "4. Доставка и Монтаж",
    description: "Професионално инсталиране на готовите мебели за завършен вид на дома Ви.",
  },
];

export function WorkProcess() {
  return (
    <section className="py-24 container mx-auto px-4">
      <div className="text-center mb-16 space-y-4">
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-brand-blue">
          Пътят до Вашите нови мебели
        </h2>
        <div className="h-1 w-20 bg-brand-green mx-auto rounded-full" />
      </div>

      <div className="relative">
        {/* Connector Line (Desktop) */}
        <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-muted -translate-y-1/2" />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {STEPS.map((step, index) => (
            <div key={index} className="relative bg-background p-6 flex flex-col items-center text-center group">
              <div className="z-10 bg-white border-2 border-brand-green p-6 rounded-full mb-6 transition-transform group-hover:scale-110 shadow-lg">
                <step.icon className="size-10 text-brand-blue" />
              </div>
              <h3 className="text-xl font-bold text-brand-blue mb-3">{step.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

