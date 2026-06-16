import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/security";

export default async function PublicationsPage() {
  await requireUser();
  const publications = await prisma.publication.findMany({
    where: { status: "PUBLISHED" },
    orderBy: { publishedAt: "desc" },
    include: { author: { select: { name: true, field: true } }, comments: { select: { id: true } } }
  });

  return (
    <main className="mx-auto max-w-7xl px-5 py-14">
      <div className="card bg-slate-950 text-white">
        <h1 className="text-5xl font-black">Bibliothèque scientifique privée</h1>
        <p className="mt-4 max-w-3xl text-slate-300">Tous les lecteurs connectés peuvent lire, commenter et télécharger les pièces jointes des publications validées.</p>
      </div>
      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {publications.map((pub) => (
          <article key={pub.id} className="card">
            <div className="flex items-center justify-between gap-3"><span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-black text-accent">{pub.type.replaceAll("_", " ")}</span><span className="text-xs font-bold text-slate-400">{pub.readingMinutes} min</span></div>
            <h2 className="mt-4 text-2xl font-black">{pub.title}</h2>
            <p className="mt-2 text-sm font-semibold text-slate-500">Par {pub.author.name}{pub.author.field ? ` · ${pub.author.field}` : ""}</p>
            <p className="mt-4 line-clamp-5 leading-7 text-slate-600">{pub.summary}</p>
            <div className="mt-5 flex flex-wrap gap-2">{pub.keywords.split(",").map((k) => k.trim()).filter(Boolean).slice(0, 4).map((k) => <span key={k} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">#{k}</span>)}</div>
            <Link href={`/publications/${pub.slug}`} className="mt-6 inline-block rounded-full bg-slate-950 px-5 py-3 text-sm font-black text-white">Lire et commenter</Link>
          </article>
        ))}
        {publications.length === 0 ? <p className="text-slate-600">Aucune publication disponible.</p> : null}
      </div>
    </main>
  );
}
