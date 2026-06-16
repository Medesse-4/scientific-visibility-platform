import { randomUUID } from "crypto";
import { mkdir, writeFile } from "fs/promises";
import path from "path";
import { env } from "@/lib/env";

const allowed = new Map([
  ["application/pdf", ".pdf"],
  ["application/msword", ".doc"],
  ["application/vnd.openxmlformats-officedocument.wordprocessingml.document", ".docx"],
  ["application/vnd.ms-powerpoint", ".ppt"],
  ["application/vnd.openxmlformats-officedocument.presentationml.presentation", ".pptx"]
]);

export function allowedMimeTypes() {
  return Array.from(allowed.keys());
}

export function validateUpload(file: File) {
  if (!file || file.size === 0) throw new Error("Aucun fichier valide n’a été transmis.");
  const extension = allowed.get(file.type);
  if (!extension) throw new Error("Format refusé. Formats autorisés : PDF, Word, PowerPoint.");
  const maxBytes = env.MAX_UPLOAD_MB * 1024 * 1024;
  if (file.size > maxBytes) throw new Error(`Fichier trop volumineux. Limite : ${env.MAX_UPLOAD_MB} Mo.`);
  return extension;
}

export async function saveUpload(file: File) {
  const extension = validateUpload(file);
  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);
  const storedName = `${randomUUID()}${extension}`;
  const uploadDir = path.resolve(process.cwd(), env.UPLOAD_DIR);
  await mkdir(uploadDir, { recursive: true });
  const fullPath = path.join(uploadDir, storedName);
  await writeFile(fullPath, buffer, { flag: "wx" });
  return { storedName, sizeBytes: buffer.length };
}

export function uploadPath(storedName: string) {
  return path.resolve(process.cwd(), env.UPLOAD_DIR, storedName);
}
