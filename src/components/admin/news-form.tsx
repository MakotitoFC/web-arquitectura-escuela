"use client";

import { useActionState, useEffect, useState } from "react";
import { toast } from "sonner";
import type { NewsCategory } from "@/lib/types";
import { createNews, updateNews, type NewsActionState } from "@/lib/actions/news";
import { SubmitProgress } from "@/components/admin/submit-progress";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CategorySelect } from "@/components/admin/category-select";
import { ImageUploadField } from "@/components/admin/image-upload-field";

type NewsFormProps = {
  categories: string[];
  imageRequired: boolean;
  newsId?: string;
  defaultValues?: {
    category: NewsCategory;
    title: string;
    short_description: string;
    publication_date: string;
    author: string;
    content: string;
    imageUrl: string | null;
  };
};

const initialState: NewsActionState = null;

export function NewsForm({ categories, imageRequired, newsId, defaultValues }: NewsFormProps) {
  const action = newsId ? updateNews.bind(null, newsId) : createNews;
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
        kind="news"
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
          rows={3}
          defaultValue={defaultValues?.short_description}
          required
        />
        {state?.fieldErrors?.short_description && (
          <p className="text-sm text-destructive">{state.fieldErrors.short_description[0]}</p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="publication_date">Fecha</Label>
          <Input
            id="publication_date"
            name="publication_date"
            type="date"
            defaultValue={defaultValues?.publication_date}
            required
          />
          {state?.fieldErrors?.publication_date && (
            <p className="text-sm text-destructive">{state.fieldErrors.publication_date[0]}</p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="author">Redactor</Label>
          <Input id="author" name="author" defaultValue={defaultValues?.author} required />
          {state?.fieldErrors?.author && (
            <p className="text-sm text-destructive">{state.fieldErrors.author[0]}</p>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="content">Contenido</Label>
        <Textarea
          id="content"
          name="content"
          rows={10}
          placeholder="Puedes separar párrafos con una línea en blanco."
          defaultValue={defaultValues?.content}
          required
        />
        {state?.fieldErrors?.content && (
          <p className="text-sm text-destructive">{state.fieldErrors.content[0]}</p>
        )}
      </div>

      <div className="rounded-lg border p-4">
        <ImageUploadField
          name="image"
          thumbName="image_thumb"
          onBusyChange={setBusy}
          label="Imagen destacada"
          required={imageRequired}
          removable={!imageRequired}
          defaultImageUrl={defaultValues?.imageUrl}
        />
      </div>

      {state?.error && <p className="text-sm text-destructive">{state.error}</p>}

      <SubmitProgress
        disabled={busy}
        label={newsId ? "Guardar cambios" : "Crear noticia"}
        pendingLabel="Guardando..."
      />
    </form>
  );
}
