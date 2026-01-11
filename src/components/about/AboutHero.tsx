export function AboutHero() {
  return (
    <section className="relative flex h-[60vh] min-h-[400px] w-full items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1533090161767-e6ffed986c88?q=80&w=2070&auto=format&fit=crop')",
        }}
      >
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <div className="animate-in fade-in slide-in-from-bottom-8 mx-auto max-w-3xl space-y-4 duration-1000">
          <h1 className="font-heading text-4xl font-extrabold tracking-tight md:text-6xl">
            За Андрей Какрински
          </h1>
          <div className="bg-brand-green mx-auto h-1.5 w-24 rounded-full" />
          <p className="mx-auto max-w-2xl pt-4 font-sans text-xl text-gray-200 md:text-2xl">
            Традиция, качество и майсторство в мебелното производство от 2002 г.
          </p>
        </div>
      </div>
    </section>
  );
}
