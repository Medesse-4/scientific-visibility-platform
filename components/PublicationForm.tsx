"use client";

import { useActionState } from "react";
import { createPublicationAction, type ActionState } from "@/app/actions";
import { SubmitButton } from "@/components/SubmitButton";
import { FormMessage } from "@/components/FormMessage";

const initialState: ActionState = { ok: false, message: "" };

export function PublicationForm() {
  const [state, action] = useActionState(createPublicationAction, initialState);
  return (
    <form action={action} className="space-y-5 rounded-[2rem] border border-white/70 bg-white/90 p-6 shadow-2xl shadow-slate-200/80 backdrop-blur">
      <div>
        <h2 className="text-xl font-black">Nouvelle publication</h2>
        <p className="mt-1 text-sm text-slate-500">Article, rapport statistique, analyse de données, note scientifique ou présentation.</p>
      </div>
      <input name="title" required className="input" placeholder="Titre clair et professionnel" />
      <select name="type" required className="input">
        <option value="DATA_ANALYSIS">Analyse de données</option>
        <option value="STATISTICAL_REPORT">Rapport statistique</option>
        <option value="SCIENTIFIC_ARTICLE">Article scientifique</option>
        <option value="COURSE_NOTE">Note scientifique</option>
        <option value="PRESENTATION">Présentation</option>
        <option value="OTHER">Autre</option>
      </select>
      <textarea name="summary" required minLength={30} rows={4} className="input resize-none" placeholder="Résumé exécutif : objectif, méthode, principaux résultats, intérêt scientifique" />
      <textarea name="content" required minLength={80} rows={12} className="input resize-y" placeholder="Contenu détaillé : contexte, méthodologie, résultats, discussion, limites, conclusion. Markdown simple accepté." />
      <input name="keywords" className="input" placeholder="Mots-clés séparés par virgules : statistique, santé publique, régression..." />
      <input name="file" type="file" accept=".pdf,.doc,.docx,.ppt,.pptx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.ms-powerpoint,application/vnd.openxmlformats-officedocument.presentationml.presentation" className="block w-full rounded-2xl border border-slate-200 bg-slate-50 p-3 text-sm" />
      <FormMessage state={state} />
      <SubmitButton>Publier / soumettre</SubmitButton>
    </form>
  );
}
