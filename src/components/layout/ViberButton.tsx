"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import Image from "next/image";

export function ViberButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  return (
    <a
      href="viber://chat?number=%2B359876566262"
      className={cn(
        "fixed bottom-6 right-6 z-40 flex items-center justify-center rounded-full shadow-lg transition-all duration-300 hover:scale-110 active:scale-95 group bg-transparent",
        isVisible ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0 pointer-events-none"
      )}
      aria-label="Свържете се с нас по Viber"
    >
      <span className="absolute right-full mr-3 px-3 py-1.5 rounded-lg bg-white text-[#7360f2] text-sm font-bold shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap hidden sm:block pointer-events-none border">
        Пишете ни във Viber
      </span>
      <Image
        src="/viber.png"
        alt="Viber"
        width={60}
        height={60}
        className="size-14 md:size-16"
      />
    </a>
  );
}
