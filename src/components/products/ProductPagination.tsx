"use client";

import Link from "next/link";
import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ProductPaginationProps {
  currentPage: number;
  totalPages: number;
  addressOf: (page: number) => string;
  onPageChange: (page: number) => void;
}

export function ProductPagination({
  currentPage,
  totalPages,
  addressOf,
  onPageChange,
}: ProductPaginationProps) {
  if (totalPages <= 1) return null;

  const getPageNumbers = () => {
    const pages = [];
    const showMax = 5;

    if (totalPages <= showMax) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Logic for ellipsis
      if (currentPage <= 3) {
        pages.push(1, 2, 3, 4, "ellipsis", totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(
          1,
          "ellipsis",
          totalPages - 3,
          totalPages - 2,
          totalPages - 1,
          totalPages,
        );
      } else {
        pages.push(
          1,
          "ellipsis",
          currentPage - 1,
          currentPage,
          currentPage + 1,
          "ellipsis",
          totalPages,
        );
      }
    }
    return pages;
  };

  // Links, so search engines and "open in a new tab" reach every page. A plain
  // click still goes through onPageChange, which shows that it is loading.
  const linkTo = (page: number) => ({
    href: addressOf(page),
    prefetch: false,
    onNavigate: (event: { preventDefault: () => void }) => {
      event.preventDefault();
      onPageChange(page);
    },
  });

  const arrow = (page: number, label: string, icon: React.ReactNode) => {
    const isOff = page < 1 || page > totalPages;
    const content = (
      <>
        {icon}
        <span className="sr-only">{label}</span>
      </>
    );
    return (
      <Button
        variant="outline"
        size="icon"
        disabled={isOff}
        asChild={!isOff}
        className="border-muted h-10 w-10 rounded-full"
      >
        {isOff ? content : <Link {...linkTo(page)}>{content}</Link>}
      </Button>
    );
  };

  return (
    <nav
      aria-label="Страници"
      className="mt-12 flex items-center justify-center space-x-2"
    >
      {arrow(
        currentPage - 1,
        "Предишна страница",
        <ChevronLeft className="h-5 w-5" />,
      )}

      <div className="flex items-center space-x-2">
        {getPageNumbers().map((page, index) => {
          if (page === "ellipsis") {
            return (
              <div key={`ellipsis-${index}`} className="px-2">
                <MoreHorizontal className="text-muted-foreground h-4 w-4" />
              </div>
            );
          }

          const pageNum = page as number;
          return (
            <Button
              key={pageNum}
              variant={currentPage === pageNum ? "default" : "outline"}
              asChild
              className={cn(
                "h-10 w-10 rounded-full p-0 font-bold transition-all duration-300",
                currentPage === pageNum
                  ? "bg-brand-blue scale-110 text-white shadow-md"
                  : "text-muted-foreground hover:text-brand-blue hover:border-brand-blue",
              )}
            >
              <Link
                {...linkTo(pageNum)}
                aria-label={`Страница ${pageNum}`}
                aria-current={currentPage === pageNum ? "page" : undefined}
              >
                {pageNum}
              </Link>
            </Button>
          );
        })}
      </div>

      {arrow(
        currentPage + 1,
        "Следваща страница",
        <ChevronRight className="h-5 w-5" />,
      )}
    </nav>
  );
}
