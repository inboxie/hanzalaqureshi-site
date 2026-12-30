// The ring road and its 38 numbered exits. Positions come from OpenStreetMap, nudged slightly so the numbers don't overlap.
const ROAD = [[225,381],[330,329],[395,298],[454,271],[537,232],[612,198],[685,164],[758,131],[790,204],[825,279],[858,353],[890,421],[917,477],[967,582],[984,639],[1009,694],[1039,752],[1064,843],[924,935],[869,981],[816,1014],[765,1040],[687,1051],[621,1066],[551,1113],[454,1149],[334,1124],[290,1092],[269,1069],[242,1022],[209,956],[175,874],[151,819],[118,740],[98,680],[103,606],[137,546],[201,406]];
const EXITS = [[233,372],[330,329],[395,298],[454,271],[537,232],[612,198],[685,164],[758,131],[790,204],[825,279],[858,353],[890,421],[917,477],[967,582],[984,639],[1009,694],[1039,752],[1064,843],[924,935],[869,981],[817,1013],[764,1040],[687,1051],[621,1066],[551,1113],[454,1149],[343,1134],[303,1091],[247,1071],[241,1012],[209,956],[175,874],[151,819],[118,740],[98,680],[103,606],[137,546],[192,415]];
const SIDES = [
  { name: "Northern Ring Road", color: "#7030a0", from: 1, to: 7, x: 462, y: 190, turn: -25 },
  { name: "Eastern Ring Road", color: "#0b6fc2", from: 8, to: 17, x: 985, y: 455, turn: 67 },
  { name: "Southern Ring Road", color: "#1f2937", from: 18, to: 27, x: 800, y: 1115, turn: -17 },
  { name: "Western Ring Road", color: "#c2410c", from: 28, to: 38, x: 38, y: 700, turn: -90 },
] as const;
const PLACES: [string, number, number][] = [["KAFD", 510, 335], ["Olaya", 598, 565], ["Al Malaz", 760, 720], ["Diplomatic Quarter", 400, 640], ["Old city", 700, 850]];
const sideOf = (exit: number) => SIDES.find((s) => exit >= s.from && exit <= s.to)!;

export default function ExitsMap() {
  return (
    <figure>
      <svg viewBox="-10 0 1140 1200" role="img" aria-labelledby="exits-map-title" className="w-full rounded-xl bg-stone-100">
        <title id="exits-map-title">Map of the Riyadh ring road with exits numbered 1 to 38, running clockwise from the north-west corner</title>
        <polygon points={ROAD.map((p) => p.join()).join(" ")} fill="none" stroke="#a8a29e" strokeWidth="20" strokeLinejoin="round" />
        <g fontFamily="Arial, Helvetica, sans-serif" fontWeight="700" textAnchor="middle">
          {PLACES.map(([name, x, y]) => <text key={name} x={x} y={y} fontSize="36" fill="#57534e">{name}</text>)}
          {SIDES.map((s) => <text key={s.name} transform={`translate(${s.x} ${s.y}) rotate(${s.turn})`} fontSize="38" fill={s.color}>{s.name}</text>)}
          {EXITS.map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r="28" fill={sideOf(i + 1).color} stroke="#fff" strokeWidth="4" />
              <text x={x} y={y + 11} fontSize="31" fill="#fff">{i + 1}</text>
            </g>
          ))}
        </g>
      </svg>
      <figcaption className="mt-3 text-sm text-gray-500 dark:text-gray-400">
        Simplified. Exit positions from{" "}
        <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener" className="underline">© OpenStreetMap contributors</a>.
      </figcaption>
    </figure>
  );
}
