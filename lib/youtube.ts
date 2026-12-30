import { type Video, VIDEOS } from "@/app/saudi/guide/videos";
import { SITE_URL } from "./site";

const CHANNEL_ID = "UC0XGbrjpSQbyCvR0fRLs5sA";
const REFRESH_SECONDS = 6 * 60 * 60;

// Runs on the server. The API key only accepts requests that name our own site as the referrer, so calling it from
// the visitor's browser failed on www and in browsers that hide the referrer.
async function youtube(resource: string, params: Record<string, string>) {
  const query = new URLSearchParams({ ...params, key: process.env.NEXT_PUBLIC_YOUTUBE_API_KEY ?? "" });
  const response = await fetch(`https://www.googleapis.com/youtube/v3/${resource}?${query}`, {
    headers: { Referer: `${SITE_URL}/` },
    next: { revalidate: REFRESH_SECONDS },
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`YouTube ${resource}: ${response.status}`);
  return response.json();
}

export async function getChannelStats(): Promise<{ views: number; subscribers: number } | null> {
  try {
    const stats = (await youtube("channels", { part: "statistics", id: CHANNEL_ID })).items[0].statistics;
    return { views: Number(stats.viewCount), subscribers: Number(stats.subscriberCount) };
  } catch (error) {
    console.error("Could not load channel stats:", error);
    return null;
  }
}

type PlaylistItem = { contentDetails: { videoId: string; videoPublishedAt: string }; snippet: { title: string } };

/** The newest uploads, or the newest from our own list if YouTube can't be reached. */
export async function getLatestVideos(count: number): Promise<Video[]> {
  try {
    // A channel's uploads playlist has the channel's ID with "UU" in place of "UC".
    const playlistId = CHANNEL_ID.replace(/^UC/, "UU");
    const { items } = await youtube("playlistItems", { part: "snippet,contentDetails", playlistId, maxResults: String(count) });
    if (!items?.length) throw new Error("YouTube returned no videos");
    return items.map(({ contentDetails: c, snippet }: PlaylistItem) => {
      const known = VIDEOS.find((v) => v.id === c.videoId);
      return known ?? { id: c.videoId, title: snippet.title.replace(/\s*#\S+/g, ""), date: c.videoPublishedAt.slice(0, 10), seconds: 0, group: "" };
    });
  } catch (error) {
    console.error("Could not load latest videos:", error);
    return [...VIDEOS].sort((a, b) => b.date.localeCompare(a.date)).slice(0, count);
  }
}
