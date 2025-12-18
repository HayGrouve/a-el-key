import { Button } from "@/components/ui/button";
import { Phone, MessageCircle } from "lucide-react";

export function ContactCTA() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-brand-blue rounded-3xl p-8 md:p-16 text-center text-white relative overflow-hidden shadow-2xl">
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 size-64 bg-brand-green/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 size-64 bg-white/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto space-y-8 animate-in fade-in zoom-in duration-700">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-5xl font-heading font-extrabold tracking-tight">
                Имате проект в предвид?
              </h2>
              <p className="text-lg md:text-xl text-blue-100 font-sans max-w-2xl mx-auto">
                Свържете се с нас днес за безплатна консултация, вземане на размери и изготвяне на индивидуална оферта.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Button 
                size="lg" 
                className="bg-brand-green hover:bg-brand-green/90 text-white w-full sm:w-auto h-16 px-8 text-lg font-bold shadow-lg shadow-brand-green/20 transition-all hover:scale-105"
                asChild
              >
                <a href="tel:+359876566262">
                  <Phone className="mr-2 size-6" />
                  Обадете се сега
                </a>
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="bg-white/10 hover:bg-white/20 border-white/30 text-white w-full sm:w-auto h-16 px-8 text-lg font-bold backdrop-blur-sm transition-all hover:scale-105"
                asChild
              >
                <a href="viber://chat?number=%2B359876566262">
                  <MessageCircle className="mr-2 size-6" />
                  Пишете ни във Viber
                </a>
              </Button>
            </div>

            <p className="text-sm text-blue-200/60 pt-4">
              Работим всеки делничен ден от 09:00 до 18:00 ч.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

