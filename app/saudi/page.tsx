import Link from "next/link";
import { getChannelStats, getLatestVideos } from "@/lib/youtube";
import VideoCard from "./guide/VideoCard";

export default async function Saudi() {
  const [stats, videos] = await Promise.all([getChannelStats(), getLatestVideos(6)]);

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <div className="max-w-5xl mx-auto px-6">
        <section className="py-20">
          <Link href="/" className="text-blue-600 dark:text-blue-400 hover:underline mb-8 inline-block font-medium">
            Back to Home
          </Link>

          <h1 className="text-5xl font-bold mb-6 text-gray-900 dark:text-white">Life in Saudi Arabia</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl leading-relaxed">
            Practical insights on cost of living, careers, and daily life in Riyadh.
          </p>
        </section>

        <section className="py-16 border-t border-gray-100 dark:border-gray-800">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-800/30 border-2 border-blue-200 dark:border-blue-700 rounded-3xl p-12 text-center shadow-xl">
            <div className="max-w-3xl mx-auto">
              <div className="inline-block bg-blue-600 text-white text-sm font-semibold px-4 py-2 rounded-full mb-6">
                FREE 3-MINUTE QUIZ
              </div>
              
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900 dark:text-white leading-tight">
                Discover Your Best Path to Live & Work in Saudi Arabia
              </h2>
              
              <p className="text-xl text-gray-700 dark:text-gray-300 mb-8 leading-relaxed">
                Take a free eligibility quiz to find out which Saudi work or residency pathway best matches your profile.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10 max-w-2xl mx-auto">
                <div className="flex items-center justify-center gap-2 text-gray-700 dark:text-gray-300 font-medium">
                  <span className="text-2xl">✓</span>
                  <span>Personalised recommendation</span>
                </div>
                <div className="flex items-center justify-center gap-2 text-gray-700 dark:text-gray-300 font-medium">
                  <span className="text-2xl">✓</span>
                  <span>Instant result</span>
                </div>
                <div className="flex items-center justify-center gap-2 text-gray-700 dark:text-gray-300 font-medium">
                  <span className="text-2xl">✓</span>
                  <span>Downloadable PDF</span>
                </div>
              </div>

              <Link 
                href="/saudi/quiz" 
                className="inline-block bg-blue-600 text-white px-10 py-5 rounded-full hover:bg-blue-700 transition-all font-bold text-xl shadow-2xl hover:shadow-3xl hover:scale-105 transform"
              >
                Take the Eligibility Quiz →
              </Link>
              
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-6">
                Takes 2–3 minutes • No signup required
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 border-t border-gray-100 dark:border-gray-800">
          <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">Free relocation guide</h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl leading-relaxed mb-6">
            Visas, Iqama, banking, renting, costs and schools, in the order you’ll need them. Written from our own move to Riyadh.
          </p>
          <Link href="/saudi/guide" className="inline-block bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-6 py-3 rounded-full font-medium">
            Read the guide
          </Link>
        </section>

        <section className="py-16 border-t border-gray-100 dark:border-gray-800">
          <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">Riyadh rents by district</h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl leading-relaxed mb-6">
            See the average rent for apartments, studios and villas in each part of Riyadh, from registered contracts.
          </p>
          <Link href="/saudi/riyadh-rents" className="inline-block bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-6 py-3 rounded-full font-medium">
            Compare rents
          </Link>
        </section>

        <section className="py-16 border-t border-gray-100 dark:border-gray-800">
          <div className="flex items-start gap-6 mb-8">
            <div className="w-24 h-24 bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 rounded-2xl flex items-center justify-center flex-shrink-0">
              <div className="text-5xl">🎥</div>
            </div>
            <div className="flex-1">
              <p className="text-xs font-semibold tracking-wide text-gray-500 dark:text-gray-400 uppercase mb-2">
                YOUTUBE CHANNEL
              </p>
              <h2 className="text-3xl font-bold mb-2 text-gray-900 dark:text-white">@hanzinsaudi</h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-2">
                50+ videos about life, career, housing, and opportunities in Saudi Arabia.
              </p>
              {stats && (
                <p className="text-sm text-gray-500 dark:text-gray-500">
                  {stats.views.toLocaleString("en-GB")} views • {stats.subscribers.toLocaleString("en-GB")} subscribers
                </p>
              )}
            </div>
          </div>

          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6 text-lg">
            I document my experience as a Western expat in Saudi Arabia through data-driven videos. 
            No fluff, just real numbers, honest experiences, and practical insights for professionals 
            considering the move.
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link href="/saudi/videos" className="inline-block bg-blue-600 text-white px-8 py-4 rounded-full hover:bg-blue-700 transition-all font-medium shadow-sm hover:shadow-md">
              Watch all my videos
            </Link>
            <a href="https://www.youtube.com/@hanzinsaudi" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 underline font-medium">YouTube</a>
            <a href="https://www.tiktok.com/@hanzinsaudi" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 underline font-medium">TikTok</a>
          </div>
        </section>

        <section className="py-16 border-t border-gray-100 dark:border-gray-800">
          <h2 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">Latest Shorts</h2>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-4 md:gap-x-6 gap-y-8">
            {videos.map((video) => <VideoCard key={video.id} video={video} />)}
          </div>
        </section>

        <section className="py-16 border-t border-gray-100 dark:border-gray-800">
          <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">Why Saudi Arabia?</h2>
          <div className="space-y-4 text-lg">
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              I relocated to Riyadh to work in one of the world's fastest-growing tech markets. 
              Saudi Arabia's Vision 2030 is creating unprecedented opportunities for experienced 
              data and AI professionals.
            </p>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              My goal is to share honest, practical information I wish I had before moving — 
              without hype or assumptions.
            </p>
          </div>
        </section>

        <section className="py-16 border-t border-gray-100 dark:border-gray-800">
          <h2 className="text-3xl font-bold mb-12 text-gray-900 dark:text-white">What I Cover</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">Financial</h3>
              <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                <li>Salary expectations</li>
                <li>Cost of living</li>
                <li>Tax advantages</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">Practical Living</h3>
              <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                <li>Housing and visas</li>
                <li>Healthcare</li>
                <li>Daily logistics</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">Career</h3>
              <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                <li>Job market</li>
                <li>Networking</li>
                <li>Career progression</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">Culture and Life</h3>
              <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                <li>Adaptation tips</li>
                <li>Social life</li>
                <li>Family activities</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="py-16 mb-20 border-t border-gray-100 dark:border-gray-800">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">Ready to Explore Your Path?</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-8 text-lg">
              Take our 3-minute quiz to discover which Saudi residency or work pathway matches your profile.
            </p>
            <Link href="/saudi/quiz" className="inline-block bg-blue-600 text-white px-8 py-4 rounded-full hover:bg-blue-700 transition-all font-medium shadow-sm hover:shadow-md mb-4">
              Take the Quiz →
            </Link>
            <p className="text-sm text-gray-500 dark:text-gray-500">
              Or <Link href="/contact" className="text-blue-600 hover:underline">contact me</Link> with specific questions
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}