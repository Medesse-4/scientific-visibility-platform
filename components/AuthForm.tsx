"use client";

import { useActionState } from "react";
import { loginAction, registerAction, type ActionState } from "@/app/actions";
import { SubmitButton } from "@/components/SubmitButton";
import { FormMessage } from "@/components/FormMessage";

const initialState: ActionState = { ok: false, message: "" };

export function RegisterForm() {
  const [state, action] = useActionState(registerAction, initialState);
  return (
    <form action={action} className="space-y-4">
      <input name="name" required placeholder="Nom complet" className="input" />
      <input name="email" type="email" required placeholder="Adresse e-mail" className="input" />
      <input name="password" type="password" required placeholder="Mot de passe robuste" className="input" />
      <FormMessage state={state} />
      <SubmitButton>Créer mon compte</SubmitButton>
    </form>
  );
}

export function LoginForm() {
  const [state, action] = useActionState(loginAction, initialState);
  return (
    <form action={action} className="space-y-4">
      <input name="email" type="email" required placeholder="Adresse e-mail" className="input" />
      <input name="password" type="password" required placeholder="Mot de passe" className="input" />
      <FormMessage state={state} />
      <SubmitButton>Se connecter</SubmitButton>
    </form>
  );
}
