"use client";

import { useState, useTransition } from "react";
import { Check, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { notifyContentChanged } from "@/lib/live-content";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ConfirmDeleteDialog } from "@/components/admin/confirm-delete-dialog";
import { createCategory, deleteCategory, renameCategory } from "@/lib/actions/categories";
import type { CategoryKind, CategoryWithUsage } from "@/lib/categories";

export function CategoryManager({
  kind,
  title,
  items,
}: {
  kind: CategoryKind;
  title: string;
  items: CategoryWithUsage[];
}) {
  return (
    <div className="flex flex-col gap-3 rounded-lg border p-4">
      <h3 className="text-sm font-semibold">{title}</h3>

      {items.length === 0 && <p className="text-sm text-muted-foreground">Aún no hay categorías.</p>}
      <ul className="flex flex-col gap-2">
        {items.map((item) => (
          <CategoryRow key={`${item.id}-${item.name}`} item={item} />
        ))}
      </ul>

      <AddCategory kind={kind} />
    </div>
  );
}

function CategoryRow({ item }: { item: CategoryWithUsage }) {
  const [name, setName] = useState(item.name);
  const [isPending, startTransition] = useTransition();
  const changed = name.trim() !== item.name;

  function save() {
    startTransition(async () => {
      const result = await renameCategory(item.id, name);
      if (result.error) {
        toast.error(result.error);
        setName(item.name);
        return;
      }
      toast.success("Categoría actualizada.");
      notifyContentChanged();
    });
  }

  return (
    <li className="flex items-center gap-2">
      <Input
        value={name}
        onChange={(e) => setName(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && changed && !isPending) save();
        }}
        maxLength={60}
        aria-label={`Nombre de la categoría ${item.name}`}
      />
      {changed ? (
        <Button type="button" size="sm" onClick={save} disabled={isPending || name.trim().length < 2}>
          <Check className="h-4 w-4" /> Guardar
        </Button>
      ) : (
        <Badge variant="secondary" className="shrink-0">
          {item.usage} en uso
        </Badge>
      )}
      {item.usage > 0 ? (
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          disabled
          title="No se puede eliminar: tiene contenido"
          aria-label="No se puede eliminar: tiene contenido"
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      ) : (
        <ConfirmDeleteDialog
          title="¿Eliminar esta categoría?"
          description={`Se eliminará la categoría «${item.name}». No tiene contenido asociado.`}
          onConfirm={() => deleteCategory(item.id)}
        />
      )}
    </li>
  );
}

function AddCategory({ kind }: { kind: CategoryKind }) {
  const [name, setName] = useState("");
  const [isPending, startTransition] = useTransition();

  function add() {
    startTransition(async () => {
      const result = await createCategory(kind, name);
      if (result.error) {
        toast.error(result.error);
        return;
      }
      toast.success("Categoría creada.");
      notifyContentChanged();
      setName("");
    });
  }

  return (
    <div className="flex gap-2 border-t pt-3">
      <Input
        value={name}
        onChange={(e) => setName(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && name.trim().length >= 2 && !isPending) add();
        }}
        placeholder="Nueva categoría"
        maxLength={60}
      />
      <Button type="button" onClick={add} disabled={isPending || name.trim().length < 2}>
        <Plus className="h-4 w-4" /> Agregar
      </Button>
    </div>
  );
}
