"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { logoutAction } from "@/app/actions";

type NavUser = { name: string; role: "USER" | "ADMIN" } | null;

export function NavBar({ user }: { user: NavUser }) {
  const [open, setOpen] = useState(false);
  const links = [
    ["Accueil", "/"],
    ["Publications", "/publications"],
    ["Espace privé", "/dashboard"],
    ...(user?.role === "ADMIN" ? [["Admin", "/admin"], ["Messages", "/admin/messages"]] : [])
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/50 bg-white/75 backdrop-blur-2xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <Link href="/" className="group flex items-center gap-3">
          <span className="grid size-11 place-items-center rounded-2xl bg-gradient-to-br from-teal-500 to-slate-950 font-black text-white shadow-lg shadow-teal-200">S</span>
          <span className="text-lg font-black tracking-tight">Science<span className="text-accent">Vista</span></span>
        </Link>
        <div className="hidden items-center gap-2 rounded-full border border-slate-200 bg-white/80 p-1 shadow-sm md:flex">
          {links.slice(0, user ? links.length : 2).map(([label, href]) => (
            <Link key={href} href={href} className="rounded-full px-4 py-2 text-sm font-bold text-slate-600 transition hover:bg-slate-950 hover:text-white">{label}</Link>
          ))}
        </div>
        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <>
              <span className="rounded-full bg-teal-50 px-3 py-2 text-xs font-black text-accent">{user.role}</span>
              <form action={logoutAction}><button className="rounded-full border border-slate-300 px-4 py-2 text-sm font-bold">Déconnexion</button></form>
            </>
          ) : (
            <>
              <Link href="/login" className="rounded-full px-4 py-2 text-sm font-bold">Connexion</Link>
              <Link href="/register" className="rounded-full bg-slate-950 px-5 py-2 text-sm font-bold text-white shadow-xl shadow-slate-300">Créer un profil</Link>
            </>
          )}
        </div>
        <button onClick={() => setOpen(!open)} className="rounded-2xl border border-slate-200 p-3 md:hidden" aria-label="Ouvrir la navigation">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>
      {open ? (
        <div className="mx-4 mb-4 rounded-[2rem] border border-slate-200 bg-white p-4 shadow-2xl md:hidden">
          <div className="grid gap-2">
            {links.slice(0, user ? links.length : 2).map(([label, href]) => <Link onClick={() => setOpen(false)} key={href} href={href} className="rounded-2xl px-4 py-3 font-bold hover:bg-slate-100">{label}</Link>)}
            {user ? <form action={logoutAction}><button className="w-full rounded-2xl bg-slate-950 px-4 py-3 text-left font-bold text-white">Déconnexion</button></form> : <Link href="/register" className="rounded-2xl bg-slate-950 px-4 py-3 font-bold text-white">Créer un profil</Link>}
          </div>
        </div>
      ) : null}
    </header>
  );
}
