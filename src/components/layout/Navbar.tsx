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

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/logo.png"
            alt="Мебели на Андрей Какрински"
            width={180}
            height={60}
            className="h-12 w-auto"
            priority
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium transition-colors hover:text-brand-blue"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Desktop Contact CTA */}
        <div className="hidden md:flex items-center gap-4">
          <div className="flex flex-col items-end mr-2">
            <a
              href="tel:+359876566262"
              className="text-sm font-bold flex items-center gap-1 hover:text-brand-blue transition-colors"
            >
              <Phone className="size-4 text-brand-green" />
              +359 87 656 6262
            </a>
            <span className="text-xs text-muted-foreground">Нови Искър, София</span>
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
              <div className="flex flex-col gap-4 mt-8">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-lg font-medium p-2 rounded-md hover:bg-accent"
                    onClick={() => setIsOpen(false)}
                  >
                    {link.name}
                  </Link>
                ))}
                <div className="border-t pt-4 mt-4 flex flex-col gap-4">
                  <a
                    href="tel:+359876566262"
                    className="flex items-center gap-2 p-2 font-bold text-brand-blue"
                  >
                    <Phone className="size-5 text-brand-green" />
                    +359 87 656 6262
                  </a>
                  <a
                    href="mailto:kakrinski@abv.bg"
                    className="flex items-center gap-2 p-2 text-muted-foreground"
                  >
                    <Mail className="size-5" />
                    kakrinski@abv.bg
                  </a>
                  <ContactDialog>
                    <Button 
                      className="w-full bg-brand-blue cursor-pointer" 
                      onClick={() => setIsOpen(false)}
                    >
                      Заявете оферта
                    </Button>
                  </ContactDialog>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </header>
  );
}

