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
  productId?: string;
  children: React.ReactNode;
}

export function ContactDialog({ productName, productId, children }: ContactDialogProps) {
  const viberMessage = encodeURIComponent(
    productName && productId
      ? `Здравейте, интересувам се от продукта "${productName}" (ID: ${productId}). Може ли да ми дадете повече информация?`
      : "Здравейте, бих искал да заявя оферта за изработка на мебели."
  );
  // Fallback for desktop or non-app users
  const viberWebUrl = `https://viber.click/359876566262?text=${viberMessage}`;

  return (
    <Dialog>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl font-heading font-bold text-brand-blue">
            Запитване за оферта
          </DialogTitle>
          <DialogDescription className="text-muted-foreground text-center">
            {productName ? (
              <>
                Изберете най-удобния за Вас начин за връзка с нас относно{" "}
                <span className="text-foreground font-bold">{productName}</span>:
              </>
            ) : (
              "Изберете най-удобния за Вас начин за връзка с нас:"
            )}
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-4 mt-6">
          
          <Button
            asChild
            className="h-14 bg-brand-green hover:bg-brand-blue hover:bg-brand-blue/90 text-white font-bold text-lg gap-3 transition-colors cursor-pointer"
          >
            <a href={viberWebUrl} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="size-6" />
              Пишете ни във Viber
            </a>
          </Button>

          <Button
            variant="outline"
            asChild
            className="h-14 border-brand-blue text-brand-blue hover:bg-brand-blue hover:text-white font-bold text-lg gap-3"
          >
            <a href="tel:+359876566262">
              <Phone className="size-6" />
              Обадете се на +359 87 656 6262
            </a>
          </Button>

          <Button
            variant="ghost"
            asChild
            className="h-14 text-muted-foreground hover:text-brand-blue font-medium gap-3"
          >
            <a href={`mailto:kakrinski@abv.bg?subject=${productName ? `Запитване за ${productName}` : "Запитване за оферта"}`}>
              <Mail className="size-5" />
              kakrinski@abv.bg
            </a>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

