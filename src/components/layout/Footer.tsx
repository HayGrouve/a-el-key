import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-muted/50 border-t">
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Info */}
          <div className="col-span-1 md:col-span-1 flex flex-col gap-4">
            <Link href="/" className="inline-block">
              <Image
                src="/logo.png"
                alt="Мебели на Андрей Какрински"
                width={150}
                height={50}
                className="h-10 w-auto"
              />
            </Link>
            <p className="text-sm text-muted-foreground mt-2">
              Професионално дърводелство и изработка на мебели по поръчка. Качество и внимание към всеки детайл от 1998 г.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-brand-blue mb-4">
              Навигация
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-sm text-muted-foreground hover:text-brand-green transition-colors">
                  Начало
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-sm text-muted-foreground hover:text-brand-green transition-colors">
                  Продукти
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-sm text-muted-foreground hover:text-brand-green transition-colors">
                  За нас
                </Link>
              </li>
              <li>
                <Link href="/admin/login" className="text-sm text-muted-foreground hover:text-brand-green transition-colors">
                  Админ вход
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories Preview */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-brand-blue mb-4">
              Продукти
            </h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Кухни</li>
              <li>Спални</li>
              <li>Гардероби</li>
              <li>Детски стаи</li>
              <li>Офис обзавеждане</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-brand-blue mb-4">
              Контакти
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Phone className="size-4 text-brand-green mt-0.5" />
                <div className="flex flex-col">
                  <a href="tel:+359876566262" className="text-sm font-bold hover:text-brand-blue transition-colors">
                    +359 87 656 6262
                  </a>
                  <span className="text-xs text-muted-foreground">Андрей Какрински</span>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="size-4 text-brand-green" />
                <a href="mailto:kakrinski@abv.bg" className="text-sm text-muted-foreground hover:text-brand-blue transition-colors">
                  kakrinski@abv.bg
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="size-4 text-brand-green mt-0.5" />
                <span className="text-sm text-muted-foreground">
                  гр. Нови Искър, област София-град, България
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8">
            <p className="text-xs text-muted-foreground">
              © {currentYear} Мебели Андрей Какрински. Всички права запазени.
            </p>
            <nav className="flex items-center gap-4">
              <Link href="/privacy" className="text-xs text-muted-foreground hover:text-brand-blue underline-offset-4 hover:underline">
                Политика за поверителност
              </Link>
              <Link href="/terms" className="text-xs text-muted-foreground hover:text-brand-blue underline-offset-4 hover:underline">
                Общи условия
              </Link>
            </nav>
          </div>
          <p className="text-xs text-muted-foreground italic">
            Изработено с внимание към детайла
          </p>
        </div>
      </div>
    </footer>
  );
}

