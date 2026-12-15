"use client";

import { useActionState } from "react";
import type { GalleryCategory } from "@/lib/types";
import { createGallery, updateGallery, type GalleryActionState } from "@/lib/actions/galleries";
import { SubmitProgress } from "@/components/admin/submit-progress";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CategorySelect } from "@/components/admin/category-select";
import { ImageUploadField } from "@/components/admin/image-upload-field";

type GalleryFormProps = {
  categories: string[];
  galleryId?: string;
  defaultValues?: {
    category: GalleryCategory;
    title: string;
    short_description: string;
    image1Url: string;
    image2Url: string | null;
    image3Url: string | null;
  };
};

const initialState: GalleryActionState = null;

export function GalleryForm({ categories, galleryId, defaultValues }: GalleryFormProps) {
  const action = galleryId ? updateGallery.bind(null, galleryId) : createGallery;
  const [state, formAction] = useActionState(action, initialState);

  return (
    <form action={formAction} className="flex max-w-2xl flex-col gap-6">
      <CategorySelect
        kind="gallery"
        categories={categories}
        defaultValue={defaultValues?.category}
        error={state?.fieldErrors?.category?.[0]}
      />

      <div className="flex flex-col gap-2">
        <Label htmlFor="title">Título</Label>
        <Input id="title" name="title" defaultValue={defaultValues?.title} required />
        {state?.fieldErrors?.title && (
          <p className="text-sm text-destructive">{state.fieldErrors.title[0]}</p>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="short_description">Descripción corta</Label>
        <Textarea
          id="short_description"
          name="short_description"
          rows={4}
          defaultValue={defaultValues?.short_description}
          required
        />
        {state?.fieldErrors?.short_description && (
          <p className="text-sm text-destructive">{state.fieldErrors.short_description[0]}</p>
        )}
      </div>

      <div className="flex flex-col gap-4 rounded-lg border p-4">
        <p className="text-sm font-medium">Imágenes</p>
        <ImageUploadField
          name="image1"
          label="Imagen 1"
          required={!defaultValues}
          defaultImageUrl={defaultValues?.image1Url}
        />
        <ImageUploadField
          name="image2"
          label="Imagen 2"
          removable
          defaultImageUrl={defaultValues?.image2Url}
        />
        <ImageUploadField
          name="image3"
          label="Imagen 3"
          removable
          defaultImageUrl={defaultValues?.image3Url}
        />
      </div>

      {state?.error && <p className="text-sm text-destructive">{state.error}</p>}

      <SubmitProgress
        label={galleryId ? "Guardar cambios" : "Crear galería"}
        pendingLabel="Guardando..."
      />
    </form>
  );
}
