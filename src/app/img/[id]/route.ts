import { q } from "@/lib/db";

export const dynamic = "force-dynamic";

// Serves a card's uploaded image. URLs carry ?v=<updated_at>, so they can be cached for a long time.
export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [row] = await q<{ image_data: Buffer; image_type: string }>(
    "SELECT image_data,image_type FROM tools WHERE id=$1 AND image_data IS NOT NULL", [Number(id) || 0]);
  if (!row) return new Response("Not found", { status: 404 });
  return new Response(new Uint8Array(row.image_data), {
    headers: {
      "Content-Type": row.image_type,
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
      // an uploaded SVG opened directly must not be able to run scripts
      "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; img-src data:; sandbox",
    },
  });
}
