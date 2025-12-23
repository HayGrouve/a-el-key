import { Quote } from "lucide-react";

export function AboutQuote() {
  return (
    <section className="py-20 bg-brand-blue/5">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto relative text-center">
          <Quote className="absolute -top-8 -left-4 size-16 text-brand-green/20 -z-10" />
          <h2 className="text-2xl md:text-4xl font-heading font-bold italic text-brand-blue leading-relaxed">
            &quot;За мен всяко парче дърво носи своя история, а моята работа е да я превърна в уют за Вашия дом.&quot;
          </h2>
          <div className="mt-8 flex flex-col items-center">
            <span className="text-xl font-bold text-brand-blue">Андрей Какрински</span>
            <span className="text-muted-foreground text-sm uppercase tracking-widest mt-1">Основател и Майстор Дърводелец</span>
          </div>
        </div>
      </div>
    </section>
  );
}

