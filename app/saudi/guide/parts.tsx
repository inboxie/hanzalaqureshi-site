import Link from "next/link";
import UpdatesForm from "./UpdatesForm";

/** Shown on every guide page except the safety page itself. Remove it when official advice returns to normal. */
export function TravelNotice() {
  return (
    <p className="mt-8 rounded-xl bg-amber-50 dark:bg-amber-900/20 px-5 py-4 text-base text-gray-800 dark:text-gray-200">
      <strong>Before you travel:</strong> as of 15 December 2026, the UK advises against all but essential travel to most of Saudi Arabia.{" "}
      <Link href="/saudi/guide/is-riyadh-safe" className="underline font-medium">Read the safety page</Link>.
    </p>
  );
}

export function GuideFooter({ page }: { page: string }) {
  return (
    <>
      <div className="mt-12 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl bg-blue-50 dark:bg-blue-900/20 p-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Which route fits you?</h2>
          <p className="mt-2 mb-4 text-base">Take the 3-minute quiz to see which work or residency route matches your profile.</p>
          <Link href="/saudi/quiz" className="inline-block bg-blue-600 text-white px-5 py-2.5 rounded-full hover:bg-blue-700 font-medium text-base">Take the quiz</Link>
        </div>
        <UpdatesForm page={page} />
      </div>
      <p className="mt-8 text-sm text-gray-500 dark:text-gray-400">
        This guide shares our own experience and public information. It isn’t legal, immigration, tax or financial advice. Rules change and can
        depend on your employer and nationality, so confirm anything important with official sources.{" "}
        <Link href="/contact" className="underline hover:text-blue-600">Tell me if something is out of date</Link>.
      </p>
    </>
  );
}
