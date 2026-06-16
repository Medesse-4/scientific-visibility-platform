import { closeMessageAction } from "@/app/actions";
import { requireAdmin } from "@/lib/security";
import { prisma } from "@/lib/prisma";

export default async function AdminMessagesPage() {
  await requireAdmin();
  const messages = await prisma.message.findMany({ orderBy: { createdAt: "desc" }, include: { sender: { select: { name: true, email: true, field: true } } } });
  return (
    <main className="mx-auto max-w-5xl px-5 py-14">
      <div className="card bg-slate-950 text-white"><h1 className="text-4xl font-black">Messages des lecteurs</h1><p className="mt-3 text-slate-300">Demandes, remarques, collaborations et échanges reçus depuis les profils.</p></div>
      <div className="mt-8 space-y-4">{messages.map((m) => <article key={m.id} className="card"><div className="flex items-start justify-between gap-3"><div><h2 className="text-xl font-black">{m.subject}</h2><p className="mt-1 text-sm text-slate-500">{m.sender.name} — {m.sender.email}{m.sender.field ? ` · ${m.sender.field}` : ""}</p></div><span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-black">{m.status}</span></div><p className="mt-4 leading-7 text-slate-700">{m.body}</p>{m.status === "OPEN" ? <form className="mt-4" action={closeMessageAction.bind(null, m.id)}><button className="rounded-full bg-slate-950 px-4 py-2 text-sm font-bold text-white">Marquer comme traité</button></form> : null}</article>)}{messages.length === 0 ? <p className="text-slate-600">Aucun message.</p> : null}</div>
    </main>
  );
}
