import { requireUser } from "@/lib/security";
import { prisma } from "@/lib/prisma";
import { PublicationForm } from "@/components/PublicationForm";
import { ProfileForm } from "@/components/ProfileForm";
import { MessageForm } from "@/components/MessageForm";

const badge: Record<string, string> = { DRAFT: "bg-slate-100 text-slate-700", PENDING: "bg-amber-50 text-amber-700", PUBLISHED: "bg-emerald-50 text-emerald-700", REJECTED: "bg-red-50 text-red-700", ARCHIVED: "bg-slate-100 text-slate-500" };

export default async function DashboardPage() {
  const user = await requireUser();
  const [publications, messages] = await Promise.all([
    prisma.publication.findMany({ where: { authorId: user.id }, orderBy: { createdAt: "desc" } }),
    prisma.message.findMany({ where: { senderId: user.id }, orderBy: { createdAt: "desc" }, take: 5 })
  ]);

  return (
    <main className="mx-auto grid max-w-7xl gap-8 px-5 py-14 lg:grid-cols-[.9fr_1.1fr]">
      <section className="space-y-6">
        <div className="card bg-slate-950 text-white"><h1 className="text-4xl font-black">Espace personnel</h1><p className="mt-3 text-slate-300">Gérez votre profil de lecteur, vos messages et vos contributions scientifiques.</p></div>
        <ProfileForm user={user} />
        <MessageForm />
        <div className="card"><h2 className="text-xl font-black">Mes derniers messages</h2><div className="mt-4 space-y-3">{messages.map((m) => <div key={m.id} className="rounded-2xl bg-slate-50 p-4"><p className="font-bold">{m.subject}</p><p className="text-xs text-slate-500">{m.status}</p></div>)}{messages.length === 0 ? <p className="text-sm text-slate-500">Aucun message.</p> : null}</div></div>
      </section>
      <section className="space-y-6">
        <PublicationForm />
        <div className="card"><h2 className="text-2xl font-black">Mes publications</h2><div className="mt-5 space-y-4">{publications.map((pub) => <article key={pub.id} className="rounded-3xl border border-slate-200 bg-white p-5"><div className="flex items-start justify-between gap-4"><h3 className="font-black">{pub.title}</h3><span className={`rounded-full px-3 py-1 text-xs font-black ${badge[pub.status]}`}>{pub.status}</span></div><p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">{pub.summary}</p>{pub.rejectionReason ? <p className="mt-3 rounded-xl bg-red-50 p-3 text-sm text-red-700">Motif : {pub.rejectionReason}</p> : null}</article>)}{publications.length === 0 ? <p className="text-slate-600">Aucune publication.</p> : null}</div></div>
      </section>
    </main>
  );
}
