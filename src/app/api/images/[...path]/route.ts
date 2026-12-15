import { query } from "@/lib/db";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ path: string[] }> },
) {
  const { path } = await params;
  const [image] = await query<{ content_type: string; data: Buffer }>(
    "SELECT content_type, data FROM images WHERE path = $1",
    [path.join("/")],
  );

  if (!image) return new Response("Not found", { status: 404 });

  return new Response(new Uint8Array(image.data), {
    headers: {
      "Content-Type": image.content_type,
      // Los nombres son UUID únicos: el contenido nunca cambia.
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
