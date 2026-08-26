import type { HouseDesign, Character, Shape } from "@/data/houseDesigns";

// ─────────────────────────────────────────────────────────────────────────────
// Pure architectural helpers for the House Designs page. No React here so the
// math stays reusable and unit-testable (see archSpecs.test.ts).
// ─────────────────────────────────────────────────────────────────────────────

export interface DesignPrefs {
  bedrooms: number;
  bathrooms: number;
  stories: number;
  sqft: number;
  character: Character | null;
  shape: Shape | null;
  features: string[];
}

const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

/** How many requested features this design loosely satisfies. */
const matchedFeatureCount = (design: HouseDesign, features: string[]) =>
  features.filter((f) => design.features.some((df) => df.toLowerCase().includes(f.toLowerCase()))).length;

/**
 * A single 45–99 "match %" that drives BOTH the ranking and the badge on a card,
 * so the highest number is always the Best Match. Hard requirements (rooms,
 * floors, size) build a penalty; requested style / shape / features add credit.
 * When the visitor hasn't picked any style yet, styleScore is a neutral 1.
 */
export const scoreDesign = (design: HouseDesign, prefs: DesignPrefs): number => {
  const bedGap = Math.abs(design.bedrooms - prefs.bedrooms);
  const bathGap = Math.abs(design.bathrooms - prefs.bathrooms);
  const storyGap = Math.abs(design.stories - prefs.stories);
  const sizeGap = Math.min(Math.abs(design.sqft - prefs.sqft) / Math.max(prefs.sqft, 1), 1);

  const penalty = Math.min(1, bedGap * 0.1 + bathGap * 0.05 + storyGap * 0.14 + sizeGap * 0.3);

  const styleTotal = (prefs.character ? 1 : 0) + (prefs.shape ? 1 : 0) + prefs.features.length;
  const styleHit =
    (prefs.character && design.character === prefs.character ? 1 : 0) +
    (prefs.shape && design.shape === prefs.shape ? 1 : 0) +
    matchedFeatureCount(design, prefs.features);
  const styleScore = styleTotal > 0 ? styleHit / styleTotal : 1;

  const raw = (1 - penalty) * (0.75 + 0.25 * styleScore);
  return clamp(Math.round(raw * 100), 45, 99);
};

/** Absolute area gap in ft² — a stable tie-break when two designs score the same %. */
export const sizeGapOf = (design: HouseDesign, prefs: DesignPrefs) =>
  Math.abs(design.sqft - prefs.sqft);

// ─────────────────────────────────────────────────────────────────────────────
// Derived professional specifications for a single design.
// ─────────────────────────────────────────────────────────────────────────────

export interface ArchSpecs {
  builtUp: number;   // total covered area, all floors (ft²)
  footprint: number; // ground-floor covered area (ft²)
  carpet: number;    // usable carpet area (ft²)
  plotW: number;     // plot width (ft)
  plotH: number;     // plot depth (ft)
  plotArea: number;  // ft²
  groundCoverPct: number;
  far: string;       // Floor Area Ratio, e.g. "1.42"
  setbacks: { front: number; rear: number; sides: number }; // ft
  ceiling: string;   // floor-to-ceiling, e.g. 10'6"
  walls: string;     // wall thickness note
  facing: string;    // orientation
  vaastuFriendly: boolean;
}

/** Parse a plot label like "50' x 37'" into feet. Returns null if unparseable. */
export const parseDimensions = (dimensions: string): { w: number; h: number } | null => {
  const nums = dimensions.match(/\d+(\.\d+)?/g);
  if (!nums || nums.length < 2) return null;
  const w = parseFloat(nums[0]);
  const h = parseFloat(nums[1]);
  if (!w || !h) return null;
  return { w, h };
};

const VAASTU_FRIENDLY = new Set(["East", "North", "North-East"]);

export const deriveArchSpecs = (design: HouseDesign): ArchSpecs => {
  const builtUp = design.sqft;
  const footprint = Math.round(builtUp / Math.max(design.stories, 1));
  const carpet = Math.round(builtUp * 0.85);

  const parsed = parseDimensions(design.dimensions);
  const plotW = parsed?.w ?? Math.round(Math.sqrt(footprint / 0.6));
  const plotH = parsed?.h ?? Math.round(footprint / 0.6 / Math.max(plotW, 1));
  const plotArea = Math.max(plotW * plotH, 1);

  const groundCoverPct = clamp(Math.round((footprint / plotArea) * 100), 0, 100);
  const far = (builtUp / plotArea).toFixed(2);

  const setbacks = { front: plotW > 50 ? 10 : 5, rear: 3, sides: 3 };
  const ceiling = design.character === "Industrial" ? `11'0"` : `10'6"`;
  const walls = `9" ext · 4.5" int`;
  const facing = design.facing ?? "East";

  return {
    builtUp, footprint, carpet,
    plotW, plotH, plotArea,
    groundCoverPct, far, setbacks,
    ceiling, walls, facing,
    vaastuFriendly: VAASTU_FRIENDLY.has(facing),
  };
};

// ─────────────────────────────────────────────────────────────────────────────
// Indicative material take-off (Indian residential thumb-rules). Cement bags and
// steel tons are surfaced because they are exactly what this marketplace sells.
// ─────────────────────────────────────────────────────────────────────────────

export interface MaterialEstimate {
  cementBags: number;
  steelKg: number;
  steelTons: string;
  bricks: number;
}

export const estimateMaterials = (builtUp: number): MaterialEstimate => {
  const cementBags = Math.round(builtUp * 0.4); // ~0.4 bag / ft²
  const steelKg = Math.round(builtUp * 4);      // ~4 kg / ft²
  return {
    cementBags,
    steelKg,
    steelTons: (steelKg / 1000).toFixed(1),
    bricks: Math.round(builtUp * 8),            // ~8 bricks / ft²
  };
};

/** A human-readable room list derived from the design's rooms + features. */
export const roomProgram = (design: HouseDesign): string[] => {
  const rooms: string[] = [];
  if (design.bedrooms >= 1) rooms.push("Master Bedroom (en-suite)");
  for (let i = 2; i <= design.bedrooms; i++) rooms.push(`Bedroom ${i}`);
  const extraBaths = Math.max(0, design.bathrooms - 1); // master bath counted above
  for (let i = 0; i < extraBaths; i++) rooms.push("Bathroom");
  rooms.push("Living Room");
  if (!design.features.some((f) => /kitchen/i.test(f))) rooms.push("Kitchen");
  rooms.push("Dining");
  design.features.forEach((f) => rooms.push(f));
  return rooms;
};
