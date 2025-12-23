import Image from "next/image";

export function AboutStory() {
  return (
    <section className="py-24 container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Text Side */}
        <div className="space-y-8 animate-in fade-in slide-in-from-left-8 duration-1000">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-brand-blue">
              Нашата История и Философия
            </h2>
            <div className="h-1 w-20 bg-brand-green rounded-full" />
          </div>
          
          <div className="prose prose-lg text-muted-foreground space-y-6 max-w-none">
            <p>
              Всичко започна през 1998 г. с малка работилница и голяма страст към дървото. Днес, повече от 25 години по-късно, Андрей Какрински е име, синоним на качество и индивидуално отношение в София и региона.
            </p>
            <p>
              Вярваме, че мебелите са душата на дома. Те не са просто предмети, а част от ежедневието, която трябва да носи радост, функционалност и уют. Затова не работим със стандартни шаблони – всеки наш проект започва от чист лист хартия и Вашите нужди.
            </p>
            <p>
              Нашият фокус е върху прецизната ръчна изработка, съчетана с модерни технологии и най-висок клас материали. От избора на дървесината до последния детайл на обкова, ние не правим компромиси.
            </p>
          </div>
        </div>

        {/* Image Side */}
        <div className="relative group animate-in fade-in slide-in-from-right-8 duration-1000">
          <div className="relative aspect-square rounded-2xl overflow-hidden shadow-2xl">
            <Image
              src="https://images.unsplash.com/photo-1504148455328-c376907d081c?q=80&w=2070&auto=format&fit=crop"
              alt="Майстор дърводелец в работилница"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          </div>
          
          {/* Decorative elements */}
          <div className="absolute -bottom-6 -left-6 bg-brand-green p-8 rounded-2xl hidden md:block shadow-xl">
            <p className="text-white font-heading font-bold text-4xl leading-tight">
              25+<br />
              <span className="text-lg font-sans font-normal opacity-90 text-white/80 uppercase tracking-widest">Години Опит</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

