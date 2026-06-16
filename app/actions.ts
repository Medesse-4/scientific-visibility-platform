"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { createSession, clearSession, hashPassword, requireAdmin, requireUser, roleForEmail, verifyPassword } from "@/lib/security";
import { commentSchema, loginSchema, messageSchema, profileSchema, publicationSchema, registerSchema, rejectionSchema } from "@/lib/validators";
import { saveUpload } from "@/lib/files";
import { uniquePublicationSlug } from "@/lib/slug";

export type ActionState = { ok: boolean; message: string };

function errorMessage(error: unknown) {
  return error instanceof Error ? error.message : "Une erreur inconnue est survenue.";
}

function parseKeywords(input?: string | null) {
  return (input ?? "")
    .split(",")
    .map((k) => k.trim())
    .filter(Boolean)
    .slice(0, 12);
}

function estimateReadingMinutes(content: string) {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 220));
}

export async function registerAction(_: ActionState, formData: FormData): Promise<ActionState> {
  try {
    const parsed = registerSchema.parse(Object.fromEntries(formData));
    const exists = await prisma.user.findUnique({ where: { email: parsed.email } });
    if (exists) return { ok: false, message: "Un compte existe déjà avec cette adresse e-mail." };
    const user = await prisma.user.create({
      data: { name: parsed.name, email: parsed.email, passwordHash: await hashPassword(parsed.password), role: roleForEmail(parsed.email) },
      select: { id: true, email: true, role: true }
    });
    await createSession({ sub: user.id, email: user.email, role: user.role });
  } catch (error) {
    return { ok: false, message: errorMessage(error) };
  }
  redirect("/dashboard");
}

export async function loginAction(_: ActionState, formData: FormData): Promise<ActionState> {
  try {
    const parsed = loginSchema.parse(Object.fromEntries(formData));
    const user = await prisma.user.findUnique({ where: { email: parsed.email } });
    if (!user) return { ok: false, message: "Identifiants invalides." };
    const valid = await verifyPassword(parsed.password, user.passwordHash);
    if (!valid) return { ok: false, message: "Identifiants invalides." };
    const expectedRole = roleForEmail(user.email);
    const finalUser = user.role === expectedRole ? user : await prisma.user.update({ where: { id: user.id }, data: { role: expectedRole } });
    await createSession({ sub: finalUser.id, email: finalUser.email, role: finalUser.role });
  } catch (error) {
    return { ok: false, message: errorMessage(error) };
  }
  redirect("/dashboard");
}

export async function logoutAction() {
  await clearSession();
  redirect("/");
}

export async function updateProfileAction(_: ActionState, formData: FormData): Promise<ActionState> {
  try {
    const user = await requireUser();
    const parsed = profileSchema.parse(Object.fromEntries(formData));
    await prisma.user.update({
      where: { id: user.id },
      data: { name: parsed.name, bio: parsed.bio || null, organization: parsed.organization || null, field: parsed.field || null }
    });
    revalidatePath("/dashboard");
    return { ok: true, message: "Profil mis à jour." };
  } catch (error) {
    return { ok: false, message: errorMessage(error) };
  }
}

export async function createPublicationAction(_: ActionState, formData: FormData): Promise<ActionState> {
  try {
    const user = await requireUser();
    const parsed = publicationSchema.parse({
      title: formData.get("title"), summary: formData.get("summary"), content: formData.get("content"), type: formData.get("type"), keywords: formData.get("keywords")
    });
    const file = formData.get("file");
    let saved: Awaited<ReturnType<typeof saveUpload>> | null = null;
    if (file instanceof File && file.size > 0) saved = await saveUpload(file);
    const status = user.role === "ADMIN" ? "PUBLISHED" : "PENDING";
    await prisma.publication.create({
      data: {
        slug: await uniquePublicationSlug(parsed.title),
        title: parsed.title,
        summary: parsed.summary,
        content: parsed.content,
        type: parsed.type,
        keywords: parseKeywords(parsed.keywords).join(", "),
        status,
        publishedAt: status === "PUBLISHED" ? new Date() : null,
        readingMinutes: estimateReadingMinutes(parsed.content),
        fileOriginalName: file instanceof File && file.size > 0 ? file.name : null,
        fileStoredName: saved?.storedName,
        fileMimeType: file instanceof File && file.size > 0 ? file.type : null,
        fileSizeBytes: saved?.sizeBytes,
        authorId: user.id
      }
    });
    revalidatePath("/dashboard");
    revalidatePath("/admin");
    revalidatePath("/publications");
    return { ok: true, message: user.role === "ADMIN" ? "Publication mise en ligne." : "Publication soumise. Elle sera visible après validation." };
  } catch (error) {
    return { ok: false, message: errorMessage(error) };
  }
}

export async function approvePublicationAction(publicationId: string) {
  await requireAdmin();
  await prisma.publication.update({ where: { id: publicationId }, data: { status: "PUBLISHED", publishedAt: new Date(), rejectionReason: null } });
  revalidatePath("/admin");
  revalidatePath("/publications");
}

export async function rejectPublicationAction(publicationId: string, formData: FormData) {
  await requireAdmin();
  const parsed = rejectionSchema.parse({ reason: formData.get("reason") });
  await prisma.publication.update({ where: { id: publicationId }, data: { status: "REJECTED", rejectionReason: parsed.reason, publishedAt: null } });
  revalidatePath("/admin");
  revalidatePath("/dashboard");
}

export async function createCommentAction(publicationId: string, _: ActionState, formData: FormData): Promise<ActionState> {
  try {
    const user = await requireUser();
    const parsed = commentSchema.parse({ body: formData.get("body") });
    const publication = await prisma.publication.findUnique({ where: { id: publicationId }, select: { status: true } });
    if (!publication || publication.status !== "PUBLISHED") return { ok: false, message: "Publication indisponible." };
    await prisma.comment.create({ data: { body: parsed.body, authorId: user.id, publicationId } });
    revalidatePath("/publications");
    return { ok: true, message: "Commentaire publié." };
  } catch (error) {
    return { ok: false, message: errorMessage(error) };
  }
}

export async function sendMessageAction(_: ActionState, formData: FormData): Promise<ActionState> {
  try {
    const user = await requireUser();
    const parsed = messageSchema.parse(Object.fromEntries(formData));
    await prisma.message.create({ data: { subject: parsed.subject, body: parsed.body, senderId: user.id } });
    revalidatePath("/dashboard");
    revalidatePath("/admin/messages");
    return { ok: true, message: "Message envoyé à l’administrateur." };
  } catch (error) {
    return { ok: false, message: errorMessage(error) };
  }
}

export async function closeMessageAction(messageId: string) {
  await requireAdmin();
  await prisma.message.update({ where: { id: messageId }, data: { status: "CLOSED" } });
  revalidatePath("/admin/messages");
}
