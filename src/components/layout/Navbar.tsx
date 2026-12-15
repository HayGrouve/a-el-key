"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ContactDialog } from "@/components/products/ContactDialog";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";

const NAV_LINKS = [
  { name: "Начало", href: "/" },
  { name: "Продукти", href: "/products" },
  { name: "За нас", href: "/about" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <header className="bg-background/95 supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 w-full border-b backdrop-blur">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <div className="flex items-center gap-4">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/logo.png"
              alt="Мебели на Андрей Какрински"
              width={180}
              height={60}
              className="h-12 w-auto"
              priority
            />
            <span className="text-muted-foreground border-border hidden border-l pl-3 text-[13px] font-medium italic sm:block">
              където мебелите са изкуство
            </span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="hover:text-brand-blue text-sm font-medium transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Desktop Contact CTA */}
        <div className="hidden items-center gap-4 md:flex">
          <div className="mr-2 flex flex-col items-end">
            <a
              href="tel:+359876566262"
              className="hover:text-brand-blue flex items-center gap-1 text-sm font-bold transition-colors"
            >
              <Phone className="text-brand-green size-4" />
              +359 87 656 6262
            </a>
          </div>
          <ContactDialog>
            <Button className="bg-brand-blue hover:bg-brand-blue/90 cursor-pointer">
              Заявете оферта
            </Button>
          </ContactDialog>
        </div>

        {/* Mobile Menu Trigger */}
        <div className="md:hidden">
          <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="size-6" />
                <span className="sr-only">Отвори менюто</span>
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-xs">
              <DialogHeader>
                <DialogTitle className="text-left">Меню</DialogTitle>
                <DialogDescription className="sr-only">
                  Навигационно меню за мобилни устройства
                </DialogDescription>
              </DialogHeader>
              <div className="mt-8 flex flex-col gap-4">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="hover:bg-accent rounded-md p-2 text-lg font-medium"
                    onClick={() => setIsOpen(false)}
                  >
                    {link.name}
                  </Link>
                ))}
                <div className="mt-4 flex flex-col gap-4 border-t pt-4">
                  <a
                    href="tel:+359876566262"
                    className="text-brand-blue flex items-center gap-2 p-2 font-bold"
                  >
                    <Phone className="text-brand-green size-5" />
                    +359 87 656 6262
                  </a>
                  <a
                    href="mailto:kakrinski@abv.bg"
                    className="text-muted-foreground flex items-center gap-2 p-2"
                  >
                    <Mail className="size-5" />
                    kakrinski@abv.bg
                  </a>
                  <Button
                    className="bg-brand-blue w-full cursor-pointer"
                    onClick={() => {
                      setIsOpen(false);
                      setIsContactOpen(true);
                    }}
                  >
                    Заявете оферта
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
          {/* Outside the menu, or it would close together with it */}
          <ContactDialog open={isContactOpen} onOpenChange={setIsContactOpen} />
        </div>
      </div>
    </header>
  );
}
