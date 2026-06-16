"use client";

import { useActionState } from "react";
import { createCommentAction, type ActionState } from "@/app/actions";
import { SubmitButton } from "@/components/SubmitButton";
import { FormMessage } from "@/components/FormMessage";

const initialState: ActionState = { ok: false, message: "" };

export function CommentForm({ publicationId }: { publicationId: string }) {
  const [state, action] = useActionState(createCommentAction.bind(null, publicationId), initialState);
  return (
    <form action={action} className="space-y-3 rounded-3xl border border-slate-200 bg-white p-5">
      <textarea name="body" required rows={4} className="input resize-none" placeholder="Écrire un commentaire constructif..." />
      <FormMessage state={state} />
      <SubmitButton>Commenter</SubmitButton>
    </form>
  );
}
