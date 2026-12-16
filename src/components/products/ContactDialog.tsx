"use client";

import { Phone, Mail, MessageCircle } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface ContactDialogProps {
  productName?: string;
  /** The button that opens the window. Leave out when `open` is controlled. */
  children?: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function ContactDialog({
  productName,
  children,
  open,
  onOpenChange,
}: ContactDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {children && <DialogTrigger asChild>{children}</DialogTrigger>}
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-heading text-brand-blue text-2xl font-bold">
            Запитване за оферта
          </DialogTitle>
          <DialogDescription className="text-muted-foreground text-center">
            {productName ? (
              <>
                Изберете най-удобния за Вас начин за връзка с нас относно{" "}
                <span className="text-foreground font-bold">{productName}</span>
                :
              </>
            ) : (
              "Изберете най-удобния за Вас начин за връзка с нас:"
            )}
          </DialogDescription>
        </DialogHeader>
        <div className="mt-6 flex flex-col gap-4">
          <Button
            asChild
            className="bg-brand-green hover:bg-brand-blue hover:bg-brand-blue/90 h-14 cursor-pointer gap-3 text-lg font-bold text-white transition-colors"
          >
            <a href="viber://chat?number=%2B359876566262">
              <MessageCircle className="size-6" />
              Пишете ни във Viber
            </a>
          </Button>

          <Button
            variant="outline"
            asChild
            className="border-brand-blue text-brand-blue hover:bg-brand-blue h-14 gap-3 text-lg font-bold hover:text-white"
          >
            <a href="tel:+359876566262">
              <Phone className="size-6" />
              Обадете се на +359 87 656 6262
            </a>
          </Button>

          <Button
            variant="ghost"
            asChild
            className="text-muted-foreground hover:text-brand-blue h-14 gap-3 font-medium"
          >
            <a
              href={`mailto:kakrinski@abv.bg?subject=${productName ? `Запитване за ${productName}` : "Запитване за оферта"}`}
            >
              <Mail className="size-5" />
              kakrinski@abv.bg
            </a>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
