import { z } from "zod";
import { GALLERY_CATEGORIES } from "@/lib/types";

export const galleryFormSchema = z.object({
  category: z.enum(GALLERY_CATEGORIES),
  title: z
    .string()
    .trim()
    .min(3, "El título debe tener al menos 3 caracteres")
    .max(200, "El título no puede superar los 200 caracteres"),
  short_description: z
    .string()
    .trim()
    .min(10, "La descripción debe tener al menos 10 caracteres")
    .max(500, "La descripción no puede superar los 500 caracteres"),
});

export type GalleryFormValues = z.infer<typeof galleryFormSchema>;
