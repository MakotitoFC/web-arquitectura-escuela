import Image from "next/image";
import Link from "next/link";
import { Pencil } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ConfirmDeleteDialog } from "@/components/admin/confirm-delete-dialog";
import { removeGallery } from "@/lib/actions/galleries";
import { getThumbUrl } from "@/lib/storage";
import type { Gallery } from "@/lib/types";

export function GalleryTable({ items }: { items: Gallery[] }) {
  if (items.length === 0) {
    return (
      <div className="rounded-lg border py-16 text-center text-sm text-muted-foreground">
        No se encontraron galerías con los filtros aplicados.
      </div>
    );
  }

  return (
    <div className="rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Imagen</TableHead>
            <TableHead>Categoría</TableHead>
            <TableHead>Título</TableHead>
            <TableHead>Fecha de creación</TableHead>
            <TableHead className="text-right">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.map((item) => (
            <TableRow key={item.id}>
              <TableCell>
                <div className="relative h-12 w-12 overflow-hidden rounded-md border">
                  <Image
                    src={getThumbUrl(item.image_paths[0] ?? null)}
                    sizes="48px"
                    alt={item.title}
                    fill
                    className="object-cover"
                  />
                </div>
              </TableCell>
              <TableCell>
                <Badge variant="secondary">{item.category}</Badge>
              </TableCell>
              <TableCell className="max-w-xs truncate font-medium">{item.title}</TableCell>
              <TableCell className="text-muted-foreground">
                {new Date(item.created_at).toLocaleDateString("es-PE")}
              </TableCell>
              <TableCell className="text-right">
                <div className="flex justify-end gap-1">
                  <Button variant="ghost" size="icon-sm" asChild>
                    <Link href={`/admin/galeria/${item.id}`} aria-label="Editar">
                      <Pencil className="h-4 w-4" />
                    </Link>
                  </Button>
                  <ConfirmDeleteDialog
                    title="Eliminar galería"
                    description={`Esta acción eliminará "${item.title}" y sus imágenes de forma permanente.`}
                    onConfirm={removeGallery.bind(null, item.id)}
                  />
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
