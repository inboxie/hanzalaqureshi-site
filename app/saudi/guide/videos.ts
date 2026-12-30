// Every video on youtube.com/@hanzinsaudi, in the order it is shown. Add new ones here.
export type Video = {
  id: string;
  title: string;
  date: string;
  seconds: number;
  group: string;
  /** Guide pages that show this video. */
  topics?: string[];
  /** Safety videos recorded before the 2026 attacks. They need a note, because the advice has changed. */
  beforeAttacks?: boolean;
};

export const YOUTUBE_URL = "https://www.youtube.com/@hanzinsaudi";
export const TIKTOK_URL = "https://www.tiktok.com/@hanzinsaudi";

export const VIDEOS: Video[] = [
  // Before you move
  { id: "_pRuyUrax40", title: "3 Things You MUST Know Before Moving to Riyadh", date: "2025-11-22", seconds: 70, group: "Before you move", topics: ["moving-to-saudi-arabia-steps"] },
  { id: "tSDduqpIl-4", title: "5 Things You MUST Know Before Moving to Saudi", date: "2025-12-05", seconds: 48, group: "Before you move", topics: ["moving-to-saudi-arabia-steps"] },
  { id: "afED4Mkhycg", title: "The Hardest Part About Moving to Riyadh (Honest Truth)", date: "2025-11-26", seconds: 72, group: "Before you move", topics: ["first-30-days"] },
  { id: "3OPN-69bV1s", title: "5 Things I WISH I Knew Before Moving to Saudi", date: "2025-12-11", seconds: 53, group: "Before you move", topics: ["expat-mistakes"] },
  { id: "HHmDmHVcOPQ", title: "3 MISTAKES I Made Moving to Riyadh", date: "2025-12-09", seconds: 44, group: "Before you move", topics: ["expat-mistakes"] },
  { id: "poXaRBap3fY", title: "3 Things I Got WRONG About Saudi Before Moving", date: "2025-12-19", seconds: 42, group: "Before you move", topics: ["expat-mistakes"] },
  { id: "2tqIEngcCG8", title: "3 Things I Underestimated Before Moving to Riyadh", date: "2025-12-29", seconds: 41, group: "Before you move", topics: ["first-30-days"] },
  { id: "6gBm8hqNBzc", title: "5 Things Nobody Tells You About Riyadh", date: "2025-12-07", seconds: 51, group: "Before you move" },
  { id: "w225uJBFlqM", title: "The BIGGEST LIES People Believe About Saudi Arabia", date: "2025-12-25", seconds: 47, group: "Before you move" },
  // Residency and visas
  { id: "-k18eO18ooU", title: "Saudi Premium Residency: The 3 Tracks of Special Talent Residency (With Salary Requirements)", date: "2025-11-20", seconds: 108, group: "Residency and visas", topics: ["premium-residency"] },
  { id: "L2MwNUhSgp0", title: "Saudi Premium Residency: All Categories Explained (Simple Recap)", date: "2025-11-21", seconds: 74, group: "Residency and visas", topics: ["premium-residency"] },
  { id: "EyO8jJrs8-U", title: "4 Ways Expats Can Live in Saudi Arabia Long-Term", date: "2025-11-13", seconds: 157, group: "Residency and visas", topics: ["premium-residency"] },
  { id: "GukagxLx6vo", title: "The TRUTH About Sponsorship vs Premium Residency", date: "2025-12-31", seconds: 42, group: "Residency and visas", topics: ["premium-residency"] },
  { id: "iSe5JejMGxY", title: "Saudi Premium Residency: 2 Financial Routes You Can Apply For", date: "2025-11-15", seconds: 71, group: "Residency and visas", topics: ["premium-residency"] },
  { id: "3ONVAr3cRHY", title: "Saudi Premium Residency: 3 Rules for the Real Estate Residency (4M SAR)", date: "2025-11-16", seconds: 69, group: "Residency and visas", topics: ["premium-residency"] },
  { id: "k1FqnfYF03Q", title: "Saudi Premium Residency: 2 Tracks for Entrepreneur Residency (400K / 15M)", date: "2025-11-18", seconds: 70, group: "Residency and visas", topics: ["premium-residency"] },
  { id: "nfsWrttsVQ4", title: "Saudi Premium Residency: Who Qualifies for the Gifted Residency? (Explained Simply)", date: "2025-11-19", seconds: 75, group: "Residency and visas", topics: ["premium-residency"] },
  { id: "T7gBOGT0qv0", title: "2 Requirements for Investor Residency (7M SAR Route)", date: "2025-11-17", seconds: 60, group: "Residency and visas", topics: ["premium-residency"] },
  // Homes and neighbourhoods
  { id: "bv1HBhaF3qM", title: "Riyadh Explained (8 Roads You Need to Know)", date: "2025-11-27", seconds: 125, group: "Homes and neighbourhoods", topics: ["riyadh-neighbourhoods", "riyadh-exits"] },
  { id: "WJPFqGlyq0I", title: "Where Expats Actually Live in Riyadh (2025 Guide)", date: "2025-11-23", seconds: 92, group: "Homes and neighbourhoods", topics: ["riyadh-neighbourhoods"] },
  { id: "pIBfc2oCN6M", title: "Should You Live in a Compound in Riyadh? (Honest Pros & Cons)", date: "2025-11-24", seconds: 110, group: "Homes and neighbourhoods", topics: ["compound-or-not"] },
  { id: "2yZ7CgFMTGI", title: "Renting in Riyadh: The 3 Shocks Nobody Warned Me About", date: "2025-12-03", seconds: 60, group: "Homes and neighbourhoods", topics: ["renting-in-riyadh"] },
  { id: "a3z_AKOuoJ4", title: "Same Rent: £1,500 London Flat vs Riyadh Penthouse", date: "2025-11-29", seconds: 52, group: "Homes and neighbourhoods", topics: ["renting-in-riyadh"] },
  // Money: the UK compared with Riyadh
  { id: "Vu5aKjO2XpA", title: "£120K Salary: Keep £76K in UK vs £120K in Riyadh", date: "2025-12-04", seconds: 53, group: "Money: the UK compared with Riyadh", topics: ["saudi-salary-package"] },
  { id: "MbGWNtFQXjk", title: "Are Groceries Expensive in Riyadh? I Compared Tesco to Tamimi", date: "2025-12-01", seconds: 47, group: "Money: the UK compared with Riyadh", topics: ["cost-of-living-riyadh"] },
  { id: "omCchEWBF9w", title: "1,800 kWh Electric Bill: £492 in UK vs £65 in Riyadh", date: "2025-11-30", seconds: 53, group: "Money: the UK compared with Riyadh", topics: ["home-utilities", "cost-of-living-riyadh"] },
  { id: "OBEcJtNvECY", title: "Full Tank: £60 Manchester vs £20 Riyadh (Same Car)", date: "2025-11-28", seconds: 39, group: "Money: the UK compared with Riyadh", topics: ["cost-of-living-riyadh", "getting-around-riyadh"] },
  { id: "QL7dVkaTx_0", title: "Car Insurance: £1,300 UK vs £660 Riyadh (Same Car)", date: "2025-12-02", seconds: 47, group: "Money: the UK compared with Riyadh", topics: ["getting-around-riyadh"] },
  { id: "CAQxq99C_wA", title: "3 Key Reasons Why High Earners Should Leave the UK (2025 Budget Edition)", date: "2025-11-26", seconds: 125, group: "Money: the UK compared with Riyadh", topics: ["saudi-salary-package"] },
  // Work
  { id: "jeKsvZaTnqo", title: "What UK Professionals Misread About Saudi Work Culture", date: "2026-01-01", seconds: 51, group: "Work", topics: ["work-culture"] },
  { id: "u6XMJjv4c6A", title: "3 UNEXPECTED Things About Working in Riyadh", date: "2025-12-16", seconds: 55, group: "Work", topics: ["work-culture"] },
  // Everyday life
  { id: "eLOnG5KXfHs", title: "3 Things That SHOCKED Me About Saudi Healthcare", date: "2025-12-08", seconds: 46, group: "Everyday life", topics: ["healthcare-and-insurance"] },
  { id: "gV6ga205w9I", title: "5 Things That SURPRISED Me About Driving in Saudi", date: "2025-12-12", seconds: 54, group: "Everyday life", topics: ["getting-around-riyadh"] },
  { id: "4WuN6VU9Ww4", title: "5 Apps I Use Almost Every Day Living in Riyadh", date: "2025-12-23", seconds: 46, group: "Everyday life", topics: ["useful-apps"] },
  { id: "qRyNhjWhDLQ", title: "The Most ANNOYING Thing About Shopping in Riyadh", date: "2025-12-17", seconds: 46, group: "Everyday life", topics: ["furnishing-a-home"] },
  { id: "6raCiE3q5c8", title: "What Weekend Life Actually Looks Like in Riyadh", date: "2025-12-30", seconds: 39, group: "Everyday life", topics: ["making-friends-in-riyadh"] },
  { id: "VO6s0MfvSxE", title: "The Loneliest Part of Living in Saudi (Nobody Talks About This)", date: "2025-12-18", seconds: 36, group: "Everyday life", topics: ["making-friends-in-riyadh"] },
  { id: "3JuFVCr0O_o", title: "The Saudi Social Rule That Confused Me Most", date: "2025-12-27", seconds: 39, group: "Everyday life", topics: ["making-friends-in-riyadh"] },
  { id: "wLe43gTJIZQ", title: "5 Things That SURPRISED Me Most About Saudi Culture", date: "2025-12-10", seconds: 55, group: "Everyday life" },
  { id: "AvWF_6pHXvw", title: "Is Saudi Actually Safer Than London? (My Honest Take)", date: "2026-01-02", seconds: 48, group: "Everyday life", beforeAttacks: true },
  { id: "Lhjb2rzrNnY", title: "The TRUTH About Safety in Riyadh", date: "2025-12-13", seconds: 56, group: "Everyday life", beforeAttacks: true },
  // What it’s really like
  { id: "5E7WuEsn1sA", title: "What Moving to Saudi Taught Me About the UK", date: "2025-12-20", seconds: 48, group: "What it’s really like" },
  { id: "10em4ZTbFWo", title: "5 Things That Surprised Me About Riyadh (From a Western Expat)", date: "2025-11-25", seconds: 85, group: "What it’s really like" },
  { id: "6pwXjPmPlL8", title: "What I Stopped Caring About After Moving to Saudi", date: "2025-12-21", seconds: 50, group: "What it’s really like" },
  { id: "AXYUzSXNoE4", title: "5 Things I MISS About the UK (Honest)", date: "2025-12-14", seconds: 57, group: "What it’s really like" },
  { id: "Ut6zCwu3Lp8", title: "Why Some Expats Leave Saudi (And Why I'm Staying)", date: "2025-12-22", seconds: 48, group: "What it’s really like" },
  { id: "XRu2wUGq3FA", title: "3 Things That SHOCKED Me About Riyadh", date: "2025-12-06", seconds: 47, group: "What it’s really like" },
  { id: "iZvZpLh_31o", title: "Reflections after 1 year in Riyadh", date: "2025-11-12", seconds: 117, group: "What it’s really like" },
  { id: "7MUsAZK-GXA", title: "5 Things That Make Riyadh Feel Like Home Now", date: "2025-12-28", seconds: 47, group: "What it’s really like" },
  { id: "ioqxi1gZl6Q", title: "3 Things That Are BETTER in Saudi Than UK", date: "2025-12-15", seconds: 47, group: "What it’s really like" },
  { id: "M15ijYyhDBM", title: "5 MORE Things Saudi Does BETTER Than the UK", date: "2025-12-26", seconds: 55, group: "What it’s really like" },
  { id: "WuvU98jja8U", title: "5 Things I Appreciate Living in Saudi as a Muslim Western Expat", date: "2025-12-24", seconds: 50, group: "What it’s really like" },
];

export const videosFor = (slug: string) => VIDEOS.filter((v) => v.topics?.includes(slug));

/** Tells search engines about a video on the page. */
export const videoJsonLd = (v: Video) => ({
  "@type": "VideoObject",
  name: v.title,
  description: v.title,
  thumbnailUrl: `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`,
  uploadDate: v.date,
  duration: `PT${v.seconds}S`,
  embedUrl: `https://www.youtube.com/embed/${v.id}`,
});
