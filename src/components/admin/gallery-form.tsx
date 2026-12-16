"use client";

import { useActionState, useEffect, useState } from "react";
import { toast } from "sonner";
import type { GalleryCategory } from "@/lib/types";
import { createGallery, updateGallery, type GalleryActionState } from "@/lib/actions/galleries";
import { SubmitProgress } from "@/components/admin/submit-progress";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CategorySelect } from "@/components/admin/category-select";
import { MultiImageUpload, type ExistingImage } from "@/components/admin/multi-image-upload";

type GalleryFormProps = {
  categories: string[];
  imageRequired: boolean;
  galleryId?: string;
  defaultValues?: {
    category: GalleryCategory;
    title: string;
    short_description: string;
    images: ExistingImage[];
  };
};

const initialState: GalleryActionState = null;

export function GalleryForm({ categories, imageRequired, galleryId, defaultValues }: GalleryFormProps) {
  const action = galleryId ? updateGallery.bind(null, galleryId) : createGallery;
  const [state, formAction] = useActionState(action, initialState);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!state) return;
    if (state.error) toast.error(state.error, { id: "save" });
    else if (state.fieldErrors) toast.error("Revisa los campos marcados en rojo.", { id: "save" });
  }, [state]);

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

      <div className="rounded-lg border p-4">
        <MultiImageUpload required={imageRequired} existing={defaultValues?.images} onBusyChange={setBusy} />
      </div>

      {state?.error && <p className="text-sm text-destructive">{state.error}</p>}

      <SubmitProgress
        disabled={busy}
        label={galleryId ? "Guardar cambios" : "Crear galería"}
        pendingLabel="Guardando..."
      />
    </form>
  );
}
