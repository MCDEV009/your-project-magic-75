import type { BmbaGradeInfo } from '@/lib/rasch';
import type { LastAttempt } from '@/hooks/useLastAttempt';

/** Official BMBA bands, low to high, with the semantic token each band uses. */
const BANDS = [
  { grade: 'NC', from: 0, to: 60, token: '--destructive' },
  { grade: 'C', from: 60, to: 65, token: '--warning' },
  { grade: 'C+', from: 65, to: 70, token: '--warning' },
  { grade: 'B', from: 70, to: 75, token: '--accent' },
  { grade: 'B+', from: 75, to: 80, token: '--accent' },
  { grade: 'A', from: 80, to: 86, token: '--primary' },
  { grade: 'A+', from: 86, to: 100, token: '--primary' },
] as const;

const CX = 200;
const CY = 200;
const R = 150;

/** 0% sits on the left end of the semicircle, 100% on the right end. */
const angleOf = (pct: number) => 180 - (Math.max(0, Math.min(100, pct)) / 100) * 180;

function polar(r: number, deg: number) {
  const rad = (Math.PI * deg) / 180;
  return { x: CX + r * Math.cos(rad), y: CY - r * Math.sin(rad) };
}

function arcPath(r: number, from: number, to: number) {
  const a = polar(r, angleOf(from));
  const b = polar(r, angleOf(to));
  return `M ${a.x.toFixed(2)} ${a.y.toFixed(2)} A ${r} ${r} 0 0 1 ${b.x.toFixed(2)} ${b.y.toFixed(2)}`;
}

const tone = (token: string, alpha: number) => `hsl(var(${token}) / ${alpha})`;

interface Props {
  attempt: LastAttempt | null;
  pct: number | null;
  gradeInfo: BmbaGradeInfo | null;
  loading: boolean;
}

/** Hero graphic: the certificate degree scale, with the visitor's own band lit up. */
export function CertificateDegree({ attempt, pct, gradeInfo, loading }: Props) {
  const active = gradeInfo && attempt && pct !== null ? gradeInfo.grade : null;
  const shown = pct !== null && attempt ? pct : null;
  const activeToken = BANDS.find((b) => b.grade === active)?.token ?? '--foreground';

  return (
    <div className="degree-stage" aria-hidden="true">
      <svg viewBox="0 0 400 215" className="w-full max-w-[34rem]">
        <path
          d={arcPath(R, 0, 100)}
          fill="none"
          style={{ stroke: 'hsl(var(--border))' }}
          strokeWidth={1.5}
        />

        {BANDS.map((band) => {
          const isActive = band.grade === active;
          const dim = active !== null && !isActive;
          const mid = polar(R + 21, angleOf((band.from + band.to) / 2));
          return (
            <g key={band.grade}>
              <path
                d={arcPath(R, band.from, band.to)}
                fill="none"
                style={{ stroke: tone(band.token, dim ? 0.2 : isActive ? 0.95 : 0.55) }}
                strokeWidth={isActive ? 22 : 13}
                strokeLinecap="butt"
              />
              <text
                x={mid.x}
                y={mid.y + 3.5}
                textAnchor="middle"
                fontSize={isActive ? 13 : 10}
                style={{
                  fill: dim ? 'hsl(var(--muted-foreground) / 0.55)' : tone(band.token, 0.95),
                  fontWeight: isActive ? 700 : 500,
                }}
              >
                {band.grade}
              </text>
            </g>
          );
        })}

        {shown !== null && (
          <g>
            <line
              x1={polar(R - 12, angleOf(shown)).x}
              y1={polar(R - 12, angleOf(shown)).y}
              x2={polar(R + 12, angleOf(shown)).x}
              y2={polar(R + 12, angleOf(shown)).y}
              style={{ stroke: 'hsl(var(--foreground))' }}
              strokeWidth={2.5}
            />
          </g>
        )}

        {active ? (
          <g>
            <text
              x={CX}
              y={148}
              textAnchor="middle"
              className="font-serif"
              fontSize={54}
              style={{ fill: tone(activeToken, 1) }}
            >
              {active}
            </text>
            <text
              x={CX}
              y={176}
              textAnchor="middle"
              className="font-serif"
              fontSize={19}
              style={{ fill: 'hsl(var(--foreground))' }}
            >
              {shown}%
            </text>
            <text
              x={CX}
              y={197}
              textAnchor="middle"
              fontSize={11}
              style={{ fill: 'hsl(var(--muted-foreground))' }}
            >
              {gradeInfo?.label}
            </text>
          </g>
        ) : (
          <g>
            <text
              x={CX}
              y={152}
              textAnchor="middle"
              fontSize={16}
              style={{ fill: 'hsl(var(--foreground) / 0.85)' }}
            >
              {loading ? '...' : 'Sertifikat darajasi'}
            </text>
            <text
              x={CX}
              y={178}
              textAnchor="middle"
              fontSize={11}
              style={{ fill: 'hsl(var(--muted-foreground))' }}
            >
              {loading ? '' : "60% dan boshlab sertifikat beriladi"}
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}
