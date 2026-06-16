import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { BarChart3, BookOpenCheck, MessageCircle, ShieldCheck, Users, Sparkles } from "lucide-react";

const features = [
  { icon: BarChart3, title: "Analyses de données", text: "Présentez objectifs, méthodes, visualisations, résultats et limites." },
  { icon: BookOpenCheck, title: "Articles propres", text: "Publiez des contenus longs structurés comme de vrais travaux scientifiques." },
  { icon: Users, title: "Profils obligatoires", text: "Les lecteurs créent un profil avant d’accéder aux contenus complets." },
  { icon: MessageCircle, title: "Commentaires & messages", text: "Échanges sous les publications et messages privés vers l’administrateur." },
  { icon: ShieldCheck, title: "Modération", text: "Validation administrative avant publication des contributions non admin." },
  { icon: Sparkles, title: "UX moderne", text: "Navigation premium, cartes, badges, responsive design et interface claire." }
];

export default async function HomePage() {
  const latest = await prisma.publication.findMany({
    where: { status: "PUBLISHED" },
    orderBy: { publishedAt: "desc" },
    take: 3,
    include: { author: { select: { name: true, field: true } }, comments: { select: { id: true } } }
  });

  return (
    <main>
      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-20 md:grid-cols-[1.15fr_.85fr] md:items-center">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal-100 bg-white/80 px-4 py-2 text-sm font-black text-accent shadow-sm">
            <Sparkles size={16} /> Plateforme personnelle de visibilité scientifique
          </div>
          <h1 className="max-w-4xl text-5xl font-black leading-[1.02] tracking-tight md:text-7xl">Montrez ce que vous savez faire avec une vitrine scientifique moderne, crédible et interactive.</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">Publiez vos analyses de données, rapports statistiques, notes méthodologiques, présentations et articles. Les lecteurs créent un profil, commentent, échangent et accèdent à un espace sérieux centré sur votre expertise.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/register" className="rounded-full bg-slate-950 px-7 py-4 font-black text-white shadow-2xl shadow-slate-300">Créer un profil lecteur</Link>
            <Link href="/publications" className="rounded-full border border-slate-300 bg-white/70 px-7 py-4 font-black">Explorer les publications</Link>
          </div>
        </div>
        <div className="relative">
          <div className="absolute -inset-6 rounded-[3rem] bg-gradient-to-br from-teal-300/30 to-slate-900/10 blur-2xl" />
          <div className="relative card overflow-hidden">
            <div className="rounded-[1.5rem] bg-slate-950 p-6 text-white">
              <p className="text-sm font-bold text-teal-200">Tableau de bord éditorial</p>
              <h2 className="mt-3 text-3xl font-black">Publier. Expliquer. Prouver.</h2>
              <div className="mt-6 grid gap-3">
                <div className="rounded-2xl bg-white/10 p-4">Rapport statistique — validation méthodologique</div>
                <div className="rounded-2xl bg-white/10 p-4">Analyse de données — figures et interprétation</div>
                <div className="rounded-2xl bg-white/10 p-4">Article scientifique — lecture avec profil</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-16">
        <div className="grid gap-4 md:grid-cols-3">
          {features.map((item) => <div key={item.title} className="card"><item.icon className="text-accent" /><h3 className="mt-4 font-black">{item.title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p></div>)}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-24">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div><h2 className="text-4xl font-black">Publications récentes</h2><p className="mt-2 text-slate-600">Aperçu public. La lecture complète nécessite un profil.</p></div>
          <Link href="/publications" className="hidden rounded-full border border-slate-300 bg-white px-5 py-3 font-bold md:inline-block">Voir tout</Link>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {latest.map((pub) => (
            <article key={pub.id} className="card">
              <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-black text-accent">{pub.type.replaceAll("_", " ")}</span>
              <h3 className="mt-4 text-xl font-black">{pub.title}</h3>
              <p className="mt-3 line-clamp-4 text-sm leading-6 text-slate-600">{pub.summary}</p>
              <div className="mt-5 flex items-center justify-between text-xs font-bold text-slate-500"><span>{pub.readingMinutes} min</span><span>{pub.comments.length} commentaires</span></div>
              <Link href={`/publications/${pub.slug}`} className="mt-5 inline-block rounded-full bg-slate-950 px-4 py-2 text-sm font-bold text-white">Lire avec profil</Link>
            </article>
          ))}
          {latest.length === 0 ? <p className="text-slate-600">Aucune publication validée pour le moment.</p> : null}
        </div>
      </section>
    </main>
  );
}
