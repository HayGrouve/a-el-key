import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative flex h-[85vh] min-h-[600px] w-full items-center justify-center overflow-hidden bg-black">
      {/* Background Image with Overlay */}
      <Image
        src="https://images.unsplash.com/photo-1581428982868-e410dd047a90?q=80&w=2070&auto=format&fit=crop"
        alt="Мебели Андрей Какрински - Интериор"
        fill
        priority
        className="object-cover opacity-60"
        sizes="100vw"
      />

      <div className="relative z-10 container mx-auto px-4 text-center text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl space-y-6">
          <h1 className="font-heading animate-in fade-in slide-in-from-bottom-4 fill-mode-both text-4xl leading-tight font-extrabold tracking-tight duration-1000 ease-in-out will-change-[opacity,transform] md:text-6xl lg:text-7xl">
            Мебели по поръчка с качество{" "}
            <span className="text-brand-green">без компромис</span>
          </h1>

          <p className="animate-in fade-in slide-in-from-bottom-3 fill-mode-both mx-auto max-w-2xl font-sans text-lg leading-relaxed text-gray-200 delay-200 duration-1000 ease-in-out will-change-[opacity,transform] md:text-xl">
            Повече от 25 години опит в дърводелството и изработката на уникални
            мебели за вашия дом в София.
          </p>

          <div className="animate-in fade-in slide-in-from-bottom-2 fill-mode-both flex flex-col items-center justify-center gap-4 pt-4 delay-400 duration-1000 ease-in-out will-change-[opacity,transform] sm:flex-row">
            <Button
              size="lg"
              className="bg-brand-blue hover:bg-brand-blue/90 h-14 min-w-[200px] text-lg font-bold text-white"
              asChild
            >
              <Link href="/products">Разгледайте каталога</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-14 min-w-[200px] border-white bg-white/10 text-lg font-bold text-white backdrop-blur-sm hover:bg-white/20"
              asChild
            >
              <Link href="/about">За нас</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
