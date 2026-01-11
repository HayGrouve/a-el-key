import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-muted/50 border-t">
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Brand Info */}
          <div className="col-span-1 flex flex-col gap-4 md:col-span-1">
            <Link href="/" className="inline-block">
              <Image
                src="/logo.png"
                alt="Мебели на Андрей Какрински"
                width={150}
                height={50}
                className="h-10 w-auto"
              />
            </Link>
            <p className="text-muted-foreground mt-2 text-sm">
              Професионалнa изработка на мебели по поръчка. Качество и внимание
              към всеки детайл от 2002 г.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-brand-blue mb-4 text-sm font-bold tracking-wider uppercase">
              Навигация
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="text-muted-foreground hover:text-brand-green text-sm transition-colors"
                >
                  Начало
                </Link>
              </li>
              <li>
                <Link
                  href="/products"
                  className="text-muted-foreground hover:text-brand-green text-sm transition-colors"
                >
                  Продукти
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-muted-foreground hover:text-brand-green text-sm transition-colors"
                >
                  За нас
                </Link>
              </li>
              <li>
                <Link
                  href="/admin/login"
                  className="text-muted-foreground hover:text-brand-green text-sm transition-colors"
                >
                  Админ вход
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories Preview */}
          <div>
            <h3 className="text-brand-blue mb-4 text-sm font-bold tracking-wider uppercase">
              Продукти
            </h3>
            <ul className="text-muted-foreground space-y-2 text-sm">
              <li>Кухни</li>
              <li>Спални</li>
              <li>Гардероби</li>
              <li>Детски стаи</li>
              <li>Офис обзавеждане</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-brand-blue mb-4 text-sm font-bold tracking-wider uppercase">
              Контакти
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Phone className="text-brand-green mt-0.5 size-4" />
                <div className="flex flex-col">
                  <a
                    href="tel:+359876566262"
                    className="hover:text-brand-blue text-sm font-bold transition-colors"
                  >
                    +359 87 656 6262
                  </a>
                  <span className="text-muted-foreground text-xs">
                    Андрей Какрински
                  </span>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-brand-green size-4" />
                <a
                  href="mailto:kakrinski@abv.bg"
                  className="text-muted-foreground hover:text-brand-blue text-sm transition-colors"
                >
                  kakrinski@abv.bg
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="text-brand-green mt-0.5 size-4" />
                <span className="text-muted-foreground text-sm">
                  Доставка и монтаж в цялата страна и чужбина
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t pt-8 md:flex-row">
          <div className="flex flex-col items-center gap-4 md:flex-row md:gap-8">
            <p className="text-muted-foreground text-xs">
              © {currentYear} Мебели Андрей Какрински. Всички права запазени.
            </p>
            <nav className="flex items-center gap-4">
              <Link
                href="/privacy"
                className="text-muted-foreground hover:text-brand-blue text-xs underline-offset-4 hover:underline"
              >
                Политика за поверителност
              </Link>
              <Link
                href="/terms"
                className="text-muted-foreground hover:text-brand-blue text-xs underline-offset-4 hover:underline"
              >
                Общи условия
              </Link>
            </nav>
          </div>
          <p className="text-muted-foreground text-xs italic">
            Изработено с внимание към детайла
          </p>
        </div>
      </div>
    </footer>
  );
}
