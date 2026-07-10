"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { GALLERY_CATEGORIES, type GalleryCategory } from "@/lib/types";
import { createGallery, updateGallery, type GalleryActionState } from "@/lib/actions/galleries";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ImageUploadField } from "@/components/admin/image-upload-field";

type GalleryFormProps = {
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

export function GalleryForm({ galleryId, defaultValues }: GalleryFormProps) {
  const action = galleryId ? updateGallery.bind(null, galleryId) : createGallery;
  const [state, formAction] = useActionState(action, initialState);

  return (
    <form action={formAction} className="flex max-w-2xl flex-col gap-6">
      <div className="flex flex-col gap-2">
        <Label htmlFor="category">Categoría</Label>
        <Select name="category" defaultValue={defaultValues?.category ?? GALLERY_CATEGORIES[0]}>
          <SelectTrigger id="category" className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {GALLERY_CATEGORIES.map((category) => (
              <SelectItem key={category} value={category}>
                {category}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {state?.fieldErrors?.category && (
          <p className="text-sm text-destructive">{state.fieldErrors.category[0]}</p>
        )}
      </div>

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
          defaultImageUrl={defaultValues?.image2Url}
        />
        <ImageUploadField
          name="image3"
          label="Imagen 3"
          defaultImageUrl={defaultValues?.image3Url}
        />
      </div>

      {state?.error && <p className="text-sm text-destructive">{state.error}</p>}

      <SubmitButton isEdit={Boolean(galleryId)} />
    </form>
  );
}

function SubmitButton({ isEdit }: { isEdit: boolean }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-fit">
      {pending ? "Guardando..." : isEdit ? "Guardar cambios" : "Crear galería"}
    </Button>
  );
}
