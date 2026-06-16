import Link from "next/link";
import { RegisterForm } from "@/components/AuthForm";

export default function RegisterPage() {
  return (
    <main className="mx-auto max-w-xl px-6 py-16">
      <div className="card">
        <h1 className="text-3xl font-black">Créer un compte</h1>
        <p className="mt-2 text-slate-600">Le compte administrateur est attribué uniquement à l’adresse configurée dans ADMIN_EMAIL.</p>
        <div className="mt-8"><RegisterForm /></div>
        <p className="mt-6 text-sm text-slate-500">Déjà inscrit ? <Link className="font-bold text-accent" href="/login">Se connecter</Link></p>
      </div>
    </main>
  );
}
