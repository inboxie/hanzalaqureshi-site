"use client";

import { useState } from "react";
import { CITY, DISTRICTS, NORTH, NORTH_DISTRICTS, type HomeType } from "./data";

const TYPES: [HomeType, string][] = [["apartment", "Apartment"], ["studio", "Studio"], ["floor", "Villa floor"], ["villa", "Villa"]];
const SHOWN = 20;
const sar = (n: number) => n.toLocaleString("en-GB");

export default function RentExplorer() {
  const [type, setType] = useState<HomeType>("apartment");
  const [area, setArea] = useState("north");
  const [budget, setBudget] = useState("");
  const [search, setSearch] = useState("");
  const [order, setOrder] = useState("popular");
  const [all, setAll] = useState(false);

  const max = Number(budget.replace(/\D/g, ""));
  const term = search.trim().toLowerCase();
  // A name search covers the whole city, whichever area is chosen.
  const north = area === "north" && !term;
  const inArea = DISTRICTS[type].filter(([name]) => !north || NORTH_DISTRICTS.includes(name));
  const highest = inArea[0][2];
  const found = inArea.filter(([name, arabic, rent]) => (!max || rent <= max) && (name.toLowerCase().includes(term) || arabic.includes(term)));
  if (order === "popular") found.sort((a, b) => b[3] - a[3]);
  if (order === "low") found.reverse();
  const rows = all ? found : found.slice(0, SHOWN);
  const field = "mt-1 w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white";

  return (
    <div className="mt-6 text-base">
      <div role="group" aria-label="Type of home" className="flex flex-wrap gap-2">
        {TYPES.map(([id, label]) => (
          <button
            key={id} type="button" aria-pressed={type === id} onClick={() => { setType(id); setAll(false); }}
            className={`px-4 py-2 rounded-full border font-medium ${type === id ? "bg-blue-600 border-blue-600 text-white" : "border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:border-blue-600"}`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className="font-medium">Area
          <select value={area} onChange={(e) => { setArea(e.target.value); setAll(false); }} className={field}>
            <option value="north">North Riyadh</option>
            <option value="all">All of Riyadh</option>
          </select>
        </label>
        <label className="font-medium">Most you’d pay a year (SAR)
          <input inputMode="numeric" placeholder="e.g. 50,000" value={budget} onChange={(e) => setBudget(e.target.value)} className={field} />
        </label>
        <label className="font-medium">Find a district
          <input type="search" placeholder="e.g. Malqa" value={search} onChange={(e) => setSearch(e.target.value)} className={field} />
        </label>
        <label className="font-medium">Order
          <select value={order} onChange={(e) => setOrder(e.target.value)} className={field}>
            <option value="popular">Most contracts first</option>
            <option value="high">Highest rent first</option>
            <option value="low">Lowest rent first</option>
          </select>
        </label>
      </div>

      <p role="status" className="mt-5 text-sm text-gray-500 dark:text-gray-400">
        {found.length} {found.length === 1 ? "district" : "districts"}. Average for {north ? "North Riyadh" : "all of Riyadh"}: SAR {sar((north ? NORTH : CITY)[type].rent)} a year.
      </p>

      <ol className="mt-3 divide-y divide-gray-200 dark:divide-gray-700 border-y border-gray-200 dark:border-gray-700">
        {rows.map(([name, arabic, rent, contracts]) => (
          <li key={name} className="py-3">
            <div className="flex items-baseline justify-between gap-4">
              <span className="font-semibold text-gray-900 dark:text-white">{name} <span lang="ar" dir="rtl" className="ml-1 font-normal text-gray-500 dark:text-gray-400">{arabic}</span></span>
              <span className="shrink-0 font-semibold tabular-nums text-gray-900 dark:text-white">SAR {sar(rent)}</span>
            </div>
            <div aria-hidden="true" className="mt-2 h-2 rounded-full bg-gray-100 dark:bg-gray-800">
              <div className="h-2 rounded-full bg-blue-600" style={{ width: `${(rent / highest) * 100}%` }} />
            </div>
            <p className="mt-1.5 text-sm text-gray-500 dark:text-gray-400">About SAR {sar(Math.round(rent / 12))} a month, from {sar(contracts)} contracts</p>
          </li>
        ))}
      </ol>
      {found.length === 0 && <p className="mt-4">No districts match. Try a higher budget or a different spelling.</p>}
      {found.length > SHOWN && (
        <button type="button" onClick={() => setAll(!all)} className="mt-5 px-5 py-2.5 rounded-full border border-gray-300 dark:border-gray-600 font-medium text-gray-900 dark:text-white hover:border-blue-600">
          {all ? "Show fewer" : `Show all ${found.length} districts`}
        </button>
      )}
    </div>
  );
}
