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
import { removeNews } from "@/lib/actions/news";
import type { News } from "@/lib/types";

export function NewsTable({ items }: { items: News[] }) {
  if (items.length === 0) {
    return (
      <div className="rounded-lg border py-16 text-center text-sm text-muted-foreground">
        No se encontraron noticias con los filtros aplicados.
      </div>
    );
  }

  return (
    <div className="rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Categoría</TableHead>
            <TableHead>Título</TableHead>
            <TableHead>Fecha</TableHead>
            <TableHead>Redactor</TableHead>
            <TableHead className="text-right">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.map((item) => (
            <TableRow key={item.id}>
              <TableCell>
                <Badge variant="secondary">{item.category}</Badge>
              </TableCell>
              <TableCell className="max-w-xs truncate font-medium">{item.title}</TableCell>
              <TableCell className="text-muted-foreground">
                {new Date(`${item.publication_date}T00:00:00`).toLocaleDateString("es-PE")}
              </TableCell>
              <TableCell className="text-muted-foreground">{item.author}</TableCell>
              <TableCell className="text-right">
                <div className="flex justify-end gap-1">
                  <Button variant="ghost" size="icon-sm" asChild>
                    <Link href={`/admin/noticias/${item.id}`} aria-label="Editar">
                      <Pencil className="h-4 w-4" />
                    </Link>
                  </Button>
                  <ConfirmDeleteDialog
                    title="Eliminar noticia"
                    description={`Esta acción eliminará "${item.title}" de forma permanente.`}
                    onConfirm={removeNews.bind(null, item.id)}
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
