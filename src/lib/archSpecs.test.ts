import { describe, it, expect } from "vitest";
import {
  scoreDesign,
  deriveArchSpecs,
  estimateMaterials,
  parseDimensions,
  roomProgram,
  type DesignPrefs,
} from "./archSpecs";
import type { HouseDesign } from "../data/houseDesigns";

// Minimal factory — image fields are plain strings, so no asset imports are needed.
const make = (over: Partial<HouseDesign> = {}): HouseDesign => ({
  id: "t",
  title: "Test Home",
  designer: "by Test",
  image: "",
  floorPlan: "",
  elevation: "",
  bedrooms: 3,
  bathrooms: 2,
  sqft: 1800,
  stories: 1,
  character: "Bright",
  shape: "Rectangle",
  features: [],
  dimensions: "50' x 36'",
  description: "",
  ...over,
});

const prefs = (over: Partial<DesignPrefs> = {}): DesignPrefs => ({
  bedrooms: 3,
  bathrooms: 2,
  stories: 1,
  sqft: 1800,
  character: null,
  shape: null,
  features: [],
  ...over,
});

describe("scoreDesign", () => {
  it("gives a near-perfect design a very high %", () => {
    const pct = scoreDesign(make(), prefs());
    expect(pct).toBeGreaterThanOrEqual(90);
    expect(pct).toBeLessThanOrEqual(99);
  });

  it("stays within the 45–99 band even for a terrible match", () => {
    const pct = scoreDesign(
      make({ bedrooms: 6, bathrooms: 6, stories: 3, sqft: 5000 }),
      prefs({ bedrooms: 1, bathrooms: 1, stories: 1, sqft: 400 })
    );
    expect(pct).toBeGreaterThanOrEqual(45);
    expect(pct).toBeLessThanOrEqual(99);
  });

  it("rewards matching the requested style over not matching it", () => {
    const hit = scoreDesign(make({ character: "Classic" }), prefs({ character: "Classic" }));
    const miss = scoreDesign(make({ character: "Bold" }), prefs({ character: "Classic" }));
    expect(hit).toBeGreaterThan(miss);
  });

  it("ranks a closer size ahead of a farther one", () => {
    const near = scoreDesign(make({ sqft: 1850 }), prefs({ sqft: 1800 }));
    const far = scoreDesign(make({ sqft: 3200 }), prefs({ sqft: 1800 }));
    expect(near).toBeGreaterThan(far);
  });
});

describe("deriveArchSpecs", () => {
  it("splits built-up across floors and keeps carpet below built-up", () => {
    const s = deriveArchSpecs(make({ sqft: 2000, stories: 2 }));
    expect(s.builtUp).toBe(2000);
    expect(s.footprint).toBe(1000);
    expect(s.carpet).toBe(1700); // 85%
    expect(s.carpet).toBeLessThan(s.builtUp);
  });

  it("parses the plot and computes a plausible FAR and ground coverage", () => {
    const s = deriveArchSpecs(make({ sqft: 1800, stories: 1, dimensions: "50' x 36'" }));
    expect(s.plotW).toBe(50);
    expect(s.plotH).toBe(36);
    expect(s.plotArea).toBe(1800);
    expect(parseFloat(s.far)).toBeCloseTo(1.0, 1);
    expect(s.groundCoverPct).toBeGreaterThan(0);
    expect(s.groundCoverPct).toBeLessThanOrEqual(100);
  });

  it("marks East / North / North-East facing as Vaastu-friendly", () => {
    expect(deriveArchSpecs(make({ facing: "East" })).vaastuFriendly).toBe(true);
    expect(deriveArchSpecs(make({ facing: "South-West" })).vaastuFriendly).toBe(false);
  });
});

describe("estimateMaterials", () => {
  it("scales cement and steel with built-up area", () => {
    const m = estimateMaterials(2000);
    expect(m.cementBags).toBe(800);
    expect(m.steelKg).toBe(8000);
    expect(m.steelTons).toBe("8.0");
  });
});

describe("parseDimensions", () => {
  it("reads width x height and rejects junk", () => {
    expect(parseDimensions("50' x 37'")).toEqual({ w: 50, h: 37 });
    expect(parseDimensions("no numbers here")).toBeNull();
  });
});

describe("roomProgram", () => {
  it("lists a master plus the remaining bedrooms and the requested features", () => {
    const rooms = roomProgram(make({ bedrooms: 3, features: ["Pooja Room"] }));
    expect(rooms).toContain("Master Bedroom (en-suite)");
    expect(rooms).toContain("Bedroom 2");
    expect(rooms).toContain("Bedroom 3");
    expect(rooms).toContain("Pooja Room");
  });
});
