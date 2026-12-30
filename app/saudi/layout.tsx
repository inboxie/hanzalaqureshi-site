import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Life in Saudi Arabia: guide, quiz and videos",
  description: "A UK professional’s guide to living and working in Riyadh, with a free relocation guide, an eligibility quiz and videos.",
  alternates: { canonical: "/saudi" },
  openGraph: { title: "Life in Saudi Arabia: guide, quiz and videos", description: "A UK professional’s guide to living and working in Riyadh, with a free relocation guide, an eligibility quiz and videos.", url: "/saudi", type: "website" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
