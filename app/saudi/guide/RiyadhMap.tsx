// A simplified drawing of Riyadh's eight main roads. Positions are approximate.
const ROADS: { name: string; color: string; d: string; at: [number, number] }[] = [
  { name: "King Salman Road", color: "#16a34a", d: "M0 387C45 385 70 375 85 340C100 290 115 275 165 258L720 0", at: [560, 75] },
  { name: "Anas Ibn Malik Road", color: "#ea6a1f", d: "M38 447L933 30", at: [900, 46] },
  { name: "Northern Ring Road", color: "#7030a0", d: "M168 772C200 745 260 725 330 690L1275 253", at: [745, 498] },
  { name: "King Abdullah Road", color: "#d45fc8", d: "M362 972C400 920 440 885 500 868L1275 502", at: [800, 726] },
  { name: "Makkah Road", color: "#1f2937", d: "M450 1143C560 1175 660 1165 735 1138C830 1105 900 1040 930 1048C960 1060 1050 1000 1275 830", at: [590, 1165] },
  { name: "King Khalid Road", color: "#dc2626", d: "M20 387C40 480 100 640 140 730C180 830 230 850 290 895C350 940 400 1030 450 1143", at: [62, 540] },
  { name: "King Fahd Road", color: "#eab308", d: "M213 0L735 1138C760 1170 800 1190 812 1290", at: [268, 120] },
  { name: "Eastern Ring Road", color: "#0b6fc2", d: "M933 411L1258 1125", at: [1100, 778] },
];

const AREAS: [string, number, number][] = [
  ["Narjis", 590, 172], ["Yasmin", 400, 262], ["Munisiyah", 1020, 190], ["Qurtubah", 850, 325], ["Malqa", 150, 345], ["Sahafah", 420, 380],
  ["Aqiq", 290, 540], ["Hittin", 150, 620], ["Murooj", 560, 650], ["Nakheel", 320, 770], ["Diriyah", 5, 800], ["Olaya", 475, 1070],
  ["Sulaymaniyah", 735, 965], ["DQ", 270, 1130],
];

export default function RiyadhMap() {
  return (
    <figure>
      <svg viewBox="0 0 1275 1290" role="img" aria-labelledby="riyadh-map-title" className="w-full rounded-xl bg-stone-100">
        <title id="riyadh-map-title">Simplified map of Riyadh showing eight main roads and the neighbourhoods between them</title>
        {ROADS.map((r) => <path key={r.name} d={r.d} fill="none" stroke={r.color} strokeWidth="13" strokeLinecap="round" />)}
        <g fontFamily="Arial, Helvetica, sans-serif" fontWeight="700">
          {AREAS.map(([name, x, y]) => (
            <text key={name} x={x} y={y} fontSize="50" fill="#292524" stroke="#f5f5f4" strokeWidth="12" paintOrder="stroke">{name}</text>
          ))}
          {ROADS.map((r, i) => (
            <g key={r.name}>
              <circle cx={r.at[0]} cy={r.at[1]} r="31" fill={r.color} stroke="#fff" strokeWidth="5" />
              <text x={r.at[0]} y={r.at[1] + 14} fontSize="40" textAnchor="middle" fill={r.color === "#eab308" ? "#1c1917" : "#fff"}>{i + 1}</text>
            </g>
          ))}
        </g>
      </svg>
      <figcaption className="mt-4 text-base">
        <ol className="grid sm:grid-cols-2 gap-x-6 gap-y-2">
          {ROADS.map((r, i) => (
            <li key={r.name} className="flex items-center gap-3">
              <span className="size-3 shrink-0 rounded-full" style={{ background: r.color }} />{i + 1}. {r.name}
            </li>
          ))}
        </ol>
        <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">Simplified and not to scale. DQ is the Diplomatic Quarter.</p>
      </figcaption>
    </figure>
  );
}
