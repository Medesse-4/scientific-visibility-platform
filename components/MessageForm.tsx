"use client";

import { useActionState } from "react";
import { sendMessageAction, type ActionState } from "@/app/actions";
import { SubmitButton } from "@/components/SubmitButton";
import { FormMessage } from "@/components/FormMessage";

const initialState: ActionState = { ok: false, message: "" };

export function MessageForm() {
  const [state, action] = useActionState(sendMessageAction, initialState);
  return (
    <form action={action} className="space-y-4 rounded-[2rem] border border-white/70 bg-white/90 p-6 shadow-2xl shadow-slate-200/80 backdrop-blur">
      <h2 className="text-xl font-black">Message privé à l’administrateur</h2>
      <input name="subject" required className="input" placeholder="Objet du message" />
      <textarea name="body" required rows={5} className="input resize-none" placeholder="Question, demande de collaboration, remarque méthodologique..." />
      <FormMessage state={state} />
      <SubmitButton>Envoyer le message</SubmitButton>
    </form>
  );
}
