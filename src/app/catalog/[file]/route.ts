import { gzipSync } from "node:zlib";
import { catalogs } from "@/lib/catalog-server";

export const dynamic = "force-static";
export const dynamicParams = false;

const resources = new Map(
  Object.values(catalogs)
    .flatMap((catalog) => catalog.resources)
    .map((item) => [item.file, item]),
);

export function generateStaticParams() {
  return Array.from(resources.keys(), (file) => ({ file }));
}

export async function GET(
  _: Request,
  { params }: { params: Promise<{ file: string }> },
) {
  const { file } = await params;
  const catalog = resources.get(file);
  if (!catalog) return new Response(null, { status: 404 });
  // Browser fetch decodes this automatically. Compression happens once at build time.
  return new Response(new Uint8Array(gzipSync(catalog.body, { level: 9 })), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
