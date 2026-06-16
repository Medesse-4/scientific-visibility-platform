import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().trim().min(2, "Nom trop court").max(80, "Nom trop long"),
  email: z.string().trim().email("Adresse e-mail invalide").toLowerCase(),
  password: z.string().min(10, "Mot de passe : 10 caractères minimum")
});

export const loginSchema = z.object({
  email: z.string().trim().email("Adresse e-mail invalide").toLowerCase(),
  password: z.string().min(1, "Mot de passe obligatoire")
});

export const profileSchema = z.object({
  name: z.string().trim().min(2).max(80),
  bio: z.string().trim().max(900).optional().or(z.literal("")),
  organization: z.string().trim().max(120).optional().or(z.literal("")),
  field: z.string().trim().max(120).optional().or(z.literal(""))
});

export const publicationSchema = z.object({
  title: z.string().trim().min(4, "Titre trop court").max(180, "Titre trop long"),
  summary: z.string().trim().min(30, "Résumé trop court").max(2000, "Résumé trop long"),
  content: z.string().trim().min(80, "Contenu trop court").max(50000, "Contenu trop long"),
  type: z.enum(["DATA_ANALYSIS", "STATISTICAL_REPORT", "SCIENTIFIC_ARTICLE", "COURSE_NOTE", "PRESENTATION", "OTHER"]),
  keywords: z.string().trim().max(300).optional().or(z.literal(""))
});

export const commentSchema = z.object({
  body: z.string().trim().min(2, "Commentaire trop court").max(1200, "Commentaire trop long")
});

export const messageSchema = z.object({
  subject: z.string().trim().min(4, "Objet trop court").max(160, "Objet trop long"),
  body: z.string().trim().min(10, "Message trop court").max(4000, "Message trop long")
});

export const rejectionSchema = z.object({
  reason: z.string().trim().min(5, "Motif trop court").max(500, "Motif trop long")
});
