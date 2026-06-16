import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/security";
import { CommentForm } from "@/components/CommentForm";

function renderContent(content: string) {
  return content.split(/\n{2,}/).map((block, index) => {
    if (block.startsWith("## ")) return <h2 key={index}>{block.replace(/^## /, "")}</h2>;
    if (block.startsWith("### ")) return <h3 key={index}>{block.replace(/^### /, "")}</h3>;
    if (block.startsWith("- ")) return <ul key={index}>{block.split("\n").map((li) => <li key={li}>{li.replace(/^- /, "")}</li>)}</ul>;
    return <p key={index}>{block}</p>;
  });
}

export default async function PublicationDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  await requireUser();
  const { slug } = await params;
  const publication = await prisma.publication.findUnique({
    where: { slug },
    include: {
      author: { select: { name: true, bio: true, organization: true, field: true } },
      comments: { where: { isVisible: true }, orderBy: { createdAt: "desc" }, include: { author: { select: { name: true, field: true } } } }
    }
  });
  if (!publication || publication.status !== "PUBLISHED") notFound();

  return (
    <main className="mx-auto max-w-5xl px-5 py-14">
      <article className="card">
        <div className="flex flex-wrap gap-2">
          <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-black text-accent">{publication.type.replaceAll("_", " ")}</span>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-black text-slate-600">{publication.readingMinutes} min de lecture</span>
        </div>
        <h1 className="mt-6 text-4xl font-black leading-tight md:text-6xl">{publication.title}</h1>
        <p className="mt-5 text-xl leading-9 text-slate-600">{publication.summary}</p>
        <div className="mt-6 rounded-3xl bg-slate-50 p-5 text-sm text-slate-600">
          <strong className="text-slate-950">Auteur :</strong> {publication.author.name}
          {publication.author.organization ? ` — ${publication.author.organization}` : ""}
          {publication.author.field ? ` · ${publication.author.field}` : ""}
        </div>
        <div className="mt-5 flex flex-wrap gap-2">{publication.keywords.split(",").map((k) => k.trim()).filter(Boolean).map((k) => <span key={k} className="rounded-full bg-white px-3 py-1 text-xs font-bold text-slate-500 ring-1 ring-slate-200">#{k}</span>)}</div>
        {publication.fileStoredName ? <Link href={`/api/publications/${publication.id}/download`} className="mt-7 inline-block rounded-full bg-slate-950 px-5 py-3 text-sm font-black text-white">Télécharger la pièce jointe</Link> : null}
        <div className="prose-lite mt-10 border-t border-slate-200 pt-8">{renderContent(publication.content)}</div>
      </article>

      <section className="mt-8 grid gap-6 md:grid-cols-[.9fr_1.1fr]">
        <div className="card">
          <h2 className="text-2xl font-black">Discussion scientifique</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">Les commentaires sont réservés aux profils connectés afin de garder des échanges identifiables et professionnels.</p>
          <div className="mt-5"><CommentForm publicationId={publication.id} /></div>
        </div>
        <div className="space-y-4">
          {publication.comments.map((comment) => <div key={comment.id} className="card"><p className="leading-7 text-slate-700">{comment.body}</p><p className="mt-4 text-xs font-bold uppercase text-slate-400">{comment.author.name}{comment.author.field ? ` · ${comment.author.field}` : ""}</p></div>)}
          {publication.comments.length === 0 ? <div className="card text-slate-600">Aucun commentaire pour le moment.</div> : null}
        </div>
      </section>
    </main>
  );
}
