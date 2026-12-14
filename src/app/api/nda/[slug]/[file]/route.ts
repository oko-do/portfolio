import { hasNdaSession, readNdaFile } from "@/lib/nda";

const headers = {
  "Cache-Control": "private, no-store",
  "X-Robots-Tag": "noindex",
  "X-Content-Type-Options": "nosniff",
};

const imageTypes: Record<string, string> = {
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
};

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string; file: string }> },
) {
  const { slug, file } = await params;
  const extension = file.split(".").pop() ?? "";
  if (!Object.hasOwn(imageTypes, extension) || !(await hasNdaSession())) {
    return new Response(null, { status: 404, headers });
  }

  const image = await readNdaFile(slug, file);
  if (!image) return new Response(null, { status: 404, headers });

  return new Response(new Uint8Array(image), {
    headers: { ...headers, "Content-Type": imageTypes[extension] },
  });
}
