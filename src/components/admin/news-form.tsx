"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { NEWS_CATEGORIES, type NewsCategory } from "@/lib/types";
import { createNews, updateNews, type NewsActionState } from "@/lib/actions/news";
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

type NewsFormProps = {
  newsId?: string;
  defaultValues?: {
    category: NewsCategory;
    title: string;
    short_description: string;
    publication_date: string;
    author: string;
    content: string;
    imageUrl: string;
  };
};

const initialState: NewsActionState = null;

export function NewsForm({ newsId, defaultValues }: NewsFormProps) {
  const action = newsId ? updateNews.bind(null, newsId) : createNews;
  const [state, formAction] = useActionState(action, initialState);

  return (
    <form action={formAction} className="flex max-w-2xl flex-col gap-6">
      <div className="flex flex-col gap-2">
        <Label htmlFor="category">Categoría</Label>
        <Select name="category" defaultValue={defaultValues?.category ?? NEWS_CATEGORIES[0]}>
          <SelectTrigger id="category" className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {NEWS_CATEGORIES.map((category) => (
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
          label="Imagen destacada"
          required={!defaultValues}
          defaultImageUrl={defaultValues?.imageUrl}
        />
      </div>

      {state?.error && <p className="text-sm text-destructive">{state.error}</p>}

      <SubmitButton isEdit={Boolean(newsId)} />
    </form>
  );
}

function SubmitButton({ isEdit }: { isEdit: boolean }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-fit">
      {pending ? "Guardando..." : isEdit ? "Guardar cambios" : "Crear noticia"}
    </Button>
  );
}
