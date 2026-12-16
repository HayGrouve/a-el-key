"use client";

import { useState, useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { api } from "../../../convex/_generated/api";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import {
  ACTION_FAILED,
  FURNITURE_CATEGORIES,
  MAX_FEATURED_PRODUCTS,
  MIN_DESCRIPTION_LENGTH,
  MIN_NAME_LENGTH,
} from "@/lib/constants";
import { changedFields } from "@/lib/productChanges";
import { ImageUploader } from "./ImageUploader";
import { toast } from "sonner";
import type { Doc, Id } from "../../../convex/_generated/dataModel";
import { useQuery } from "convex/react";
import { Sparkles, Loader2 } from "lucide-react";
import {
  createProductAction,
  generateProductInfoAction,
  updateProductAction,
} from "@/app/admin/dashboard/actions";

const formSchema = z.object({
  name: z
    .string()
    .trim()
    .min(MIN_NAME_LENGTH, `Името трябва да е поне ${MIN_NAME_LENGTH} символа`),
  description: z
    .string()
    .trim()
    .min(
      MIN_DESCRIPTION_LENGTH,
      `Описанието трябва да е поне ${MIN_DESCRIPTION_LENGTH} символа`,
    ),
  category: z.string().min(1, "Моля, изберете категория"),
  images: z.array(z.string()).min(1, "Моля, качете поне една снимка"),
  isFeatured: z.boolean(),
});

interface ProductDialogProps {
  product?: Doc<"products"> | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ProductDialog({
  product,
  open,
  onOpenChange,
}: ProductDialogProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [question, setQuestion] = useState<"close" | "ai" | null>(null);
  const stats = useQuery(api.products.getStats);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      description: "",
      category: "",
      images: [],
      isFeatured: false,
    },
  });

  const images = form.watch("images");
  const { isDirty } = form.formState;

  // Counts the times the window was opened, closed or given another product,
  // so an AI answer that arrives late is not written over something else.
  const visit = useRef(0);

  // Reset form when product changes or dialog opens/closes
  useEffect(() => {
    visit.current += 1;
    setIsGeneratingAI(false);
    if (product) {
      form.reset({
        name: product.name,
        description: product.description,
        category: product.category,
        images: product.images,
        isFeatured: product.isFeatured,
      });
    } else {
      form.reset({
        name: "",
        description: "",
        category: "",
        images: [],
        isFeatured: false,
      });
    }
  }, [product, open, form]);

  const close = () => {
    setIsUploading(false);
    onOpenChange(false);
  };

  // Every way out of the window comes here, except a successful save.
  const handleOpenChange = (next: boolean) => {
    if (next) return onOpenChange(true);
    if (isSubmitting) return;
    if (isDirty || isUploading || isGeneratingAI) return setQuestion("close");
    close();
  };

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    // Client-side check for featured limit
    if (values.isFeatured) {
      const isCurrentlyFeatured = product?.isFeatured ?? false;
      const featuredCount = stats?.featured ?? 0;

      // If it wasn't featured before but now it is, and we're at the limit
      if (!isCurrentlyFeatured && featuredCount >= MAX_FEATURED_PRODUCTS) {
        toast.error(
          `Максималният брой препоръчани продукти е ${MAX_FEATURED_PRODUCTS}. Моля, премахнете някой от тях, преди да добавите нов.`,
        );
        return;
      }
    }

    setIsSubmitting(true);
    try {
      const fields = {
        ...values,
        images: values.images as Id<"_storage">[],
      };
      const result = product
        ? await updateProductAction(product._id, changedFields(product, fields))
        : await createProductAction(fields);

      // The form stays open with its text, so nothing typed is lost.
      if (!result.ok) {
        toast.error(result.error);
        return;
      }

      toast.success(
        product
          ? "Продуктът беше обновен успешно."
          : "Продуктът беше създаден успешно.",
      );
      close();
      form.reset();
    } catch (error) {
      console.error("Submit error:", error);
      toast.error(ACTION_FAILED);
    } finally {
      setIsSubmitting(false);
    }
  };

  const askAI = () => {
    const { name, description, category } = form.getValues();
    if (name.trim() || description.trim() || category) setQuestion("ai");
    else void handleGenerateAI();
  };

  const handleGenerateAI = async () => {
    if (!images || images.length === 0) {
      toast.error("Моля, качете поне една снимка първо.");
      return;
    }

    const askedDuring = visit.current;
    const isLate = () => visit.current !== askedDuring;

    setIsGeneratingAI(true);
    try {
      const firstImage = images[0];
      if (!firstImage) {
        toast.error("Моля, качете поне една снимка първо.");
        return;
      }

      const result = await generateProductInfoAction(
        firstImage as Id<"_storage">,
      );
      if (isLate()) return;
      if (!result.ok) {
        toast.error(result.error);
        return;
      }

      const filledIn = { shouldDirty: true };
      form.setValue("name", result.data.name, filledIn);
      form.setValue("description", result.data.description, filledIn);
      form.setValue("category", result.data.category, filledIn);

      toast.success("AI детайлите са попълнени!");
    } catch (error) {
      console.error("AI Generation error:", error);
      if (isLate()) return;
      toast.error(ACTION_FAILED);
    } finally {
      if (!isLate()) setIsGeneratingAI(false);
    }
  };

  return (
    <>
      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-5xl">
          <DialogHeader>
            <DialogTitle>
              {product ? "Редактиране на продукт" : "Добавяне на нов продукт"}
            </DialogTitle>
            <DialogDescription>
              Попълнете информацията за продукта по-долу.
            </DialogDescription>
          </DialogHeader>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="space-y-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Име на продукта</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="напр. Модерна кухня Антрацит"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="category"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Категория</FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          value={field.value}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Изберете категория" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {FURNITURE_CATEGORIES.map((category) => (
                              <SelectItem key={category} value={category}>
                                {category}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Описание</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Детайлно описание на продукта..."
                            className="min-h-[120px]"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="isFeatured"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                        <div className="space-y-0.5">
                          <FormLabel className="text-base">
                            Препоръчан продукт
                          </FormLabel>
                          <div className="text-muted-foreground text-sm">
                            Ще се показва на началната страница.
                          </div>
                        </div>
                        <FormControl>
                          <Switch
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                </div>

                <div className="space-y-6">
                  <FormField
                    control={form.control}
                    name="images"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Снимки</FormLabel>
                        <FormControl>
                          <ImageUploader
                            value={field.value as Id<"_storage">[]}
                            onChange={field.onChange}
                            isUploading={isUploading}
                            onUploadingChange={setIsUploading}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button
                    type="button"
                    variant="secondary"
                    className="bg-brand-blue/5 hover:bg-brand-blue/10 text-brand-blue border-brand-blue/30 h-12 w-full border-2 border-dashed font-bold"
                    disabled={isGeneratingAI || !images || images.length === 0}
                    onClick={askAI}
                  >
                    {isGeneratingAI ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Генериране...
                      </>
                    ) : (
                      <>
                        <Sparkles className="mr-2 h-4 w-4" />✨ Генерирай с AI
                      </>
                    )}
                  </Button>
                </div>
              </div>

              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => handleOpenChange(false)}
                  disabled={isSubmitting}
                >
                  Отказ
                </Button>
                <Button type="submit" disabled={isSubmitting || isUploading}>
                  {isSubmitting
                    ? "Запазване..."
                    : isUploading
                      ? "Качване на снимки..."
                      : "Запази"}
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>

      <AlertDialog
        open={question !== null}
        onOpenChange={(next) => !next && setQuestion(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {question === "ai"
                ? "Да заменим ли попълненото?"
                : "Да затворим ли без запазване?"}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {question === "ai"
                ? "Името, описанието и категорията ще бъдат заменени с текст от AI."
                : "Промените по този продукт ще бъдат загубени."}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>
              {question === "ai" ? "Отказ" : "Продължи редакцията"}
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                if (question === "ai") void handleGenerateAI();
                else close();
              }}
            >
              {question === "ai" ? "Замени" : "Затвори без запазване"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
