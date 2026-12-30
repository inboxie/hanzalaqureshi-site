import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SITE_URL } from "@/lib/site";
import { type Block, TOPICS, UPDATED, getTopic } from "../content";
import { GuideFooter } from "../parts";
import ExitsMap from "../ExitsMap";
import RiyadhMap from "../RiyadhMap";
import VideoCard from "../VideoCard";
import { videoJsonLd, videosFor } from "../videos";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => TOPICS.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const topic = getTopic((await params).slug);
  if (!topic) return {};
  const url = `/saudi/guide/${topic.slug}`;
  return {
    title: topic.question,
    description: topic.description,
    alternates: { canonical: url },
    openGraph: { title: topic.question, description: topic.description, url, type: "article", modifiedTime: topic.updated ?? UPDATED },
  };
}

function Content({ block }: { block: Block }) {
  if (typeof block === "string") return <p>{block}</p>;
  if ("list" in block)
    return <ul className="list-disc pl-6 space-y-2 marker:text-blue-600">{block.list.map((x) => <li key={x}>{x}</li>)}</ul>;
  if ("steps" in block)
    return <ol className="list-decimal pl-6 space-y-2 marker:font-semibold marker:text-blue-600">{block.steps.map((x) => <li key={x}>{x}</li>)}</ol>;
  if ("map" in block) return <RiyadhMap />;
  if ("exitsMap" in block) return <ExitsMap />;
  if ("text" in block) return <p lang={block.lang} dir={block.lang === "ar" ? "rtl" : undefined}>{block.text}</p>;
  if ("note" in block)
    return <p className="rounded-xl bg-amber-50 dark:bg-amber-900/20 px-5 py-4 text-gray-800 dark:text-gray-200">{block.note}</p>;
  return (
    <dl className="rounded-xl border border-gray-200 dark:border-gray-700 divide-y divide-gray-200 dark:divide-gray-700">
      {block.table.map(([term, detail]) => (
        <div key={term} className="px-5 py-3 sm:grid sm:grid-cols-5 sm:gap-4">
          <dt className="sm:col-span-2 font-semibold text-gray-900 dark:text-white">{term}</dt>
          <dd className="sm:col-span-3">{detail}</dd>
        </div>
      ))}
    </dl>
  );
}

export default async function TopicPage({ params }: Props) {
  const topic = getTopic((await params).slug);
  if (!topic) notFound();
  const i = TOPICS.indexOf(topic);
  const updated = topic.updated ?? UPDATED;
  const videos = videosFor(topic.slug);
  const url = `${SITE_URL}/saudi/guide/${topic.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: topic.question,
        description: topic.description,
        dateModified: updated,
        mainEntityOfPage: url,
        author: { "@type": "Person", name: "Hanzala Qureshi", url: `${SITE_URL}/about` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Saudi", item: `${SITE_URL}/saudi` },
          { "@type": "ListItem", position: 2, name: "Relocation guide", item: `${SITE_URL}/saudi/guide` },
          { "@type": "ListItem", position: 3, name: topic.name, item: url },
        ],
      },
      ...videos.map(videoJsonLd),
    ],
  };

  return (
    <main className="min-h-screen bg-white dark:bg-gray-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <article className="max-w-3xl mx-auto px-6 py-12 md:py-16 text-lg leading-relaxed text-gray-700 dark:text-gray-300">
        <nav aria-label="Breadcrumb" className="text-base mb-8">
          <Link href="/saudi/guide" className="text-blue-600 dark:text-blue-400 hover:underline font-medium">← Saudi relocation guide</Link>
        </nav>
        <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-3">{topic.group}</p>
        <h1 className="text-3xl md:text-5xl font-bold leading-tight text-gray-900 dark:text-white text-balance">{topic.question}</h1>
        <p className="mt-6 text-xl text-gray-900 dark:text-white">{topic.answer}</p>
        <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
          By <Link href="/about" className="underline hover:text-blue-600">Hanzala Qureshi</Link>, who moved from the UK to Riyadh. Last updated{" "}
          <time dateTime={updated}>{new Date(updated).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}</time>.
        </p>

        {topic.sections.map(([heading, ...blocks]) => (
          <section key={heading} className="mt-10 space-y-4">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{heading}</h2>
            {blocks.map((block, n) => <Content key={n} block={block} />)}
          </section>
        ))}

        {videos.length > 0 && (
          <section className="mt-10">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{videos.length > 1 ? "Watch my videos on this" : "Watch my video on this"}</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-6">{videos.map((v) => <VideoCard key={v.id} video={v} />)}</div>
            <p className="mt-4 text-base"><Link href="/saudi/videos" className="text-blue-600 dark:text-blue-400 hover:underline">See all videos</Link></p>
          </section>
        )}

        {topic.sources && (
          <section className="mt-10">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">Official sources and further reading</h2>
            <ul className="list-disc pl-6 space-y-2">
              {topic.sources.map(([label, href]) => (
                <li key={href}><a href={href} target="_blank" rel="noopener" className="text-blue-600 dark:text-blue-400 underline">{label}</a></li>
              ))}
            </ul>
          </section>
        )}

        <section className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">Related</h2>
          <ul className="space-y-2">
            {topic.related.map((slug) => {
              const t = getTopic(slug)!;
              return <li key={slug}><Link href={`/saudi/guide/${slug}`} className="text-blue-600 dark:text-blue-400 hover:underline">{t.question}</Link></li>;
            })}
          </ul>
        </section>

        <nav aria-label="Previous and next page" className="mt-12 grid gap-4 sm:grid-cols-2">
          {[TOPICS[i - 1], TOPICS[i + 1]].map((t, n) =>
            t ? (
              <Link key={t.slug} href={`/saudi/guide/${t.slug}`} className={`rounded-xl border border-gray-200 dark:border-gray-700 px-5 py-4 hover:border-blue-600 ${n ? "sm:text-right" : ""}`}>
                <span className="block text-sm text-gray-500 dark:text-gray-400">{n ? "Next" : "Previous"}</span>
                <span className="font-semibold text-gray-900 dark:text-white">{t.name}</span>
              </Link>
            ) : <span key={n} className="hidden sm:block" />,
          )}
        </nav>
        <GuideFooter page={topic.slug} />
      </article>
    </main>
  );
}
