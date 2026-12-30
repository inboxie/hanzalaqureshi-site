import type { Metadata } from "next";
import Link from "next/link";
import { GROUPS, TOPICS } from "./content";
import { GuideFooter } from "./parts";

const title = "Moving to Saudi Arabia: a free relocation guide";
const description = "A free, practical guide to moving to Riyadh for work: visas, Iqama, Absher, banking, renting, costs, schools and safety.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/saudi/guide" },
  openGraph: { title, description, url: "/saudi/guide", type: "website" },
};

export default function GuidePage() {
  return (
    <main className="min-h-screen bg-white dark:bg-gray-900">
      <div className="max-w-3xl mx-auto px-6 py-12 md:py-16 text-lg leading-relaxed text-gray-700 dark:text-gray-300">
        <Link href="/saudi" className="text-base text-blue-600 dark:text-blue-400 hover:underline font-medium">← Back to Saudi page</Link>
        <h1 className="mt-8 text-4xl md:text-5xl font-bold leading-tight text-gray-900 dark:text-white text-balance">Moving to Saudi Arabia</h1>
        <p className="mt-6 text-xl">
          My wife and I moved from the UK to Riyadh and found the information scattered everywhere. This is the guide we wanted: what to do, in
          what order, and what we wish we’d known. It’s free, and you can start anywhere.
        </p>
        <p className="mt-4">Prefer to watch? <Link href="/saudi/videos" className="text-blue-600 dark:text-blue-400 underline">See all my videos</Link>.</p>
        {GROUPS.map((group) => (
          <section key={group} className="mt-12">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{group}</h2>
            <ul className="divide-y divide-gray-200 dark:divide-gray-700 border-y border-gray-200 dark:border-gray-700">
              {TOPICS.filter((t) => t.group === group).map((t) => (
                <li key={t.slug}>
                  <Link href={`/saudi/guide/${t.slug}`} className="block py-4 group">
                    <span className="font-semibold text-gray-900 dark:text-white group-hover:text-blue-600">{t.name}</span>
                    <span className="block text-base text-gray-600 dark:text-gray-400">{t.question}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <GuideFooter page="contents" />
      </div>
    </main>
  );
}
