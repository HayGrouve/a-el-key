import { Button } from "@/components/ui/button";
import { Phone, MessageCircle } from "lucide-react";

export function ContactCTA() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-brand-blue relative overflow-hidden rounded-3xl p-8 text-center text-white shadow-2xl md:p-16">
          {/* Decorative Elements */}
          <div className="bg-brand-green/20 pointer-events-none absolute top-0 right-0 size-64 translate-x-1/4 -translate-y-1/2 rounded-full blur-3xl" />
          <div className="pointer-events-none absolute bottom-0 left-0 size-64 -translate-x-1/4 translate-y-1/2 rounded-full bg-white/10 blur-3xl" />

          <div className="animate-in fade-in zoom-in relative z-10 mx-auto max-w-3xl space-y-8 duration-700">
            <div className="space-y-4">
              <h2 className="font-heading text-3xl font-extrabold tracking-tight md:text-5xl">
                Имате проект в предвид?
              </h2>
              <p className="mx-auto max-w-2xl font-sans text-lg text-blue-100 md:text-xl">
                Свържете се с нас днес за безплатна консултация, вземане на
                размери и изготвяне на индивидуална оферта.
              </p>
            </div>

            <div className="flex flex-col items-center justify-center gap-4 pt-4 sm:flex-row">
              <Button
                size="lg"
                className="bg-brand-green hover:bg-brand-green/90 shadow-brand-green/20 h-16 w-full px-8 text-lg font-bold text-white shadow-lg transition-all hover:scale-105 sm:w-auto"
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
                className="hover:bg-brand-blue/90 h-16 w-full border-white/30 bg-white/10 px-8 text-lg font-bold text-white backdrop-blur-sm transition-all hover:scale-105 hover:text-white sm:w-auto"
                asChild
              >
                <a href="viber://chat?number=%2B359876566262">
                  <MessageCircle className="mr-2 size-6" />
                  Пишете ни във Viber
                </a>
              </Button>
            </div>

            <p className="pt-4 text-sm text-blue-200/60">
              Работим всеки делничен ден от 09:00 до 18:00 ч.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
