import type { KundliChartData } from '../lib/vedicAstro';
import { RASHI_HI, type Language } from '../lib/i18n';

export type ChartStyle = 'north' | 'south';

interface KundliChartSVGProps {
  lang: Language;
  chart: KundliChartData;
  styleMode: ChartStyle;
  selectedHouse: number;
  onSelectHouse: (houseNumber: number) => void;
}

const GRAHA_CODE_HI: Record<string, string> = {
  Sy: 'सू',
  Ch: 'चं',
  Ma: 'मं',
  Bu: 'बु',
  Gu: 'गु',
  Sk: 'शु',
  Sa: 'श',
  Ra: 'रा',
  Ke: 'के',
};

const NORTH_HOUSES: Array<{
  house: number;
  points: string;
  rashiPos: [number, number];
  planetPos: [number, number];
}> = [
  { house: 1, points: '200,12 294,106 200,200 106,106', rashiPos: [200, 178], planetPos: [200, 102] },
  { house: 2, points: '12,12 200,12 106,106', rashiPos: [106, 86], planetPos: [106, 46] },
  { house: 3, points: '12,12 106,106 12,200', rashiPos: [84, 106], planetPos: [44, 106] },
  { house: 4, points: '106,106 200,200 106,294 12,200', rashiPos: [176, 200], planetPos: [100, 200] },
  { house: 5, points: '12,200 106,294 12,388', rashiPos: [84, 294], planetPos: [44, 294] },
  { house: 6, points: '12,388 106,294 200,388', rashiPos: [106, 316], planetPos: [106, 356] },
  { house: 7, points: '200,200 294,294 200,388 106,294', rashiPos: [200, 226], planetPos: [200, 298] },
  { house: 8, points: '200,388 294,294 388,388', rashiPos: [294, 316], planetPos: [294, 356] },
  { house: 9, points: '294,294 388,200 388,388', rashiPos: [316, 294], planetPos: [356, 294] },
  { house: 10, points: '200,200 294,106 388,200 294,294', rashiPos: [224, 200], planetPos: [300, 200] },
  { house: 11, points: '294,106 388,12 388,200', rashiPos: [316, 106], planetPos: [356, 106] },
  { house: 12, points: '200,12 388,12 294,106', rashiPos: [294, 86], planetPos: [294, 46] },
];

const SOUTH_GRID: Array<{ rashiIndex: number; col: number; row: number }> = [
  { rashiIndex: 11, col: 0, row: 0 },
  { rashiIndex: 0, col: 1, row: 0 },
  { rashiIndex: 1, col: 2, row: 0 },
  { rashiIndex: 2, col: 3, row: 0 },
  { rashiIndex: 3, col: 3, row: 1 },
  { rashiIndex: 4, col: 3, row: 2 },
  { rashiIndex: 5, col: 3, row: 3 },
  { rashiIndex: 6, col: 2, row: 3 },
  { rashiIndex: 7, col: 1, row: 3 },
  { rashiIndex: 8, col: 0, row: 3 },
  { rashiIndex: 9, col: 0, row: 2 },
  { rashiIndex: 10, col: 0, row: 1 },
];

function formatPlanetLines(codes: string[]): string[] {
  if (codes.length === 0) return [];
  if (codes.length <= 2) return [codes.join(' ')];
  if (codes.length <= 4) return [codes.slice(0, 2).join(' '), codes.slice(2).join(' ')];
  return [codes.slice(0, 3).join(' '), codes.slice(3).join(' ')];
}

export function KundliChartSVG({
  lang,
  chart,
  styleMode,
  selectedHouse,
  onSelectHouse,
}: KundliChartSVGProps) {
  const isHi = lang === 'hi';

  const getCodes = (grahaCodes: string[]) =>
    isHi ? grahaCodes.map((c) => GRAHA_CODE_HI[c] ?? c) : grahaCodes;

  if (styleMode === 'south') {
    const cellSize = 94;
    const offset = 12;

    return (
      <svg
        viewBox="0 0 400 400"
        className="w-full max-w-[380px] aspect-square select-none"
        role="img"
        aria-label={`South Indian Rashi Kundli chart for ${chart.name}`}
      >
        <rect
          x="12"
          y="12"
          width="376"
          height="376"
          fill="#FFFFFF"
          stroke="#8F5F11"
          strokeOpacity="0.65"
          strokeWidth="1.5"
        />

        {SOUTH_GRID.map(({ rashiIndex, col, row }) => {
          const houseData = chart.houses.find((h) => h.rashi.index === rashiIndex);
          if (!houseData) return null;
          const isSelected = selectedHouse === houseData.houseNumber;
          const isLagna = houseData.houseNumber === 1;
          const x = offset + col * cellSize;
          const y = offset + row * cellSize;
          const codes = getCodes(houseData.grahas.map((g) => g.code));
          const lines = formatPlanetLines(codes);
          const rashiShort = isHi
            ? RASHI_HI[houseData.rashi.sanskrit] ?? houseData.rashi.sanskrit
            : houseData.rashi.sanskrit.slice(0, 3);

          return (
            <g
              key={rashiIndex}
              onClick={() => onSelectHouse(houseData.houseNumber)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectHouse(houseData.houseNumber);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`House ${houseData.houseNumber}, ${houseData.rashi.sanskrit}`}
              className="cursor-pointer focus:outline-none"
            >
              <rect
                x={x}
                y={y}
                width={cellSize}
                height={cellSize}
                fill={isSelected ? '#FBF3E4' : '#FFFFFF'}
                stroke={isSelected ? '#8F5F11' : '#D4D8E0'}
                strokeWidth={isSelected ? '1.5' : '1'}
                className="transition-colors duration-150 hover:fill-[#F6F5F0]"
              />
              {isLagna && (
                <line
                  x1={x}
                  y1={y + 22}
                  x2={x + 22}
                  y2={y}
                  stroke="#8F5F11"
                  strokeWidth="1.35"
                />
              )}
              <text
                x={x + cellSize - 8}
                y={y + 18}
                textAnchor="end"
                className="fill-[#626B7C] text-[10px] font-sans"
              >
                {rashiShort}
              </text>
              <text
                x={x + 8}
                y={y + cellSize - 8}
                className="fill-[#8F5F11] text-[10px] font-mono tabular-nums"
              >
                {isHi ? `भा${houseData.houseNumber}` : `H${houseData.houseNumber}`}
              </text>
              {lines.map((line, idx) => (
                <text
                  key={idx}
                  x={x + cellSize / 2}
                  y={y + 46 + idx * 17}
                  textAnchor="middle"
                  className="fill-[#161922] text-[13px] font-mono font-medium"
                >
                  {line}
                </text>
              ))}
            </g>
          );
        })}

        <rect
          x={offset + cellSize}
          y={offset + cellSize}
          width={cellSize * 2}
          height={cellSize * 2}
          fill="#F8F8F6"
          stroke="#8F5F11"
          strokeOpacity="0.4"
          strokeWidth="1"
        />
        <text
          x="200"
          y="182"
          textAnchor="middle"
          className="fill-[#8F5F11] text-[13px] font-display tracking-wide"
        >
          {isHi ? 'राशि चक्र (D-1)' : 'Rashi Chakra (D-1)'}
        </text>
        <text
          x="200"
          y="206"
          textAnchor="middle"
          className="fill-[#161922] text-[17px] font-display font-semibold"
        >
          {isHi
            ? `${RASHI_HI[chart.lagnaRashi.sanskrit] ?? chart.lagnaRashi.sanskrit} लग्न`
            : `${chart.lagnaRashi.sanskrit} Lagna`}
        </text>
        <text
          x="200"
          y="228"
          textAnchor="middle"
          className="fill-[#4A5262] text-[11px] font-mono tabular-nums"
        >
          {chart.lagnaDegreeFormatted} · {chart.lagnaNakshatra}
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 400 400"
      className="w-full max-w-[380px] aspect-square select-none"
      role="img"
      aria-label={`North Indian Diamond Lagna Kundli chart for ${chart.name}`}
    >
      <rect
        x="12"
        y="12"
        width="376"
        height="376"
        fill="#FFFFFF"
        stroke="#8F5F11"
        strokeOpacity="0.7"
        strokeWidth="1.5"
      />

      {NORTH_HOUSES.map((geom) => {
        const houseData = chart.houses[geom.house - 1];
        const isSelected = selectedHouse === geom.house;
        const codes = getCodes(houseData.grahas.map((g) => g.code));
        const lines = formatPlanetLines(codes);

        return (
          <g
            key={geom.house}
            onClick={() => onSelectHouse(geom.house)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectHouse(geom.house);
              }
            }}
            tabIndex={0}
            role="button"
            aria-label={`House ${geom.house}, ${houseData.rashi.sanskrit}`}
            className="cursor-pointer focus:outline-none"
          >
            <polygon
              points={geom.points}
              fill={isSelected ? '#FBF3E4' : '#FFFFFF'}
              stroke={isSelected ? '#8F5F11' : '#D0D5DD'}
              strokeWidth={isSelected ? '1.6' : '1'}
              className="transition-colors duration-150 hover:fill-[#F6F5F0]"
            />

            <text
              x={geom.rashiPos[0]}
              y={geom.rashiPos[1]}
              textAnchor="middle"
              dominantBaseline="middle"
              className="fill-[#8F5F11] text-[11px] font-mono tabular-nums font-medium"
            >
              {houseData.rashi.number}
            </text>

            {geom.house === 1 && (
              <text
                x={200}
                y={58}
                textAnchor="middle"
                className="fill-[#626B7C] text-[10px] font-sans"
              >
                {isHi ? 'लग्न' : 'Lagna'}
              </text>
            )}

            {lines.map((line, idx) => (
              <text
                key={idx}
                x={geom.planetPos[0]}
                y={geom.planetPos[1] - ((lines.length - 1) * 8) + idx * 17}
                textAnchor="middle"
                dominantBaseline="middle"
                className="fill-[#161922] text-[13px] font-mono font-medium"
              >
                {line}
              </text>
            ))}
          </g>
        );
      })}
    </svg>
  );
}
