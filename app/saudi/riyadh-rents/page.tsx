import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL } from "@/lib/site";
import { GuideFooter } from "../guide/parts";
import { CITY, DISTRICTS, NORTH, NORTH_DISTRICTS, type HomeType } from "./data";
import RentExplorer from "./RentExplorer";

const url = "/saudi/riyadh-rents";
const title = "Riyadh rents by district";
const description = "Average yearly rents in North Riyadh and other areas popular with expats, for apartments and villas, from contracts registered in January to March 2026.";
const sar = (n: number) => `SAR ${n.toLocaleString("en-GB")}`;
const TYPES: [HomeType, string][] = [["apartment", "Apartment"], ["studio", "Studio"], ["floor", "Villa floor"], ["villa", "Villa"]];
const EXPAT_AREAS = ["Hittin", "Al Malqa", "An Narjis", "Al Yasmin", "As Sahafah", "Diplomatic Quarter", "Qurtubah", "Al Munisiyah", "Al Olaya", "As Sulaymaniyah"];
const link = "text-blue-600 dark:text-blue-400 underline";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "article" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: title,
  description,
  mainEntityOfPage: SITE_URL + url,
  author: { "@type": "Person", name: "Hanzala Qureshi", url: `${SITE_URL}/about` },
};

export default function RiyadhRents() {
  const rentIn = (type: HomeType, name: string) => {
    const district = DISTRICTS[type].find((d) => d[0] === name);
    return district ? sar(district[2]) : "Too few contracts";
  };

  return (
    <main className="min-h-screen bg-white dark:bg-gray-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <article className="max-w-3xl mx-auto px-6 py-12 md:py-16 text-lg leading-relaxed text-gray-700 dark:text-gray-300">
        <Link href="/saudi" className="text-base text-blue-600 dark:text-blue-400 hover:underline font-medium">← Back to Saudi page</Link>
        <h1 className="mt-8 text-3xl md:text-5xl font-bold leading-tight text-gray-900 dark:text-white text-balance">{title}</h1>
        <p className="mt-6 text-xl text-gray-900 dark:text-white">
          In North Riyadh, where many expats live, registered contracts averaged {sar(NORTH.apartment.rent)} a year for an apartment
          and {sar(NORTH.villa.rent)} for a villa. Areas such as Hittin cost more.
        </p>
        <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
          By <Link href="/about" className="underline hover:text-blue-600">Hanzala Qureshi</Link>, who moved from the UK to Riyadh. Figures cover January to March 2026.
        </p>

        <section className="mt-10">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Average yearly rent in North Riyadh</h2>
          <dl className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {TYPES.map(([id, label]) => (
              <div key={id} className="rounded-xl border border-gray-200 dark:border-gray-700 p-4">
                <dt className="text-base">{label}</dt>
                <dd className="mt-1 text-xl font-bold text-gray-900 dark:text-white">{sar(NORTH[id].rent)}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-base">
            North Riyadh here means the districts north of the Northern Ring Road: {NORTH_DISTRICTS.slice(0, -1).join(", ")} and {NORTH_DISTRICTS.at(-1)}.
            Averages across the whole city are lower, at {sar(CITY.apartment.rent)} for an apartment and {sar(CITY.villa.rent)} for a villa.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Areas many expats look at</h2>
          <p className="mt-3">Average yearly rent in SAR.</p>
          <table className="mt-4 w-full text-base text-left">
            <caption className="sr-only">Average yearly rent for apartments and villas in areas many expats look at</caption>
            <thead className="border-b border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white">
              <tr><th scope="col" className="py-2 pr-3">Area</th><th scope="col" className="py-2 pr-3">Apartment</th><th scope="col" className="py-2">Villa</th></tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {EXPAT_AREAS.map((name) => (
                <tr key={name}>
                  <th scope="row" className="py-2.5 pr-3 font-semibold text-gray-900 dark:text-white">{name}</th>
                  <td className="py-2.5 pr-3 tabular-nums">{rentIn("apartment", name).replace("SAR ", "")}</td>
                  <td className="py-2.5 tabular-nums">{rentIn("villa", name).replace("SAR ", "")}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-3 text-base">These are averages for the whole district, and newer or larger homes can cost far more.</p>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Find your district</h2>
          <RentExplorer />
        </section>

        <section className="mt-12 space-y-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Before you use these numbers</h2>
          <ul className="list-disc pl-6 space-y-2 marker:text-blue-600">
            <li>They’re averages for homes of every size and age, so your quote could be much higher or lower.</li>
            <li>They show what was written into registered contracts. Homes advertised today may cost more.</li>
            <li>A district only appears if it had at least 50 contracts for that type of home.</li>
            <li>English spellings of district names vary, so use the Arabic name when you search or speak to an agent.</li>
          </ul>
          <p>
            Next, see <Link href="/saudi/guide/renting-in-riyadh" className={link}>how renting works</Link>,{" "}
            <Link href="/saudi/guide/riyadh-neighbourhoods" className={link}>how to choose an area</Link> and{" "}
            <Link href="/saudi/guide/ejar-contract-checklist" className={link}>what to check before you sign</Link>.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">Source</h2>
          <p>
            <a href="https://rega.gov.sa/en/open-data/" target="_blank" rel="noopener" className={link}>Real Estate General Authority open data</a>: rental indicators for
            Riyadh region, first quarter of 2026, based on Ejar contracts. I read the files from{" "}
            <a href="https://github.com/civillizard/Saudi-Real-Estate-Data" target="_blank" rel="noopener" className={link}>a public copy of that data</a>. The city averages,
            English names and layout are mine, not the authority’s. Use of the data is covered by the{" "}
            <a href="https://open.data.gov.sa/en/overview/policies-and-regulations/terms-of-use" target="_blank" rel="noopener" className={link}>Saudi Open Data Platform terms</a>.
          </p>
        </section>
        <GuideFooter page="riyadh-rents" />
      </article>
    </main>
  );
}
