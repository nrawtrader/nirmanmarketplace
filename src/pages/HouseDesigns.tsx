import { useState, useMemo, useRef } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EstimateForm from "@/components/EstimateForm";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import {
  HOUSE_DESIGNS,
  HouseDesign,
  Character,
  Shape,
} from "@/data/houseDesigns";
import ConceptPreview from "@/components/ConceptPreview";
import {
  scoreDesign,
  sizeGapOf,
  deriveArchSpecs,
  estimateMaterials,
  roomProgram,
  type DesignPrefs,
} from "@/lib/archSpecs";
import {
  Home,
  Bed,
  Bath,
  Layers,
  Sparkles,
  Compass,
  Wand2,
  ArrowRight,
  Plus,
  Minus,
  Square,
  Ruler,
  Eye,
  Package,
} from "lucide-react";

const CHARACTERS: Character[] = ["Natural", "Rustic", "Industrial", "Classic", "Earthy", "Bright", "Bold"];
const SHAPES: Shape[] = ["Rectangle", "L-Shape", "Square", "Custom"];
const FEATURES = ["Pool", "Garden", "Pooja Room", "Courtyard", "Garage", "Balcony", "Modular Kitchen", "Family Lounge"];

// A single drawing "sheet" frame reused by the three plan tabs — blueprint grid
// backdrop, title-block header/footer and an optional north arrow, so each image
// reads as a real architectural deliverable. The image itself sits on white for
// legibility in both light and dark mode.
const DrawingSheet = ({
  src,
  alt,
  sheetTitle,
  sheetNo,
  title,
  dimensions,
  showNorth = false,
}: {
  src: string;
  alt: string;
  sheetTitle: string;
  sheetNo: string;
  title: string;
  dimensions: string;
  showNorth?: boolean;
}) => (
  <div className="rounded-xl border border-border overflow-hidden bg-grid-pattern">
    <div className="flex items-center justify-between px-3 py-2 border-b border-border bg-background/70 backdrop-blur">
      <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{sheetTitle}</span>
      <span className="text-[10px] font-semibold text-muted-foreground">Sheet {sheetNo}</span>
    </div>
    <div className="relative bg-white p-3">
      <img src={src} alt={alt} className="w-full rounded-md object-contain" loading="lazy" />
      {showNorth && (
        <div className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/90 border border-neutral-300 flex flex-col items-center justify-center shadow-sm">
          <svg viewBox="0 0 20 20" className="w-4 h-4">
            <polygon points="10,2 14,16 10,12 6,16" className="fill-neutral-900" />
          </svg>
          <span className="text-[7px] font-bold text-neutral-600 -mt-1">N</span>
        </div>
      )}
    </div>
    <div className="flex items-center justify-between px-3 py-2 border-t border-border bg-background/70 backdrop-blur gap-2">
      <span className="text-[10px] font-bold text-foreground truncate">{title}</span>
      <span className="text-[10px] text-muted-foreground whitespace-nowrap">Scale 1:100 approx · {dimensions}</span>
    </div>
  </div>
);

const HouseDesigns = () => {
  // Builder state
  const [bedrooms, setBedrooms] = useState(3);
  const [bathrooms, setBathrooms] = useState(2);
  const [stories, setStories] = useState(1);
  const [sqft, setSqft] = useState([1800]);
  const [character, setCharacter] = useState<Character | null>(null);
  const [shape, setShape] = useState<Shape | null>(null);
  const [features, setFeatures] = useState<string[]>([]);
  const [selected, setSelected] = useState<HouseDesign | null>(null);
  const galleryRef = useRef<HTMLDivElement | null>(null);

  const toggleFeature = (f: string) =>
    setFeatures((prev) => (prev.includes(f) ? prev.filter((x) => x !== f) : [...prev, f]));

  const scoredMatches = useMemo(() => {
    const prefs: DesignPrefs = { bedrooms, bathrooms, stories, sqft: sqft[0], character, shape, features };
    return HOUSE_DESIGNS
      .map((d) => ({ d, pct: scoreDesign(d, prefs), gap: sizeGapOf(d, prefs) }))
      .sort((a, b) => b.pct - a.pct || a.gap - b.gap);
  }, [bedrooms, bathrooms, stories, sqft, character, shape, features]);

  const matches = scoredMatches.map((s) => s.d);
  const topPct = scoredMatches[0]?.pct ?? 0;
  const nearest = scoredMatches[0]
    ? { title: scoredMatches[0].d.title, pct: scoredMatches[0].pct }
    : null;

  // Derived professional specs for the currently opened plan.
  const selectedSpecs = selected ? deriveArchSpecs(selected) : null;
  const selectedMats = selected ? estimateMaterials(selected.sqft) : null;
  const selectedProgram = selected ? roomProgram(selected) : [];

  const handleRequestCustom = () => {
    galleryRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    toast.success("Showing best-matching designs for your requirements", {
      description: `${matches.length} plans ranked by your selections.`,
    });
  };

  const Stepper = ({
    label,
    value,
    onChange,
    icon: Icon,
    min = 1,
    max = 8,
  }: {
    label: string;
    value: number;
    onChange: (n: number) => void;
    icon: React.ElementType;
    min?: number;
    max?: number;
  }) => (
    <div className="flex items-center justify-between bg-secondary/40 rounded-xl p-3 border border-border">
      <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
        <Icon className="w-4 h-4 text-accent" /> {label}
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={() => onChange(Math.max(min, value - 1))}
          className="w-7 h-7 rounded-md bg-background border border-border flex items-center justify-center hover:bg-accent/10"
          aria-label={`decrease ${label}`}
        >
          <Minus className="w-3.5 h-3.5" />
        </button>
        <span className="w-6 text-center font-bold text-foreground">{value}</span>
        <button
          onClick={() => onChange(Math.min(max, value + 1))}
          className="w-7 h-7 rounded-md bg-background border border-border flex items-center justify-center hover:bg-accent/10"
          aria-label={`increase ${label}`}
        >
          <Plus className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24 pb-16">
        {/* Header */}
        <section className="text-center mb-10 px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-accent/10 px-4 py-2 rounded-full text-sm font-semibold mb-4 border border-accent/20"
          >
            <Wand2 className="w-4 h-4 text-accent" /> Start your home design
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-3 font-display"
          >
            House Designs & Floor Plans
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground max-w-2xl mx-auto text-lg"
          >
            Set your rooms, area and style — watch a live architect's concept take shape, then compare it against ready floor plans, each scored to your brief.
          </motion.p>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-[340px_1fr] gap-8">
          {/* LEFT: Concept Builder */}
          <aside className="lg:sticky lg:top-28 self-start">
            <Card className="border-2 border-accent/20">
              <CardContent className="pt-6 space-y-5">
                <div className="flex items-center gap-2 text-sm font-bold text-foreground">
                  <Home className="w-4 h-4 text-accent" /> Home Requirements
                </div>

                <Stepper label="Bedrooms" value={bedrooms} onChange={setBedrooms} icon={Bed} min={1} max={6} />
                <Stepper label="Bathrooms" value={bathrooms} onChange={setBathrooms} icon={Bath} min={1} max={6} />
                <Stepper label="Stories" value={stories} onChange={setStories} icon={Layers} min={1} max={3} />

                <div className="space-y-2 bg-secondary/40 rounded-xl p-3 border border-border">
                  <div className="flex items-center justify-between text-sm font-semibold">
                    <span className="flex items-center gap-2"><Square className="w-4 h-4 text-accent" /> Total Size</span>
                    <span className="font-bold">{sqft[0].toLocaleString("en-IN")} sqft</span>
                  </div>
                  <Slider value={sqft} onValueChange={setSqft} min={400} max={5000} step={100} />
                  <div className="flex justify-between text-[10px] text-muted-foreground">
                    <span>Smaller</span><span>Larger</span>
                  </div>
                </div>

                {/* Character */}
                <div>
                  <div className="text-xs font-bold uppercase tracking-wide text-muted-foreground mb-2 flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" /> Character
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {CHARACTERS.map((c) => (
                      <button
                        key={c}
                        onClick={() => setCharacter(character === c ? null : c)}
                        className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                          character === c
                            ? "bg-accent text-accent-foreground border-accent"
                            : "bg-background text-foreground border-border hover:border-accent/40"
                        }`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Shape */}
                <div>
                  <div className="text-xs font-bold uppercase tracking-wide text-muted-foreground mb-2 flex items-center gap-1">
                    <Compass className="w-3.5 h-3.5" /> Shape
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {SHAPES.map((s) => (
                      <button
                        key={s}
                        onClick={() => setShape(shape === s ? null : s)}
                        className={`px-3 py-2 rounded-lg text-xs font-semibold border transition-all ${
                          shape === s
                            ? "bg-accent text-accent-foreground border-accent"
                            : "bg-background text-foreground border-border hover:border-accent/40"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Features */}
                <div>
                  <div className="text-xs font-bold uppercase tracking-wide text-muted-foreground mb-2">
                    Features
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {FEATURES.map((f) => (
                      <button
                        key={f}
                        onClick={() => toggleFeature(f)}
                        className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                          features.includes(f)
                            ? "bg-accent text-accent-foreground border-accent"
                            : "bg-background text-foreground border-border hover:border-accent/40"
                        }`}
                      >
                        {f}
                      </button>
                    ))}
                  </div>
                </div>

                <Button
                  onClick={handleRequestCustom}
                  className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold h-11"
                >
                  <Wand2 className="w-4 h-4 mr-2" /> Show Matching Designs
                </Button>
              </CardContent>
            </Card>
          </aside>

          {/* RIGHT: Live concept + Gallery */}
          <section ref={galleryRef}>
            <ConceptPreview
              bedrooms={bedrooms}
              bathrooms={bathrooms}
              stories={stories}
              sqft={sqft[0]}
              character={character}
              shape={shape}
              features={features}
              nearest={nearest}
            />

            <div className="flex items-end justify-between mb-5 mt-8">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-foreground">Matching Floor Plans</h2>
                <p className="text-sm text-muted-foreground">
                  Ranked against your brief — closest ready plan is a {topPct}% match.
                </p>
              </div>
              <span className="text-xs text-muted-foreground hidden sm:block">
                {matches.length} designs
              </span>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              {scoredMatches.map(({ d, pct }, i) => {
                const isTop = i === 0;
                return (
                  <motion.div
                    key={d.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Card
                      onClick={() => setSelected(d)}
                      className={`overflow-hidden group hover:shadow-xl transition-all duration-300 h-full flex flex-col cursor-pointer ${
                        isTop ? "border-2 border-accent shadow-md" : "border-border hover:border-accent/40"
                      }`}
                    >
                      <div className="relative aspect-[4/3] bg-secondary overflow-hidden">
                        <img
                          src={d.image}
                          alt={d.title}
                          loading="lazy"
                          width={1024}
                          height={768}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <span className="absolute top-3 left-3 bg-background/90 backdrop-blur px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide">
                          {d.character}
                        </span>
                        <div className="absolute top-3 right-3 flex flex-col items-end gap-1.5">
                          {isTop && (
                            <span className="bg-accent text-accent-foreground px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide flex items-center gap-1">
                              <Sparkles className="w-3 h-3" /> Best Match
                            </span>
                          )}
                          <span className="bg-background/90 backdrop-blur px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wide text-foreground">
                            {pct}% match
                          </span>
                        </div>
                        <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/30 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                          <span className="bg-background text-foreground px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5">
                            <Eye className="w-3.5 h-3.5" /> View Floor Plan
                          </span>
                        </div>
                      </div>
                      <CardContent className="pt-4 flex flex-col flex-1">
                        <h3 className="font-bold text-foreground text-base leading-tight">{d.title}</h3>
                        <p className="text-xs text-muted-foreground mb-2">{d.designer}</p>
                        <div className="mb-3">
                          <div className="flex items-center justify-between text-[10px] font-semibold text-muted-foreground mb-1">
                            <span>Match to your brief</span>
                            <span className="text-foreground">{pct}%</span>
                          </div>
                          <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
                            <div className="h-full rounded-full bg-accent" style={{ width: `${pct}%` }} />
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-1.5 mb-3">
                          <span className="text-[11px] bg-secondary px-2 py-0.5 rounded-full font-semibold">
                            {d.bedrooms} bd
                          </span>
                          <span className="text-[11px] bg-secondary px-2 py-0.5 rounded-full font-semibold">
                            {d.bathrooms} ba
                          </span>
                          <span className="text-[11px] bg-secondary px-2 py-0.5 rounded-full font-semibold">
                            {d.sqft.toLocaleString("en-IN")} ft²
                          </span>
                          <span className="text-[11px] bg-secondary px-2 py-0.5 rounded-full font-semibold">
                            {d.stories === 1 ? "G" : d.stories === 2 ? "G+1" : "G+2"}
                          </span>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={(e) => { e.stopPropagation(); setSelected(d); }}
                          className="mt-auto w-full hover:bg-accent hover:text-accent-foreground hover:border-accent transition-colors"
                        >
                          View Full Plan <ArrowRight className="w-3.5 h-3.5 ml-1" />
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </section>
        </div>
      </main>

      {/* Plan Detail Modal */}
      <Dialog open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent className="max-w-5xl max-h-[92vh] overflow-y-auto">
          {selected && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold text-foreground">{selected.title}</DialogTitle>
                <p className="text-sm text-muted-foreground">{selected.designer} · {selected.dimensions}</p>
              </DialogHeader>

              {/* Stat strip */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 my-4">
                {[
                  { icon: Bed, label: `${selected.bedrooms} Bed` },
                  { icon: Bath, label: `${selected.bathrooms} Bath` },
                  { icon: Square, label: `${selected.sqft.toLocaleString("en-IN")} ft²` },
                  { icon: Layers, label: selected.stories === 1 ? "G Floor" : selected.stories === 2 ? "G+1" : "G+2" },
                  { icon: Ruler, label: selected.dimensions },
                ].map((s, i) => (
                  <div key={i} className="bg-secondary/40 border border-border rounded-lg p-2 flex items-center gap-2">
                    <s.icon className="w-4 h-4 text-accent" />
                    <span className="text-xs font-semibold text-foreground">{s.label}</span>
                  </div>
                ))}
              </div>

              <Tabs defaultValue="floor" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="render">Rendering</TabsTrigger>
                  <TabsTrigger value="floor">Floor Plan</TabsTrigger>
                  <TabsTrigger value="elev">Elevations</TabsTrigger>
                </TabsList>
                <TabsContent value="render" className="mt-4">
                  <DrawingSheet
                    src={selected.image}
                    alt={`${selected.title} rendering`}
                    sheetTitle="Architectural Rendering"
                    sheetNo="A-01"
                    title={selected.title}
                    dimensions={selected.dimensions}
                  />
                </TabsContent>
                <TabsContent value="floor" className="mt-4">
                  <DrawingSheet
                    src={selected.floorPlan}
                    alt={`${selected.title} floor plan`}
                    sheetTitle="Floor Plan"
                    sheetNo="A-02"
                    title={selected.title}
                    dimensions={selected.dimensions}
                    showNorth
                  />
                </TabsContent>
                <TabsContent value="elev" className="mt-4">
                  <DrawingSheet
                    src={selected.elevation}
                    alt={`${selected.title} elevations`}
                    sheetTitle="Elevations — Front · Back · Left · Right"
                    sheetNo="A-03"
                    title={selected.title}
                    dimensions={selected.dimensions}
                  />
                </TabsContent>
              </Tabs>

              <div className="mt-4 space-y-4">
                <div>
                  <p className="text-sm text-foreground/80 leading-relaxed">{selected.description}</p>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {selected.features.map((f) => (
                      <span key={f} className="text-[11px] bg-accent/10 text-accent px-2 py-0.5 rounded-full font-semibold border border-accent/20">
                        {f}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Architectural specifications */}
                {selectedSpecs && (
                  <div className="rounded-xl border border-border bg-secondary/20 p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <Ruler className="w-4 h-4 text-accent" />
                      <h4 className="text-sm font-bold text-foreground">Architectural Specifications</h4>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-3">
                      {[
                        { k: "Built-up area", v: `${selectedSpecs.builtUp.toLocaleString("en-IN")} ft²` },
                        { k: "Carpet area", v: `${selectedSpecs.carpet.toLocaleString("en-IN")} ft²` },
                        { k: "Ground floor", v: `${selectedSpecs.footprint.toLocaleString("en-IN")} ft²` },
                        { k: "Plot size", v: `${selectedSpecs.plotW} × ${selectedSpecs.plotH} ft` },
                        { k: "Ground coverage", v: `${selectedSpecs.groundCoverPct}%` },
                        { k: "FAR", v: selectedSpecs.far },
                        { k: "Setbacks F/R/S", v: `${selectedSpecs.setbacks.front}/${selectedSpecs.setbacks.rear}/${selectedSpecs.setbacks.sides} ft` },
                        { k: "Floor height", v: selectedSpecs.ceiling },
                        { k: "Wall thickness", v: selectedSpecs.walls },
                      ].map((s) => (
                        <div key={s.k}>
                          <p className="text-[10px] uppercase tracking-wider text-muted-foreground">{s.k}</p>
                          <p className="text-sm font-semibold text-foreground">{s.v}</p>
                        </div>
                      ))}
                      <div>
                        <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Facing</p>
                        <p className="text-sm font-semibold text-foreground flex items-center gap-1">
                          <Compass className="w-3.5 h-3.5 text-accent" /> {selectedSpecs.facing}
                          {selectedSpecs.vaastuFriendly && (
                            <span className="text-[9px] font-bold text-accent bg-accent/10 border border-accent/20 px-1.5 py-0.5 rounded-full">Vaastu ✓</span>
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Room program */}
                {selectedProgram.length > 0 && (
                  <div className="rounded-xl border border-border bg-secondary/20 p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <Home className="w-4 h-4 text-accent" />
                      <h4 className="text-sm font-bold text-foreground">Room Program</h4>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedProgram.map((r, i) => (
                        <span key={`${r}-${i}`} className="text-[11px] bg-background border border-border px-2 py-0.5 rounded-full font-medium text-foreground">
                          {r}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Indicative material take-off + quote CTA */}
                {selectedMats && (
                  <div className="rounded-xl border-2 border-accent/20 bg-accent/5 p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <Package className="w-4 h-4 text-accent" />
                      <h4 className="text-sm font-bold text-foreground">
                        Estimated Materials <span className="text-muted-foreground font-normal">· indicative</span>
                      </h4>
                    </div>
                    <div className="grid grid-cols-3 gap-2 mb-3">
                      {[
                        { k: "Cement", v: selectedMats.cementBags.toLocaleString("en-IN"), u: "bags" },
                        { k: "Steel (TMT)", v: selectedMats.steelTons, u: "tons" },
                        { k: "Bricks", v: selectedMats.bricks.toLocaleString("en-IN"), u: "nos" },
                      ].map((m) => (
                        <div key={m.k} className="rounded-lg bg-background border border-border p-2 text-center">
                          <p className="text-lg font-bold text-foreground leading-none">{m.v}</p>
                          <p className="text-[10px] text-muted-foreground mt-1">{m.u}</p>
                          <p className="text-[10px] font-semibold text-foreground mt-0.5">{m.k}</p>
                        </div>
                      ))}
                    </div>
                    <EstimateForm
                      trigger={
                        <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold h-11">
                          Get Exact Material Quote for this Plan <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                      }
                    />
                  </div>
                )}

                <p className="text-[10px] leading-relaxed text-muted-foreground">
                  Specifications and quantities are indicative, derived from the stated built-up area and typical
                  Indian residential norms. Final drawings, structural design and exact material take-off are
                  prepared by a licensed architect / engineer.
                </p>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
};

export default HouseDesigns;
