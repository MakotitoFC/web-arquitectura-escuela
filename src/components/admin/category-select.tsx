"use client";

import { useState, useTransition } from "react";
import { Plus, X } from "lucide-react";
import { createCategory } from "@/lib/actions/categories";
import type { CategoryKind } from "@/lib/categories";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function CategorySelect({
  kind,
  categories,
  defaultValue,
  error,
}: {
  kind: CategoryKind;
  categories: string[];
  defaultValue?: string;
  error?: string;
}) {
  const [options, setOptions] = useState(categories);
  const [value, setValue] = useState(defaultValue ?? categories[0] ?? "");
  const [adding, setAdding] = useState(false);
  const [newName, setNewName] = useState("");
  const [addError, setAddError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  // Incluye la categoría actual aunque ya no figure en la lista.
  const shown = value && !options.includes(value) ? [...options, value] : options;

  function add() {
    setAddError(null);
    startTransition(async () => {
      const result = await createCategory(kind, newName);
      if (result.error || !result.name) {
        setAddError(result.error ?? "No se pudo crear la categoría.");
        return;
      }
      const name = result.name;
      setOptions((prev) => (prev.includes(name) ? prev : [...prev, name]));
      setValue(name);
      setNewName("");
      setAdding(false);
    });
  }

  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor="category">Categoría</Label>
      <div className="flex gap-2">
        <Select name="category" value={value} onValueChange={setValue}>
          <SelectTrigger id="category" className="w-full">
            <SelectValue placeholder="Selecciona una categoría" />
          </SelectTrigger>
          <SelectContent>
            {shown.map((category) => (
              <SelectItem key={category} value={category}>
                {category}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button
          type="button"
          variant="outline"
          onClick={() => setAdding((v) => !v)}
          aria-label={adding ? "Cancelar nueva categoría" : "Nueva categoría"}
        >
          {adding ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          <span className="hidden sm:inline">{adding ? "Cancelar" : "Nueva"}</span>
        </Button>
      </div>

      {adding && (
        <div className="flex gap-2">
          <Input
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault(); // no enviar el formulario principal
                if (newName.trim() && !pending) add();
              }
            }}
            placeholder="Nombre de la nueva categoría"
            maxLength={60}
            autoFocus
          />
          <Button type="button" onClick={add} disabled={pending || newName.trim().length < 2}>
            {pending ? "Creando..." : "Crear"}
          </Button>
        </div>
      )}
      {addError && <p className="text-sm text-destructive">{addError}</p>}
      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  );
}
