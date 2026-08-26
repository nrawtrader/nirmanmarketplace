import { motion } from "framer-motion";
import type { Character, Shape } from "@/data/houseDesigns";

// ─────────────────────────────────────────────────────────────────────────────
// A live, parametric architect's front elevation drawn in SVG. It redraws on
// every change to the builder so the visitor sees a drawing of *their* house:
//   • stories  → number of floor bands (G / G+1 / G+2)
//   • sqft     → building width (via footprint) and dimension label
//   • character→ roof style (pitched vs flat parapet) + subtle wall texture
//   • bedrooms → window rhythm
//   • features → balcony railing, courtyard void, garage shutter
// Everything is monochrome via theme tokens so it works in light and dark mode.
// ─────────────────────────────────────────────────────────────────────────────

interface ConceptPreviewProps {
  bedrooms: number;
  bathrooms: number;
  stories: number;
  sqft: number;
  character: Character | null;
  shape: Shape | null;
  features: string[];
  nearest?: { title: string; pct: number } | null;
}

// Theme-token paints (used via inline style — var() is reliable there).
const ink = "hsl(var(--foreground))";
const sub = "hsl(var(--muted-foreground))";
const wall = "hsl(var(--secondary))";
const soft = "hsl(var(--muted))";
const line = "hsl(var(--border))";
const paper = "hsl(var(--background))";

const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));
const PITCHED = new Set<string>(["Rustic", "Classic", "Earthy", "Natural"]);

/** N evenly spaced centre positions between left and right. */
const spread = (count: number, left: number, right: number) => {
  if (count <= 0) return [];
  const step = (right - left) / count;
  return Array.from({ length: count }, (_, i) => left + step * (i + 0.5));
};

const ConceptPreview = ({
  bedrooms,
  bathrooms,
  stories,
  sqft,
  character,
  shape,
  features,
  nearest,
}: ConceptPreviewProps) => {
  const has = (f: string) => features.some((x) => x.toLowerCase().includes(f.toLowerCase()));

  // ── Massing maths ──
  const storeys = clamp(stories, 1, 3);
  const footprint = Math.round(sqft / storeys);
  const aspect = shape === "Square" ? 1.0 : shape === "L-Shape" ? 1.4 : shape === "Custom" ? 1.3 : 1.5;
  const widthFt = Math.max(18, Math.round(Math.sqrt(footprint * aspect)));
  const depthFt = Math.max(12, Math.round(footprint / widthFt));

  // Suggested plot leaves room for setbacks (~55% ground coverage).
  const plotArea = Math.round(footprint / 0.55);
  const plotW = Math.max(widthFt + 8, Math.round(Math.sqrt(plotArea * aspect)));
  const plotH = Math.max(depthFt + 6, Math.round(plotArea / plotW));

  // ── Drawing geometry (viewBox 800 × 520) ──
  const W = 800;
  const groundY = 430;
  const centerX = 400;
  const buildingW = clamp(widthFt * 6.4, 230, 560);
  const floorH = storeys === 1 ? 150 : storeys === 2 ? 120 : 92;
  const bodyH = floorH * storeys;
  const pitched = PITCHED.has(character ?? "");
  const roofH = pitched ? 62 : 22;
  const buildingTop = groundY - bodyH;
  const bx = centerX - buildingW / 2;
  const bxr = centerX + buildingW / 2;
  const heightFt = storeys * 11 + (pitched ? 7 : 3);

  const bright = character === "Bright" || character === "Natural";
  const pad = 24;
  const maxByWidth = Math.max(2, Math.floor((buildingW - 2 * pad) / 58));
  const cols = clamp(Math.min(bedrooms + 1, maxByWidth), 2, 6);
  const winW = clamp(((buildingW - 2 * pad) / cols) * 0.62, 20, 40);

  const doorW = Math.min(48, buildingW * 0.16);
  const doorH = floorH * 0.6;
  const doorX = centerX - doorW / 2;
  const doorY = groundY - doorH;

  const garage = has("Garage") || has("Parking");
  const garageW = Math.min(74, buildingW * 0.26);
  const garageX = bx + pad;
  const garageH = floorH * 0.5;
  const garageY = groundY - garageH;

  // Roof polygon points
  const eave = 10;
  const gable = `${bx - eave},${buildingTop} ${centerX},${buildingTop - roofH} ${bxr + eave},${buildingTop}`;

  const storeyLabel = storeys === 1 ? "G" : storeys === 2 ? "G+1" : "G+2";

  const windowRect = (cx: number, top: number, h: number, key: string) => (
    <g key={key}>
      <rect
        x={cx - winW / 2}
        y={top}
        width={winW}
        height={h}
        rx={1.5}
        style={{ fill: bright ? "hsl(var(--foreground) / 0.06)" : paper, stroke: ink }}
        strokeWidth={1.5}
      />
      <line x1={cx} y1={top} x2={cx} y2={top + h} style={{ stroke: ink }} strokeWidth={1} />
      <line x1={cx - winW / 2} y1={top + h / 2} x2={cx + winW / 2} y2={top + h / 2} style={{ stroke: ink }} strokeWidth={1} />
    </g>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="rounded-2xl border-2 border-accent/20 bg-card overflow-hidden"
    >
      {/* Heading */}
      <div className="flex items-center justify-between px-4 sm:px-5 pt-4">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent/40" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
          </span>
          <h3 className="text-sm font-bold text-foreground">Your Concept — live preview</h3>
        </div>
        <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
          Updates as you build
        </span>
      </div>

      {/* Drawing */}
      <div className="px-2 sm:px-3 pt-2">
        <div className="rounded-xl bg-grid-pattern border border-border/70 overflow-hidden">
          <svg viewBox={`0 0 ${W} 520`} className="w-full h-auto" role="img" preserveAspectRatio="xMidYMid meet">
            <title>Concept front elevation</title>
            <desc>
              A {storeyLabel} {character ?? "modern"} home, approximately {widthFt} by {depthFt} feet,
              {" "}with {bedrooms} bedrooms.
            </desc>

            {/* Sheet label (top-left) */}
            <text x={22} y={34} style={{ fill: ink }} fontSize={13} fontWeight={700} letterSpacing="1">
              CONCEPT ELEVATION
            </text>
            <text x={22} y={50} style={{ fill: sub }} fontSize={10} letterSpacing="0.5">
              INDICATIVE · NOT TO SCALE
            </text>

            {/* North arrow (top-right) */}
            <g transform={`translate(${W - 52}, 44)`}>
              <circle r={20} style={{ fill: paper, stroke: line }} strokeWidth={1} />
              <polygon points="0,-14 5,3 0,-1 -5,3" style={{ fill: ink }} />
              <text x={0} y={16} textAnchor="middle" style={{ fill: sub }} fontSize={9} fontWeight={700}>N</text>
            </g>

            {/* Roof */}
            {pitched ? (
              <>
                <polygon points={gable} style={{ fill: soft, stroke: ink }} strokeWidth={2} strokeLinejoin="round" />
                <line x1={bx - eave} y1={buildingTop} x2={bxr + eave} y2={buildingTop} style={{ stroke: ink }} strokeWidth={1} />
              </>
            ) : (
              <>
                <rect x={bx - 6} y={buildingTop - roofH} width={buildingW + 12} height={roofH} style={{ fill: soft, stroke: ink }} strokeWidth={2} />
                <line x1={bx - 6} y1={buildingTop - roofH + 7} x2={bxr + 6} y2={buildingTop - roofH + 7} style={{ stroke: sub }} strokeWidth={1} />
              </>
            )}

            {/* Building body */}
            <rect x={bx} y={buildingTop} width={buildingW} height={bodyH} style={{ fill: wall, stroke: ink }} strokeWidth={2} />

            {/* Floor divider lines */}
            {Array.from({ length: storeys - 1 }, (_, i) => {
              const y = buildingTop + (i + 1) * floorH;
              return <line key={`fl-${i}`} x1={bx} y1={y} x2={bxr} y2={y} style={{ stroke: ink }} strokeWidth={1} />;
            })}

            {/* Storey labels on the left */}
            {Array.from({ length: storeys }, (_, i) => {
              const label = i === 0 ? "G" : `${i}F`;
              const yMid = groundY - i * floorH - floorH / 2;
              return (
                <text key={`sl-${i}`} x={bx - 12} y={yMid + 3} textAnchor="end" style={{ fill: sub }} fontSize={10} fontWeight={600}>
                  {label}
                </text>
              );
            })}

            {/* Subtle character texture */}
            {character === "Industrial" && (
              <>
                <line x1={bx + buildingW * 0.34} y1={buildingTop} x2={bx + buildingW * 0.34} y2={groundY} style={{ stroke: sub }} strokeWidth={1} />
                <line x1={bx + buildingW * 0.66} y1={buildingTop} x2={bx + buildingW * 0.66} y2={groundY} style={{ stroke: sub }} strokeWidth={1} />
              </>
            )}
            {character === "Classic" && (
              <>
                <line x1={bx} y1={buildingTop + 12} x2={bxr} y2={buildingTop + 12} style={{ stroke: sub }} strokeWidth={1} />
                <line x1={bx} y1={groundY - 14} x2={bxr} y2={groundY - 14} style={{ stroke: sub }} strokeWidth={1} />
              </>
            )}
            {(character === "Rustic" || character === "Earthy") &&
              [0.62, 0.74, 0.86].map((f, i) => (
                <line key={`tx-${i}`} x1={bx} y1={buildingTop + bodyH * f} x2={bxr} y2={buildingTop + bodyH * f} style={{ stroke: sub }} strokeWidth={0.75} strokeDasharray="6 5" />
              ))}

            {/* Windows, per storey */}
            {Array.from({ length: storeys }, (_, s) => {
              const floorTop = buildingTop + s * floorH;
              const isGround = s === storeys - 1;
              const winH = bright ? floorH * 0.5 : floorH * 0.4;
              const winTop = floorTop + (floorH - winH) / 2 - (isGround ? 8 : 0);
              const positions = spread(cols, bx + pad, bxr - pad);
              return positions.map((cx, ci) => {
                if (isGround && Math.abs(cx - centerX) < doorW / 2 + winW * 0.7) return null; // door gap
                if (isGround && garage && cx < garageX + garageW + winW * 0.6) return null; // garage gap
                return windowRect(cx, winTop, winH, `w-${s}-${ci}`);
              });
            })}

            {/* Garage shutter */}
            {garage && (
              <g>
                <rect x={garageX} y={garageY} width={garageW} height={garageH} rx={2} style={{ fill: paper, stroke: ink }} strokeWidth={1.5} />
                {[0.28, 0.5, 0.72].map((f, i) => (
                  <line key={`g-${i}`} x1={garageX} y1={garageY + garageH * f} x2={garageX + garageW} y2={garageY + garageH * f} style={{ stroke: sub }} strokeWidth={1} />
                ))}
              </g>
            )}

            {/* Courtyard void indicator */}
            {has("Courtyard") && (
              <rect x={centerX - 30} y={buildingTop + 14} width={60} height={bodyH - 28} rx={3} style={{ fill: "none", stroke: sub }} strokeWidth={1.25} strokeDasharray="5 5" />
            )}

            {/* Balcony railing (upper floor) */}
            {has("Balcony") && storeys > 1 && (
              <g>
                <rect x={centerX - buildingW * 0.24} y={buildingTop + floorH - 3} width={buildingW * 0.48} height={4} style={{ fill: ink }} />
                {spread(Math.round(buildingW * 0.48 / 12), centerX - buildingW * 0.24, centerX + buildingW * 0.24).map((rx, i) => (
                  <line key={`br-${i}`} x1={rx} y1={buildingTop + floorH - 3} x2={rx} y2={buildingTop + floorH - 17} style={{ stroke: sub }} strokeWidth={1} />
                ))}
              </g>
            )}

            {/* Entry canopy for Classic */}
            {character === "Classic" && (
              <rect x={doorX - 10} y={doorY - 10} width={doorW + 20} height={6} style={{ fill: soft, stroke: ink }} strokeWidth={1} />
            )}

            {/* Door */}
            <rect x={doorX} y={doorY} width={doorW} height={doorH} rx={2} style={{ fill: soft, stroke: ink }} strokeWidth={1.5} />
            <line x1={centerX} y1={doorY} x2={centerX} y2={groundY} style={{ stroke: ink }} strokeWidth={1} />
            <circle cx={centerX + doorW * 0.28} cy={doorY + doorH * 0.55} r={1.6} style={{ fill: ink }} />

            {/* Scale figure (person, ~5.5ft) */}
            <g transform={`translate(${doorX + doorW + 26}, ${groundY})`} style={{ stroke: sub }} strokeWidth={1.5} fill="none">
              <circle cx={0} cy={-30} r={3.6} style={{ fill: sub, stroke: sub }} />
              <line x1={0} y1={-26} x2={0} y2={-12} />
              <line x1={0} y1={-22} x2={-6} y2={-16} />
              <line x1={0} y1={-22} x2={6} y2={-16} />
              <line x1={0} y1={-12} x2={-5} y2={0} />
              <line x1={0} y1={-12} x2={5} y2={0} />
            </g>

            {/* Tree entourage (right) */}
            <g transform={`translate(${Math.min(bxr + 40, W - 40)}, ${groundY})`}>
              <line x1={0} y1={0} x2={0} y2={-26} style={{ stroke: sub }} strokeWidth={2} />
              <circle cx={0} cy={-38} r={16} style={{ fill: soft, stroke: sub }} strokeWidth={1} />
              {has("Garden") && <circle cx={-16} cy={-6} r={7} style={{ fill: soft, stroke: sub }} strokeWidth={1} />}
            </g>

            {/* Ground line + hatch */}
            <line x1={40} y1={groundY} x2={W - 40} y2={groundY} style={{ stroke: ink }} strokeWidth={2} />
            {spread(28, 44, W - 44).map((x, i) => (
              <line key={`h-${i}`} x1={x} y1={groundY} x2={x - 7} y2={groundY + 8} style={{ stroke: sub }} strokeWidth={1} />
            ))}

            {/* Horizontal dimension line (width) */}
            <g>
              <line x1={bx} y1={groundY + 26} x2={bxr} y2={groundY + 26} style={{ stroke: sub }} strokeWidth={1} />
              <line x1={bx} y1={groundY + 21} x2={bx} y2={groundY + 31} style={{ stroke: sub }} strokeWidth={1} />
              <line x1={bxr} y1={groundY + 21} x2={bxr} y2={groundY + 31} style={{ stroke: sub }} strokeWidth={1} />
              <rect x={centerX - 30} y={groundY + 18} width={60} height={16} style={{ fill: paper }} />
              <text x={centerX} y={groundY + 30} textAnchor="middle" style={{ fill: ink }} fontSize={11} fontWeight={600}>
                {widthFt} ft
              </text>
            </g>

            {/* Vertical dimension line (height), left side */}
            <g>
              <line x1={bx - 30} y1={buildingTop - (pitched ? roofH : 0)} x2={bx - 30} y2={groundY} style={{ stroke: sub }} strokeWidth={1} />
              <line x1={bx - 35} y1={groundY} x2={bx - 25} y2={groundY} style={{ stroke: sub }} strokeWidth={1} />
              <line x1={bx - 35} y1={buildingTop - (pitched ? roofH : 0)} x2={bx - 25} y2={buildingTop - (pitched ? roofH : 0)} style={{ stroke: sub }} strokeWidth={1} />
              <text
                x={bx - 34}
                y={(groundY + buildingTop) / 2}
                textAnchor="middle"
                style={{ fill: sub }}
                fontSize={10}
                fontWeight={600}
                transform={`rotate(-90, ${bx - 34}, ${(groundY + buildingTop) / 2})`}
              >
                ~{heightFt} ft
              </text>
            </g>

            {/* Title block */}
            <g>
              <rect x={40} y={472} width={W - 80} height={34} style={{ fill: paper, stroke: line }} strokeWidth={1} />
              <line x1={280} y1={472} x2={280} y2={506} style={{ stroke: line }} strokeWidth={1} />
              <line x1={540} y1={472} x2={540} y2={506} style={{ stroke: line }} strokeWidth={1} />
              <text x={52} y={487} style={{ fill: sub }} fontSize={8} letterSpacing="0.5">PROJECT</text>
              <text x={52} y={500} style={{ fill: ink }} fontSize={11} fontWeight={700}>Nirman · Concept Home</text>
              <text x={292} y={487} style={{ fill: sub }} fontSize={8} letterSpacing="0.5">CONFIGURATION</text>
              <text x={292} y={500} style={{ fill: ink }} fontSize={11} fontWeight={600}>
                {(character ?? "Modern")} · {bedrooms} Bed · {bathrooms} Bath
              </text>
              <text x={552} y={487} style={{ fill: sub }} fontSize={8} letterSpacing="0.5">AREA / FLOORS</text>
              <text x={552} y={500} style={{ fill: ink }} fontSize={11} fontWeight={600}>
                {sqft.toLocaleString("en-IN")} ft² · {storeyLabel}
              </text>
            </g>
          </svg>
        </div>
      </div>

      {/* Derived stat strip */}
      <div className="px-4 sm:px-5 py-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {[
            { k: "Built-up", v: `${sqft.toLocaleString("en-IN")} ft²` },
            { k: "Footprint", v: `${footprint.toLocaleString("en-IN")} ft²` },
            { k: "Approx size", v: `${widthFt}×${depthFt} ft` },
            { k: "Suggested plot", v: `${plotW}×${plotH} ft` },
          ].map((s) => (
            <div key={s.k} className="rounded-lg bg-secondary/50 border border-border p-2">
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground">{s.k}</p>
              <p className="text-sm font-bold text-foreground">{s.v}</p>
            </div>
          ))}
        </div>

        {nearest && (
          <div className="mt-3 flex items-center justify-between rounded-lg bg-accent/5 border border-accent/20 px-3 py-2">
            <span className="text-xs text-muted-foreground">
              Nearest ready plan: <span className="font-semibold text-foreground">{nearest.title}</span>
            </span>
            <span className="text-xs font-bold text-foreground">{nearest.pct}% match</span>
          </div>
        )}

        <p className="mt-3 text-[10px] leading-relaxed text-muted-foreground">
          Schematic concept generated live from your inputs — indicative only, based on typical Indian
          residential norms. Final drawings are prepared by a licensed architect.
        </p>
      </div>
    </motion.div>
  );
};

export default ConceptPreview;
