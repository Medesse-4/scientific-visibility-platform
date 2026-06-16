import { approvePublicationAction, rejectPublicationAction } from "@/app/actions";
import { requireAdmin } from "@/lib/security";
import { prisma } from "@/lib/prisma";

const badge: Record<string, string> = { DRAFT: "bg-slate-100 text-slate-700", PENDING: "bg-amber-50 text-amber-700", PUBLISHED: "bg-emerald-50 text-emerald-700", REJECTED: "bg-red-50 text-red-700", ARCHIVED: "bg-slate-100 text-slate-500" };

export default async function AdminPage() {
  await requireAdmin();
  const publications = await prisma.publication.findMany({ orderBy: [{ createdAt: "desc" }], include: { author: { select: { name: true, email: true } }, comments: { select: { id: true } } } });

  return (
    <main className="mx-auto max-w-7xl px-5 py-14">
      <div className="card bg-slate-950 text-white"><h1 className="text-5xl font-black">Administration éditoriale</h1><p className="mt-4 text-slate-300">Validation des publications, suivi des auteurs et contrôle de la qualité scientifique.</p></div>
      <div className="mt-8 space-y-5">
        {publications.map((pub) => <article key={pub.id} className="card"><div className="flex flex-wrap items-start justify-between gap-4"><div><h2 className="text-2xl font-black">{pub.title}</h2><p className="mt-1 text-sm text-slate-500">{pub.author.name} — {pub.author.email} · {pub.type.replaceAll("_", " ")} · {pub.comments.length} commentaires</p></div><span className={`rounded-full px-3 py-1 text-xs font-black ${badge[pub.status]}`}>{pub.status}</span></div><p className="mt-4 leading-7 text-slate-600">{pub.summary}</p><div className="mt-5 flex flex-wrap gap-3">{pub.fileStoredName ? <a href={`/api/publications/${pub.id}/download`} className="rounded-full border border-slate-300 px-4 py-2 text-sm font-bold">Examiner la pièce jointe</a> : null}<form action={approvePublicationAction.bind(null, pub.id)}><button className="rounded-full bg-accent px-4 py-2 text-sm font-bold text-white">Approuver</button></form><form action={rejectPublicationAction.bind(null, pub.id)} className="flex flex-wrap gap-2"><input name="reason" placeholder="Motif de refus" className="input max-w-xs py-2" /><button className="rounded-full bg-red-600 px-4 py-2 text-sm font-bold text-white">Refuser</button></form></div></article>)}
        {publications.length === 0 ? <p className="text-slate-600">Aucune publication à modérer.</p> : null}
      </div>
    </main>
  );
}
