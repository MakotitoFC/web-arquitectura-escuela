import { z } from "zod";
import { NEWS_CATEGORIES } from "@/lib/types";

export const newsFormSchema = z.object({
  category: z.enum(NEWS_CATEGORIES),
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
  publication_date: z.string().min(1, "La fecha es obligatoria"),
  author: z
    .string()
    .trim()
    .min(2, "El redactor debe tener al menos 2 caracteres")
    .max(150, "El redactor no puede superar los 150 caracteres"),
  content: z
    .string()
    .trim()
    .min(20, "El contenido debe tener al menos 20 caracteres"),
});

export type NewsFormValues = z.infer<typeof newsFormSchema>;
