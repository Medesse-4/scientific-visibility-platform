import { prisma } from "@/lib/prisma";

export function slugify(input: string) {
  return input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "")
    .slice(0, 80) || "publication";
}

export async function uniquePublicationSlug(title: string) {
  const base = slugify(title);
  let slug = base;
  let index = 2;
  while (await prisma.publication.findUnique({ where: { slug }, select: { id: true } })) {
    slug = `${base}-${index}`;
    index += 1;
  }
  return slug;
}
