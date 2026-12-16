"use client";

import { useCallback, useEffect, useRef } from "react";
import { useDropzone } from "react-dropzone";
import imageCompression from "browser-image-compression";
import { useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { Button } from "@/components/ui/button";
import {
  X,
  ArrowLeft,
  ArrowRight,
  Upload,
  Loader2,
  Image as ImageIcon,
} from "lucide-react";
import { toast } from "sonner";
import Image from "next/image";
import type { Id } from "../../../convex/_generated/dataModel";
import { createUploadUrlAction } from "@/app/admin/dashboard/actions";
import { MAX_PRODUCT_PHOTOS, PHOTO_TYPES } from "@/lib/constants";

interface ImageUploaderProps {
  value: Id<"_storage">[];
  onChange: (value: Id<"_storage">[]) => void;
  isUploading: boolean;
  onUploadingChange: (isUploading: boolean) => void;
  maxImages?: number;
}

/** A refusal whose text is meant for the person at the screen. */
class UploadRefused extends Error {}

export function ImageUploader({
  value,
  onChange,
  isUploading,
  onUploadingChange,
  maxImages = MAX_PRODUCT_PHOTOS,
}: ImageUploaderProps) {
  // Photos can be removed or moved while others upload, so new ones are added
  // to the list as it is when they arrive.
  const latest = useRef(value);
  useEffect(() => {
    latest.current = value;
  }, [value]);

  // A closed window may have been opened again for another product, so photos
  // that arrive late must not be added to it.
  const isShown = useRef(true);
  useEffect(() => {
    isShown.current = true;
    return () => {
      isShown.current = false;
    };
  }, []);

  // Fetch URLs for current storage IDs to show thumbnails
  const imageUrls = useQuery(api.products.getImageUrls, { storageIds: value });

  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      if (value.length + acceptedFiles.length > maxImages) {
        toast.error(`Можете да качите максимум ${maxImages} снимки.`);
        return;
      }

      onUploadingChange(true);

      try {
        const uploadPromises = acceptedFiles.map(async (file) => {
          // 1. Compression
          const options = {
            maxSizeMB: 1,
            maxWidthOrHeight: 1920,
            useWebWorker: true,
            // Other formats, such as a phone's HEIC, are refused on save.
            fileType: PHOTO_TYPES.includes(file.type)
              ? undefined
              : "image/jpeg",
          };
          const compressedFile = await imageCompression(file, options);

          // 2. Get upload URL
          const uploadUrl = await createUploadUrlAction();
          if (!uploadUrl.ok) throw new UploadRefused(uploadUrl.error);

          // 3. Upload to Convex
          const result = await fetch(uploadUrl.data, {
            method: "POST",
            headers: { "Content-Type": compressedFile.type },
            body: compressedFile,
          });

          if (!result.ok) throw new Error("Upload failed");

          const json = (await result.json()) as { storageId: string };
          const storageId = json.storageId;
          return storageId as Id<"_storage">;
        });

        const newStorageIds = await Promise.all(uploadPromises);
        if (!isShown.current) return;
        onChange([...latest.current, ...newStorageIds]);
        toast.success("Снимките са качени успешно.");
      } catch (error) {
        console.error("Upload error:", error);
        toast.error(
          error instanceof UploadRefused
            ? error.message
            : "Възникна грешка при качването на снимките.",
        );
      } finally {
        if (isShown.current) onUploadingChange(false);
      }
    },
    [value, onChange, onUploadingChange, maxImages],
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: (acceptedFiles) => {
      void onDrop(acceptedFiles);
    },
    accept: {
      "image/*": [".jpeg", ".jpg", ".png", ".webp"],
    },
    disabled: isUploading || value.length >= maxImages,
  });

  const removeImage = (index: number) => {
    const newValue = [...value];
    newValue.splice(index, 1);
    onChange(newValue);
  };

  const moveImage = (index: number, direction: "left" | "right") => {
    const newValue = [...value];
    const newIndex = direction === "left" ? index - 1 : index + 1;

    if (newIndex < 0 || newIndex >= newValue.length) return;

    const currentItem = newValue[index];
    const targetItem = newValue[newIndex];

    if (currentItem !== undefined && targetItem !== undefined) {
      newValue[index] = targetItem;
      newValue[newIndex] = currentItem;
      onChange(newValue);
    }
  };

  return (
    <div className="space-y-4">
      <div
        {...getRootProps()}
        className={`border-muted-foreground/25 cursor-pointer rounded-lg border-2 border-dashed p-8 text-center transition-colors ${isDragActive ? "border-primary bg-primary/5" : "hover:border-primary/50"} ${isUploading || value.length >= maxImages ? "cursor-not-allowed opacity-50" : ""} `}
      >
        <input {...getInputProps()} />
        <div className="flex flex-col items-center gap-2">
          {isUploading ? (
            <Loader2 className="text-muted-foreground h-10 w-10 animate-spin" />
          ) : (
            <Upload className="text-muted-foreground h-10 w-10" />
          )}
          <div className="space-y-1">
            <p className="text-sm font-medium">
              {isDragActive
                ? "Пуснете снимките тук"
                : "Кликнете или плъзнете снимки тук"}
            </p>
            <p className="text-muted-foreground text-xs">
              JPG, PNG или WebP (макс. {maxImages} снимки)
            </p>
          </div>
        </div>
      </div>

      {value.length > 0 && (
        <div className="grid grid-cols-1 gap-8">
          {value.map((id, index) => (
            <div
              key={id}
              className="group bg-muted relative aspect-[16/10] overflow-hidden rounded-xl border-2"
            >
              {imageUrls?.[index] ? (
                <Image
                  src={imageUrls[index]}
                  alt={`Product image ${index + 1}`}
                  fill
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center">
                  <ImageIcon className="text-muted-foreground h-6 w-6" />
                </div>
              )}

              {/* Touch screens have no hover, so there the buttons always
                  show, at the bottom and without darkening the photo. */}
              <div className="absolute inset-0 flex items-center justify-center gap-2 bg-black/40 opacity-0 transition-opacity group-focus-within:opacity-100 group-hover:opacity-100 any-pointer-coarse:items-end any-pointer-coarse:gap-3 any-pointer-coarse:bg-transparent any-pointer-coarse:pb-3 any-pointer-coarse:opacity-100">
                <Button
                  type="button"
                  variant="secondary"
                  size="icon"
                  className="size-8 any-pointer-coarse:size-11"
                  aria-label={`Премести снимка ${index + 1} напред`}
                  onClick={(e) => {
                    e.stopPropagation();
                    moveImage(index, "left");
                  }}
                  disabled={index === 0}
                >
                  <ArrowLeft className="h-4 w-4" />
                </Button>
                <Button
                  type="button"
                  variant="destructive"
                  size="icon"
                  className="size-8 any-pointer-coarse:size-11"
                  aria-label={`Премахни снимка ${index + 1}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    removeImage(index);
                  }}
                >
                  <X className="h-4 w-4" />
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  size="icon"
                  className="size-8 any-pointer-coarse:size-11"
                  aria-label={`Премести снимка ${index + 1} назад`}
                  onClick={(e) => {
                    e.stopPropagation();
                    moveImage(index, "right");
                  }}
                  disabled={index === value.length - 1}
                >
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>

              {index === 0 && (
                <div className="bg-primary text-primary-foreground absolute top-1 left-1 rounded px-1.5 py-0.5 text-[10px] font-bold uppercase">
                  Основна
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
