import Image from "next/image";

export function AboutStory() {
  return (
    <section className="container mx-auto px-4 py-24 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
        {/* Text Side */}
        <div className="animate-in fade-in slide-in-from-left-8 space-y-8 duration-1000">
          <div className="space-y-4">
            <h2 className="font-heading text-brand-blue text-3xl font-bold md:text-4xl">
              Нашата История и Философия
            </h2>
            <div className="bg-brand-green h-1 w-20 rounded-full" />
          </div>

          <div className="prose prose-lg text-muted-foreground max-w-none space-y-6">
            <p>
              Всичко започна през 1998 г. с малка работилница и голяма страст
              към детайлите. Днес, повече от 25 години по-късно, Андрей
              Какрински е име, синоним на качество и индивидуално отношение.
            </p>
            <p>
              Вярваме, че мебелите са душата на дома. Те не са просто предмети,
              а част от ежедневието, която трябва да носи радост, функционалност
              и уют. Затова не работим със стандартни шаблони – всеки наш проект
              започва от чист лист хартия и Вашите нужди.
            </p>
            <p>
              Нашият фокус е върху прецизната ръчна изработка, съчетана с
              модерни технологии и най-висок клас материали. От избора на
              материала до последния детайл на обкова, ние не правим компромиси.
            </p>
          </div>
        </div>

        {/* Image Side */}
        <div className="group animate-in fade-in slide-in-from-right-8 relative duration-1000">
          <div className="relative aspect-square overflow-hidden rounded-2xl shadow-2xl">
            <Image
              src="https://images.unsplash.com/photo-1504148455328-c376907d081c?q=80&w=2070&auto=format&fit=crop"
              alt="Майстор дърводелец в работилница"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          </div>

          {/* Decorative elements */}
          <div className="bg-brand-green absolute -bottom-6 -left-6 hidden rounded-2xl p-8 shadow-xl md:block">
            <p className="font-heading text-4xl leading-tight font-bold text-white">
              25+
              <br />
              <span className="font-sans text-lg font-normal tracking-widest text-white/80 uppercase opacity-90">
                Години Опит
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
