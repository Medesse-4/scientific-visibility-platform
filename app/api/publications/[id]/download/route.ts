import { NextRequest, NextResponse } from "next/server";
import { createReadStream } from "fs";
import { stat } from "fs/promises";
import { Readable } from "stream";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/security";
import { uploadPath } from "@/lib/files";

export async function GET(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const publication = await prisma.publication.findUnique({ where: { id } });
  if (!publication || !publication.fileStoredName || !publication.fileMimeType || !publication.fileOriginalName) return NextResponse.json({ error: "Fichier introuvable" }, { status: 404 });
  const user = await getCurrentUser();
  const canDownload = publication.status === "PUBLISHED" ? Boolean(user) : user?.role === "ADMIN" || user?.id === publication.authorId;
  if (!canDownload) return NextResponse.json({ error: "Connexion requise ou accès refusé" }, { status: 403 });
  const filePath = uploadPath(publication.fileStoredName);
  try { await stat(filePath); } catch { return NextResponse.json({ error: "Fichier absent du serveur" }, { status: 404 }); }
  const stream = Readable.toWeb(createReadStream(filePath)) as ReadableStream;
  const safeName = encodeURIComponent(publication.fileOriginalName.replace(/[\r\n"]/g, "_"));
  return new NextResponse(stream, { headers: { "Content-Type": publication.fileMimeType, "Content-Disposition": `attachment; filename*=UTF-8''${safeName}`, "X-Content-Type-Options": "nosniff", "Cache-Control": "private, no-store" } });
}
