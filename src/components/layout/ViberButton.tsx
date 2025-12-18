"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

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
        "fixed bottom-6 right-6 z-40 flex items-center justify-center p-3 rounded-full bg-[#7360f2] text-white shadow-lg transition-all duration-300 hover:scale-110 active:scale-95 group",
        isVisible ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0 pointer-events-none"
      )}
      aria-label="Свържете се с нас по Viber"
    >
      <span className="absolute right-full mr-3 px-3 py-1.5 rounded-lg bg-white text-[#7360f2] text-sm font-bold shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap hidden sm:block pointer-events-none">
        Пишете ни във Viber
      </span>
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="size-7"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M17.571 19.143c-.937.147-3.951-1.253-6.196-3.518-2.245-2.265-3.616-5.289-3.468-6.226.148-.936 1.341-1.64 2.126-1.64.21 0 .399.006.561.02.502.04 1.109.186 1.439.882.33.696.882 2.307.882 2.307s.147.458.016.791c-.131.334-.51.721-.51.721s-.293.284-.108.647c.184.363 1.127 1.838 2.342 2.893 1.216 1.055 2.509 1.638 2.872 1.822.364.185.647-.107.647-.107s.388-.38.722-.51c.333-.131.791.016.791.016s1.611.551 2.307.882c.696.33.842.937.882 1.438.014.163.02.352.02.562 0 .785-.704 1.978-1.64 2.126l-.066-.005zM12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.95 17.15c-.244.595-.568 1.144-.961 1.63-.444.549-1.246 1.144-1.921 1.43-.889.376-1.571.491-2.614.491-1.042 0-2.012-.116-2.901-.491-1.688-.711-3.2-1.89-4.267-3.32-1.066-1.431-1.777-3.076-2.012-4.755-.235-1.68-.118-3.355.347-4.897.465-1.542 1.268-2.9 2.361-3.95 1.094-1.05 2.427-1.782 3.868-2.13 1.442-.347 2.946-.347 4.388 0 1.442.347 2.775 1.08 3.868 2.13 1.094 1.05 1.896 2.408 2.361 3.95.465 1.542.582 3.217.347 4.897-.235 1.68-.946 3.324-2.012 4.755a9.66 9.66 0 0 1-.468.56z" />
      </svg>
    </a>
  );
}

