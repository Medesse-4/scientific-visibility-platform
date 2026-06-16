import Link from "next/link";
import { LoginForm } from "@/components/AuthForm";

export default function LoginPage() {
  return (
    <main className="mx-auto max-w-xl px-6 py-16">
      <div className="card">
        <h1 className="text-3xl font-black">Connexion</h1>
        <p className="mt-2 text-slate-600">Accédez à votre espace privé de soumission et de suivi.</p>
        <div className="mt-8"><LoginForm /></div>
        <p className="mt-6 text-sm text-slate-500">Pas encore de compte ? <Link className="font-bold text-accent" href="/register">Créer un compte</Link></p>
      </div>
    </main>
  );
}
