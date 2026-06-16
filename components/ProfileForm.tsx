"use client";

import { useActionState } from "react";
import { updateProfileAction, type ActionState } from "@/app/actions";
import { SubmitButton } from "@/components/SubmitButton";
import { FormMessage } from "@/components/FormMessage";

const initialState: ActionState = { ok: false, message: "" };

type Props = { user: { name: string; bio: string | null; organization: string | null; field: string | null } };

export function ProfileForm({ user }: Props) {
  const [state, action] = useActionState(updateProfileAction, initialState);
  return (
    <form action={action} className="space-y-4 rounded-[2rem] border border-white/70 bg-white/85 p-6 shadow-2xl shadow-slate-200/80 backdrop-blur">
      <h2 className="text-xl font-black">Profil public de lecteur</h2>
      <input name="name" defaultValue={user.name} className="input" placeholder="Nom complet" />
      <input name="organization" defaultValue={user.organization ?? ""} className="input" placeholder="Institution / organisation" />
      <input name="field" defaultValue={user.field ?? ""} className="input" placeholder="Domaine d’intérêt" />
      <textarea name="bio" defaultValue={user.bio ?? ""} rows={4} className="input resize-none" placeholder="Courte biographie" />
      <FormMessage state={state} />
      <SubmitButton>Mettre à jour</SubmitButton>
    </form>
  );
}
