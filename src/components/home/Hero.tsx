import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative h-[85vh] min-h-[600px] w-full flex items-center justify-center overflow-hidden bg-black">
      {/* Background Image with Overlay */}
      <Image
        src="https://images.unsplash.com/photo-1581428982868-e410dd047a90?q=80&w=2070&auto=format&fit=crop"
        alt="Мебели Андрей Какрински - Интериор"
        fill
        priority
        className="object-cover opacity-60"
        sizes="100vw"
      />

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <div className="max-w-3xl mx-auto space-y-6">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-extrabold tracking-tight leading-tight animate-in fade-in slide-in-from-bottom-4 duration-1000 ease-in-out fill-mode-both will-change-[opacity,transform]">
            Мебели по поръчка с качество <span className="text-brand-green">без компромис</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto font-sans leading-relaxed animate-in fade-in slide-in-from-bottom-3 duration-1000 delay-200 ease-in-out fill-mode-both will-change-[opacity,transform]">
            Повече от 25 години опит в дърводелството и изработката на уникални мебели за вашия дом в София и Нови Искър.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 animate-in fade-in slide-in-from-bottom-2 duration-1000 delay-400 ease-in-out fill-mode-both will-change-[opacity,transform]">
            <Button size="lg" className="bg-brand-blue hover:bg-brand-blue/90 text-white min-w-[200px] h-14 text-lg font-bold" asChild>
              <Link href="/products">Разгледайте каталога</Link>
            </Button>
            <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 border-white text-white min-w-[200px] h-14 text-lg font-bold backdrop-blur-sm" asChild>
              <Link href="/about">За нас</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

