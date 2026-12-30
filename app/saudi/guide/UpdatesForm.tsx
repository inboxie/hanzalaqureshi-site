"use client";

import Link from "next/link";
import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function UpdatesForm({ page }: { page: string }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "failed">("idle");

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setStatus("saving");
    // Same table as the quiz. "guide_updates" marks people who only asked for updates.
    const { error } = await supabase.from("saudi_quiz_leads").insert([{ email: email.trim(), outcome: "guide_updates", answers: { page } }]);
    if (error) console.error("Could not save guide sign-up:", error);
    setStatus(error ? "failed" : "saved");
  }

  return (
    <div className="rounded-2xl bg-gray-50 dark:bg-gray-800 p-6">
      <h2 className="text-xl font-bold text-gray-900 dark:text-white">Get guide updates</h2>
      {status === "saved" ? (
        <p role="status" className="mt-2 text-base">Thanks, you’re on the list.</p>
      ) : (
        <form onSubmit={save} className="mt-2 text-base">
          <label htmlFor="updates-email">I’ll email you when important rules or travel advice change.</label>
          <div className="mt-4 flex flex-col sm:flex-row gap-2">
            <input
              id="updates-email" type="email" required maxLength={254} autoComplete="email" placeholder="you@example.com"
              value={email} onChange={(e) => setEmail(e.target.value)}
              className="min-w-0 flex-1 px-4 py-2.5 rounded-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white"
            />
            <button type="submit" disabled={status === "saving"} className="bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-5 py-2.5 rounded-full font-medium disabled:opacity-50">
              {status === "saving" ? "Saving…" : "Sign up"}
            </button>
          </div>
          {status === "failed" && <p role="alert" className="mt-3 text-red-700 dark:text-red-400">Sorry, that didn’t save. Please try again.</p>}
          <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">Unsubscribe any time. <Link href="/privacy" className="underline">Privacy policy</Link></p>
        </form>
      )}
    </div>
  );
}
