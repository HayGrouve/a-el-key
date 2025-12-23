import Image from "next/image";

export function AboutHero() {
  return (
    <section className="relative h-[60vh] min-h-[400px] w-full flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: "url('https://images.unsplash.com/photo-1533090161767-e6ffed986c88?q=80&w=2070&auto=format&fit=crop')",
        }}
      >
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <div className="container relative z-10 mx-auto px-4 text-center text-white">
        <div className="max-w-3xl mx-auto space-y-4 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <h1 className="text-4xl md:text-6xl font-heading font-extrabold tracking-tight">
            За Андрей Какрински
          </h1>
          <div className="h-1.5 w-24 bg-brand-green mx-auto rounded-full" />
          <p className="text-xl md:text-2xl text-gray-200 font-sans max-w-2xl mx-auto pt-4">
            Традиция, качество и майсторство в дърводелството от 1998 г.
          </p>
        </div>
      </div>
    </section>
  );
}

