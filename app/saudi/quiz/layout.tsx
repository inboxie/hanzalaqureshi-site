import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Which Saudi visa or residency route fits you?",
  description: "A free 3-minute quiz that shows which Saudi work visa or residency route best matches your profile.",
  alternates: { canonical: "/saudi/quiz" },
  openGraph: { title: "Which Saudi visa or residency route fits you?", description: "A free 3-minute quiz that shows which Saudi work visa or residency route best matches your profile.", url: "/saudi/quiz", type: "website" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
