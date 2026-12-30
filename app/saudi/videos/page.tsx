import type { Metadata } from "next";
import Link from "next/link";
import SignUpForm from "../guide/SignUpForm";
import VideoCard from "../guide/VideoCard";
import { TIKTOK_URL, VIDEOS, YOUTUBE_URL, videoJsonLd } from "../guide/videos";

const title = "Videos about living in Riyadh";
const description = `${VIDEOS.length} short videos about moving to Riyadh from the UK: housing, costs, work, residency and everyday life.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/saudi/videos" },
  openGraph: { title, description, url: "/saudi/videos", type: "website" },
};

export default function VideosPage() {
  const groups = [...new Set(VIDEOS.map((v) => v.group))];
  const jsonLd = { "@context": "https://schema.org", "@graph": VIDEOS.map(videoJsonLd) };
  return (
    <main className="min-h-screen bg-white dark:bg-gray-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <div className="max-w-5xl mx-auto px-6 py-12 md:py-16 text-lg text-gray-700 dark:text-gray-300">
        <Link href="/saudi" className="text-base text-blue-600 dark:text-blue-400 hover:underline font-medium">← Back to Saudi page</Link>
        <h1 className="mt-8 text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">{title}</h1>
        <p className="mt-6 text-xl max-w-3xl">
          Short, honest videos from a UK expat in Riyadh. For the detail behind them, read the{" "}
          <Link href="/saudi/guide" className="text-blue-600 dark:text-blue-400 underline">relocation guide</Link>.
        </p>
        <p className="mt-4 text-base">
          Follow on <a href={YOUTUBE_URL} target="_blank" rel="noopener" className="underline font-medium">YouTube</a> or{" "}
          <a href={TIKTOK_URL} target="_blank" rel="noopener" className="underline font-medium">TikTok</a>.
        </p>
        {groups.map((group) => (
          <section key={group} className="mt-12">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-5">{group}</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-4 gap-y-8">
              {VIDEOS.filter((v) => v.group === group).map((v) => <VideoCard key={v.id} video={v} />)}
            </div>
          </section>
        ))}
        <div className="mt-16 max-w-xl"><SignUpForm page="videos" /></div>
      </div>
    </main>
  );
}
