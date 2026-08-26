export interface Blog {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string; // HTML string
  category: "cement" | "steel" | "construction-tips" | "guides";
  readTime: number; // minutes
  publishedAt: string;
  author: string;
  coverImage?: string;
  tags: string[];
}

export const blogs: Blog[] = [
  {
    id: "blog-1",
    slug: "opc-vs-ppc-cement-which-is-better",
    title: "OPC vs PPC Cement — Which One Should You Use?",
    excerpt: "Confused between OPC and PPC cement? This guide explains the key differences, where each type works best, and how to choose the right cement for your construction project.",
    category: "cement",
    readTime: 5,
    publishedAt: "2026-06-10",
    author: "Nirman Team",
    tags: ["cement", "OPC", "PPC", "construction basics"],
    content: `
      <h2>What is OPC Cement?</h2>
      <p>OPC stands for <strong>Ordinary Portland Cement</strong>. It is the most basic and widely used type of cement in construction. OPC comes in three grades:</p>
      <ul>
        <li><strong>OPC 33 Grade</strong> – Low strength, used for general plastering</li>
        <li><strong>OPC 43 Grade</strong> – Medium strength, used for masonry and general construction</li>
        <li><strong>OPC 53 Grade</strong> – Highest strength, used for RCC (columns, beams, slabs, foundations)</li>
      </ul>
      <p>OPC gains strength very quickly — it reaches about 70% of its final strength within 7 days. This makes it ideal when you need fast formwork removal.</p>

      <h2>What is PPC Cement?</h2>
      <p>PPC stands for <strong>Portland Pozzolana Cement</strong>. It is made by mixing OPC clinker with fly ash (15–35%). PPC is slower to gain strength initially but is more durable long-term.</p>
      <p>Key benefits of PPC:</p>
      <ul>
        <li>Better resistance to chemicals, salts, and sulphates</li>
        <li>Less heat generation during hydration (reduces cracking)</li>
        <li>Better workability — easier to apply for plastering</li>
        <li>More eco-friendly (uses fly ash waste)</li>
        <li>Slightly cheaper than OPC</li>
      </ul>

      <h2>Which Should You Use?</h2>
      <table>
        <thead><tr><th>Use Case</th><th>Recommended</th></tr></thead>
        <tbody>
          <tr><td>Foundations, columns, beams, slabs (RCC)</td><td>OPC 53</td></tr>
          <tr><td>Interior plastering</td><td>PPC</td></tr>
          <tr><td>Exterior plastering</td><td>PPC or OPC 43</td></tr>
          <tr><td>Waterproofing areas (bathrooms, roofs)</td><td>PPC</td></tr>
          <tr><td>Brick masonry and block work</td><td>PPC</td></tr>
          <tr><td>Roads and pavements</td><td>OPC 53</td></tr>
        </tbody>
      </table>

      <h2>Our Recommendation</h2>
      <p>For a typical house construction in Lucknow:</p>
      <ul>
        <li>Use <strong>UltraTech OPC 53</strong> for all structural RCC work — foundation, columns, beams, roof slab</li>
        <li>Use <strong>ACC Gold or Bangur PPC</strong> for plastering, brickwork, and external finishing</li>
      </ul>
      <p>This combination gives you the best strength and durability at an optimal cost.</p>
    `,
  },
  {
    id: "blog-2",
    slug: "how-much-cement-do-i-need-to-build-a-house",
    title: "How Much Cement Do You Need to Build a House? (With Calculator)",
    excerpt: "Planning to build a 1000 sq ft or 1500 sq ft home? Here's a simple breakdown of how many cement bags you'll need for each stage of construction — foundation, walls, plastering, and more.",
    category: "guides",
    readTime: 7,
    publishedAt: "2026-06-08",
    author: "Nirman Team",
    tags: ["cement", "quantity estimation", "house construction", "budget planning"],
    content: `
      <h2>Cement Consumption at Each Stage of Construction</h2>
      <p>Many homeowners ask: "How many bags of cement do I need to build my house?" The answer depends on the size, design, and quality of work. Here's a practical breakdown for a standard 1000 sq ft G+1 house:</p>

      <h2>Stage-wise Cement Requirements (1000 sq ft house)</h2>

      <h3>1. Foundation & Basement (PCC + RCC)</h3>
      <p>This includes Plain Cement Concrete (PCC) at the base and Reinforced Cement Concrete (RCC) for footings.</p>
      <p><strong>Approx. cement needed: 150–200 bags</strong></p>

      <h3>2. Columns & Beams (RCC)</h3>
      <p>Vertical columns and horizontal beams form the skeleton of the building. Use OPC 53 grade for maximum strength.</p>
      <p><strong>Approx. cement needed: 100–130 bags</strong></p>

      <h3>3. Roof Slab (RCC)</h3>
      <p>A 1000 sq ft slab of 4.5 inch thickness requires significant cement. Use M20 concrete (1:1.5:3 ratio).</p>
      <p><strong>Approx. cement needed: 200–250 bags</strong></p>

      <h3>4. Brick/Block Masonry</h3>
      <p>Cement mortar for laying bricks in walls. 1:6 ratio mortar is commonly used.</p>
      <p><strong>Approx. cement needed: 80–100 bags</strong></p>

      <h3>5. Plastering (Internal + External)</h3>
      <p>Internal walls typically use 1:4 or 1:6 mortar, external walls use 1:4.</p>
      <p><strong>Approx. cement needed: 150–200 bags</strong></p>

      <h3>6. Flooring (Tiles + Waterproofing)</h3>
      <p>Tile fixing mortar, waterproofing membrane, and levelling work.</p>
      <p><strong>Approx. cement needed: 50–80 bags</strong></p>

      <h2>Total Cement for 1000 sq ft House</h2>
      <p><strong>730–960 bags</strong> (roughly 800 bags as a practical estimate)</p>
      <p>At ₹360–400 per bag, total cement cost = approximately <strong>₹2.88 to ₹3.84 lakhs</strong></p>

      <h2>For a 1500 sq ft House</h2>
      <p>Multiply by 1.5 — you'll need approximately <strong>1100–1400 bags</strong></p>

      <h2>Pro Tips</h2>
      <ul>
        <li>Always buy 5–10% extra to account for wastage</li>
        <li>Store cement in a dry, elevated place — never on bare ground</li>
        <li>Use OPC 53 for all RCC structural work and PPC for plastering</li>
        <li>Don't mix cement from different batches or brands in the same pour</li>
      </ul>

      <p>Use our <a href="/calculator">Construction Cost Calculator</a> to get a personalized estimate for your project.</p>
    `,
  },
  {
    id: "blog-3",
    slug: "fe500-vs-fe550-tmt-bars-difference",
    title: "Fe500 vs Fe550D TMT Bars — What's the Difference?",
    excerpt: "When buying steel for construction, you'll see grades like Fe415, Fe500, Fe550D. This guide explains what these numbers mean and which grade is right for your home.",
    category: "steel",
    readTime: 5,
    publishedAt: "2026-06-05",
    author: "Nirman Team",
    tags: ["steel", "TMT bars", "Fe500", "Fe550D", "construction"],
    content: `
      <h2>What Do the Numbers Mean?</h2>
      <p>The "Fe" stands for iron (Ferrum in Latin), and the number represents the <strong>minimum yield strength</strong> of the steel in Megapascals (MPa).</p>
      <ul>
        <li><strong>Fe415</strong> — yields at 415 MPa (older standard, less common now)</li>
        <li><strong>Fe500</strong> — yields at 500 MPa (most widely used)</li>
        <li><strong>Fe550D</strong> — yields at 550 MPa, with enhanced ductility ("D")</li>
        <li><strong>Fe600</strong> — highest grade, used in bridges and heavy industrial structures</li>
      </ul>

      <h2>What is TMT?</h2>
      <p>TMT stands for <strong>Thermo-Mechanically Treated</strong>. The bars are passed through a water cooling system immediately after rolling, creating a hard outer layer (martensite) and a tough inner core (pearlite/bainite). This makes TMT bars both strong AND flexible — critical for earthquake resistance.</p>

      <h2>Fe500 vs Fe550D — Key Comparison</h2>
      <table>
        <thead><tr><th>Property</th><th>Fe500</th><th>Fe550D</th></tr></thead>
        <tbody>
          <tr><td>Yield Strength</td><td>500 MPa</td><td>550 MPa</td></tr>
          <tr><td>Tensile Strength</td><td>545 MPa</td><td>600 MPa</td></tr>
          <tr><td>Elongation (Ductility)</td><td>12%</td><td>16% (higher = better)</td></tr>
          <tr><td>Earthquake Resistance</td><td>Good</td><td>Excellent</td></tr>
          <tr><td>Cost</td><td>Lower</td><td>Slightly higher</td></tr>
          <tr><td>Best For</td><td>Standard residential</td><td>Multi-storey, seismic zones</td></tr>
        </tbody>
      </table>

      <h2>Which Grade for Lucknow Construction?</h2>
      <p>Lucknow falls in <strong>Seismic Zone III</strong> — a moderate earthquake risk zone. Our strong recommendation:</p>
      <ul>
        <li>Use <strong>Fe550D</strong> for all columns, beams, and foundations in multi-storey buildings (G+2 and above)</li>
        <li>Use <strong>Fe500</strong> for single-storey and double-storey residential construction — it's the most commonly used and cost-effective grade in Lucknow</li>
      </ul>
      <p>The "D" in Fe550D specifically indicates enhanced ductility — meaning the steel bends before it breaks, giving the structure time to withstand seismic shocks without sudden collapse.</p>

      <h2>Common Bar Diameters & Uses</h2>
      <table>
        <thead><tr><th>Diameter</th><th>Common Use</th></tr></thead>
        <tbody>
          <tr><td>8mm</td><td>Stirrups, distribution bars in slabs</td></tr>
          <tr><td>10mm</td><td>Slab main bars, mild loading</td></tr>
          <tr><td>12mm</td><td>Beams, lintels, general use</td></tr>
          <tr><td>16mm</td><td>Columns, heavy beams</td></tr>
          <tr><td>20mm</td><td>Heavy columns, industrial structures</td></tr>
          <tr><td>25mm–32mm</td><td>Commercial and industrial RCC</td></tr>
        </tbody>
      </table>
    `,
  },
  {
    id: "blog-4",
    slug: "how-to-store-cement-properly",
    title: "5 Rules for Storing Cement Properly — Avoid Wastage",
    excerpt: "Improper cement storage can make bags go bad within days. Follow these 5 simple rules to ensure your cement stays fresh and strong throughout your construction project.",
    category: "construction-tips",
    readTime: 3,
    publishedAt: "2026-06-02",
    author: "Nirman Team",
    tags: ["cement", "storage", "tips", "wastage prevention"],
    content: `
      <p>Many homebuilders lose thousands of rupees every year because cement bags go bad before use. Cement is highly sensitive to moisture — even the air's humidity can start the hardening process, ruining the entire bag.</p>

      <h2>Rule 1 — Never Store on Bare Ground</h2>
      <p>Always place cement bags on wooden planks or a raised platform, at least 15–20 cm above the floor. Ground moisture travels upward and destroys cement bags from the bottom. Use pallets or wooden battens arranged 10–15 cm apart.</p>

      <h2>Rule 2 — Keep Away from Walls</h2>
      <p>Leave at least 30 cm gap between cement bags and the walls. Walls absorb and release moisture — bags touching walls absorb this moisture and become lumpy.</p>

      <h2>Rule 3 — Stack Maximum 10 Bags High</h2>
      <p>Never stack more than 10 bags in a single column. Excessive weight at the bottom compresses the lower bags, which can cause pre-hydration and reduce strength. Rotate stock so older bags are used first (FIFO — First In, First Out).</p>

      <h2>Rule 4 — Cover with Waterproof Sheets</h2>
      <p>Always cover cement bags with waterproof polythene or tarpaulin sheets — top AND sides. Even if you store it indoors, humidity in the air can damage cement over time.</p>

      <h2>Rule 5 — Use Within 3 Months</h2>
      <p>Fresh cement bags must be used within 90 days of manufacture. After that, the strength drops:</p>
      <ul>
        <li>After 3 months: strength reduces by 20–30%</li>
        <li>After 6 months: strength reduces by 30–40%</li>
        <li>After 1 year: mostly unusable for structural work</li>
      </ul>
      <p>Always check the <strong>date of manufacture</strong> printed on the bag before purchasing. Don't accept bags older than 2 months.</p>

      <h2>Quick Test: Is Your Cement Still Good?</h2>
      <p>Take a pinch of cement and rub between your fingers. <strong>Good cement</strong> feels smooth and cool. If it feels rough, lumpy, or warm — it has already started hydrating and should not be used for structural work.</p>
    `,
  },
  {
    id: "blog-5",
    slug: "construction-cost-per-sqft-lucknow-2026",
    title: "Construction Cost Per Sq Ft in Lucknow (2026 Guide)",
    excerpt: "Planning to build a house in Lucknow? Here's the complete 2026 breakdown of construction costs per square foot — cement and steel prices, labour rates, and total budget estimates for Lucknow, Uttar Pradesh.",
    category: "guides",
    readTime: 8,
    publishedAt: "2026-05-28",
    author: "Nirman Team",
    tags: ["construction cost", "Lucknow", "Uttar Pradesh", "budget", "house construction", "2026"],
    content: `
      <h2>Overview</h2>
      <p>Building a house in Lucknow in 2026 typically costs between <strong>₹1,700 to ₹2,600 per square foot</strong> depending on construction quality, locality, and design. Areas like Jankipuram, Gomti Nagar, and Indira Nagar see slightly higher labour and transport costs than the outskirts. Here's a complete breakdown for the Lucknow market.</p>

      <h2>Cost Categories</h2>

      <h3>1. Material Costs (approx. 55–60% of total)</h3>
      <table>
        <thead><tr><th>Material</th><th>Rate in Lucknow</th><th>Share of Cost</th></tr></thead>
        <tbody>
          <tr><td>Cement (UltraTech, ACC, Bangur)</td><td>₹340–390/bag</td><td>12–15%</td></tr>
          <tr><td>Steel — RHL TMT bars</td><td>₹58,000–62,000/ton</td><td>18–22%</td></tr>
          <tr><td>Steel — Sigma TMT bars</td><td>₹60,000–65,000/ton</td><td>18–22%</td></tr>
          <tr><td>Sand & Aggregate</td><td>₹1,600–1,900/ton</td><td>5–7%</td></tr>
          <tr><td>Bricks / Blocks</td><td>₹5,000–6,500 per 500 pcs</td><td>6–8%</td></tr>
          <tr><td>Tiles & Flooring</td><td>₹35–140/sq ft</td><td>5–8%</td></tr>
          <tr><td>Doors & Windows</td><td>₹7,500–22,000/unit</td><td>5–8%</td></tr>
        </tbody>
      </table>

      <h3>2. Labour Costs in Lucknow (approx. 30–35% of total)</h3>
      <table>
        <thead><tr><th>Work Type</th><th>Labour Rate</th></tr></thead>
        <tbody>
          <tr><td>Mason (Raj Mistri)</td><td>₹650–950/day</td></tr>
          <tr><td>Helper</td><td>₹400–550/day</td></tr>
          <tr><td>Carpenter</td><td>₹750–1,100/day</td></tr>
          <tr><td>Electrician</td><td>₹650–950/day</td></tr>
          <tr><td>Plumber</td><td>₹650–850/day</td></tr>
          <tr><td>Painter</td><td>₹550–850/day</td></tr>
        </tbody>
      </table>

      <h3>3. Design & Approval Costs (5–10%)</h3>
      <ul>
        <li>Architect fee: 2–5% of construction cost</li>
        <li>Structural engineer: ₹12,000–35,000 (one-time)</li>
        <li>Lucknow Development Authority (LDA) map approval and plan sanction fees vary by zone and plot size</li>
      </ul>

      <h2>Total Estimated Budget for Lucknow</h2>
      <table>
        <thead><tr><th>House Size</th><th>Economy</th><th>Standard</th><th>Premium</th></tr></thead>
        <tbody>
          <tr><td>800 sq ft</td><td>₹13.6L</td><td>₹17L</td><td>₹20.8L</td></tr>
          <tr><td>1000 sq ft</td><td>₹17L</td><td>₹21.25L</td><td>₹26L</td></tr>
          <tr><td>1200 sq ft</td><td>₹20.4L</td><td>₹25.5L</td><td>₹31.2L</td></tr>
          <tr><td>1500 sq ft</td><td>₹25.5L</td><td>₹31.9L</td><td>₹39L</td></tr>
        </tbody>
      </table>

      <p><em>Note: These are 2026 estimates for the Lucknow market. Actual costs vary based on design complexity, site access, and locality.</em></p>

      <h2>Tips to Reduce Construction Cost Without Compromising Quality</h2>
      <ul>
        <li>Buy cement and steel in bulk from a local Lucknow supplier — negotiate for bulk discounts and doorstep delivery</li>
        <li>Don't compromise on structural materials (cement grade, steel grade) — save on finishes instead</li>
        <li>Plan construction outside peak wedding/festival season when labour rates in Lucknow tend to rise</li>
        <li>Use our <a href="/calculator">free Construction Calculator</a> to estimate material quantities accurately before buying</li>
      </ul>
    `,
  },
  {
    id: "blog-6",
    slug: "tmt-bar-weight-chart-all-sizes",
    title: "TMT Bar Weight Chart — 8mm to 32mm (All Sizes)",
    excerpt: "Quick reference chart for TMT bar weight per metre and per piece. Use this to calculate steel requirements and cost for your construction project.",
    category: "steel",
    readTime: 3,
    publishedAt: "2026-05-20",
    author: "Nirman Team",
    tags: ["steel", "TMT bars", "weight chart", "reference"],
    content: `
      <h2>TMT Bar Weight Per Metre</h2>
      <p>The weight of a TMT bar per metre can be calculated using this formula:</p>
      <p><strong>Weight (kg/m) = D² / 162</strong> — where D is diameter in mm</p>

      <h2>Standard TMT Bar Weight Chart</h2>
      <table>
        <thead>
          <tr>
            <th>Diameter</th>
            <th>Weight per metre (kg)</th>
            <th>Weight per 12m piece (kg)</th>
            <th>Pieces per ton</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>8mm</td><td>0.395 kg</td><td>4.74 kg</td><td>211 pcs</td></tr>
          <tr><td>10mm</td><td>0.617 kg</td><td>7.40 kg</td><td>135 pcs</td></tr>
          <tr><td>12mm</td><td>0.888 kg</td><td>10.66 kg</td><td>94 pcs</td></tr>
          <tr><td>16mm</td><td>1.580 kg</td><td>18.96 kg</td><td>53 pcs</td></tr>
          <tr><td>20mm</td><td>2.470 kg</td><td>29.64 kg</td><td>34 pcs</td></tr>
          <tr><td>25mm</td><td>3.858 kg</td><td>46.30 kg</td><td>22 pcs</td></tr>
          <tr><td>32mm</td><td>6.313 kg</td><td>75.76 kg</td><td>13 pcs</td></tr>
        </tbody>
      </table>
      <p><em>Note: Standard TMT bars come in 12-metre lengths. Weight may vary slightly by ±3% due to manufacturing tolerances.</em></p>

      <h2>How to Use This Chart</h2>
      <p><strong>Example:</strong> You need 50 pieces of 12mm TMT bars.</p>
      <ul>
        <li>Each 12m piece weighs 10.66 kg</li>
        <li>50 pieces × 10.66 = <strong>533 kg = 0.533 tons</strong></li>
        <li>At ₹62,000/ton → Cost = <strong>₹33,000</strong></li>
      </ul>

      <h2>Steel Requirement for Typical House Construction</h2>
      <table>
        <thead><tr><th>House Size</th><th>Steel Required</th><th>Approx. Cost</th></tr></thead>
        <tbody>
          <tr><td>600 sq ft (G+0)</td><td>2.5–3 tons</td><td>₹1.55–1.86L</td></tr>
          <tr><td>1000 sq ft (G+0)</td><td>4–5 tons</td><td>₹2.48–3.1L</td></tr>
          <tr><td>1000 sq ft (G+1)</td><td>7–9 tons</td><td>₹4.34–5.58L</td></tr>
          <tr><td>1500 sq ft (G+1)</td><td>10–13 tons</td><td>₹6.2–8.06L</td></tr>
        </tbody>
      </table>

      <p>Use our <a href="/calculator">Steel Calculator</a> for a precise estimate based on your house dimensions.</p>
    `,
  },
{
    id: "blog-7",
    slug: "pre-construction-preparation-checklist-customers",
    title: "Pre-Construction Checklist: What Customers Should Prepare Before Work Begins",
    excerpt: "Planning to start construction? Here's what customers should prepare in advance — from documents to material storage — so your schedule and material supply don't get disrupted, especially during Lucknow's rainy season.",
    category: "construction-tips",
    readTime: 6,
    publishedAt: "2026-07-25",
    author: "Nirman Team",
    tags: ["construction tips", "site preparation", "monsoon construction", "material planning"],
    content: `
      <h2>Why Pre-Construction Preparation Matters</h2>
      <p>Most construction delays don't happen because of the contractor — they happen because of gaps in preparation before the work even starts. A missing approval, a late material order, or an unprotected site during the rains can quietly add weeks to your project.</p>
      <p>Lucknow is currently in its monsoon season, with frequent rain and high humidity. This is exactly the kind of weather that exposes planning gaps — cement bags left uncovered, waterlogged excavation pits, or steel starting to rust in open storage. Here's what customers should prepare in advance.</p>
      <h2>1. Finalize Design and Material Specifications</h2>
      <p>Changing your mind mid-construction — a different tile, a shifted wall, an upgraded cement grade — means re-ordering material, idle labor, and possible rework.</p>
      <ul>
        <li>Lock in the floor plan and elevation design before the first foundation stone is laid</li>
        <li>Finalize a material specification sheet — cement type (OPC or PPC), steel grade, brick type, tile and paint brand</li>
        <li>Keep a small contingency budget for minor changes, but avoid structural changes once work starts</li>
      </ul>
      <h2>2. Complete Legal and Documentation Work Early</h2>
      <p>Nothing stalls a project faster than a stop-work notice. Before construction begins, keep the following ready:</p>
      <ul>
        <li>Approved building plan / map sanction from the local development authority (LDA in Lucknow)</li>
        <li>Land ownership documents and mutation papers</li>
        <li>NOC from relevant departments if the plot is near a road, park, or utility line</li>
        <li>Structural stability certificate for larger buildings, if applicable</li>
      </ul>
      <p>Start this paperwork at least 4–6 weeks before the planned start date, since municipal approvals rarely move as fast as expected.</p>
      <h2>3. Plan Material Ordering Around Lead Times</h2>
      <p>Cement, steel, sand, and bricks all have different supplier lead times. Ordering everything "just in time" leaves no buffer if a supplier is delayed — which is common during monsoon when transport and quarrying slow down.</p>
      <ul>
        <li>Order cement and steel in phases matching your construction stages, not all at once</li>
        <li>Confirm sand and aggregate availability in advance, since river sand mining is often restricted during the rains</li>
        <li>Keep a buffer stock of 5–7 days' critical material during monsoon months</li>
      </ul>
      <h2>4. Prepare the Site for Monsoon Conditions</h2>
      <p>Lucknow's current weather — frequent rain, high humidity, and warm temperatures — makes site readiness critical. An unprepared site can lose several working days to waterlogging alone.</p>
      <table>
        <thead><tr><th>Preparation</th><th>Why It Matters</th></tr></thead>
        <tbody>
          <tr><td>Site drainage / temporary channels</td><td>Prevents water pooling around foundation and excavation pits</td></tr>
          <tr><td>Covered, elevated cement storage</td><td>Keeps bags dry and off the ground on wooden pallets</td></tr>
          <tr><td>Covered steel storage</td><td>Prevents surface rusting that weakens bonding with concrete</td></tr>
          <tr><td>All-weather approach road</td><td>Keeps deliveries moving even after rain</td></tr>
          <tr><td>Adjusted curing schedule</td><td>Accounts for high ambient humidity during monsoon</td></tr>
        </tbody>
      </table>
      <h2>5. Set Up Water and Power Supply in Advance</h2>
      <p>Construction needs a dependable water source for mixing and curing, and continuous power for tools and pumps — especially for de-watering a flooded excavation pit during monsoon.</p>
      <ul>
        <li>Arrange a borewell or water connection before the start date</li>
        <li>Set up a temporary electricity connection with a backup generator for storm-related power cuts</li>
      </ul>
      <h2>6. Fix a Realistic Payment and Delivery Schedule</h2>
      <p>Material delivery is tied to payment milestones. A delayed payment means suppliers hold back the next batch, stalling the schedule even if the site is ready.</p>
      <ul>
        <li>Agree on milestone-based payments tied to construction stages — foundation, plinth, superstructure, roofing, finishing</li>
        <li>Keep funds ready in advance for each stage so there's no gap between material needed and material paid for</li>
      </ul>
      <h2>7. Coordinate with Neighbors and Local Authorities</h2>
      <p>In dense urban pockets of Lucknow, shared walls, truck access, or noise timing rules can cause disputes that pause work.</p>
      <ul>
        <li>Inform immediate neighbors ahead of time</li>
        <li>Confirm truck access timings allowed by the local ward</li>
        <li>Resolve boundary questions before excavation starts, not after</li>
      </ul>
      <h2>Our Recommendation</h2>
      <p>For customers building in Lucknow right now, the two things that matter most are drainage and covered storage. Sort these out before the first rain — not after the first flooded pit — and build a 10–15% time buffer into your schedule so a few rainy days don't throw off the whole project.</p>
    `,
  },
  {
    id: "blog-8",
    slug: "concrete-grades-explained-m15-m20-m25",
    title: "Concrete Grades Explained: M15, M20, M25 & Where to Use Each",
    excerpt: "M20, M25, 1:1.5:3 — what do these concrete grades actually mean, and which one should you use for your slab, columns, and foundation? Here's a simple breakdown for homebuilders.",
    category: "guides",
    readTime: 6,
    publishedAt: "2026-08-24",
    author: "Nirman Team",
    tags: ["concrete", "grades", "M20", "M25", "mix ratio", "RCC"],
    content: `
      <h2>What Does the "M" and the Number Mean?</h2>
      <p>In concrete grades like M20 or M25, the <strong>"M" stands for Mix</strong> and the number is the <strong>characteristic compressive strength in N/mm² (MPa) after 28 days</strong> of curing. So M20 concrete is designed to safely carry a load of 20 N/mm² once fully cured.</p>
      <p>The higher the number, the stronger — and more cement-rich — the concrete.</p>

      <h2>Nominal Mix vs Design Mix</h2>
      <ul>
        <li><strong>Nominal mix</strong> — fixed volume ratios (cement : sand : aggregate) used for small residential work up to M20. Simple, no lab testing needed.</li>
        <li><strong>Design mix</strong> — proportions calculated by a structural engineer based on material testing. Mandatory for M25 and above, and for any large or multi-storey structure.</li>
      </ul>

      <h2>Common Concrete Grades & Their Uses</h2>
      <table>
        <thead><tr><th>Grade</th><th>Nominal Mix (C:S:A)</th><th>Where to Use</th></tr></thead>
        <tbody>
          <tr><td>M7.5</td><td>1:4:8</td><td>Levelling course, non-structural fill</td></tr>
          <tr><td>M10</td><td>1:3:6</td><td>PCC bedding under footings and floors</td></tr>
          <tr><td>M15</td><td>1:2:4</td><td>Flooring base, small pathways, light work</td></tr>
          <tr><td>M20</td><td>1:1.5:3</td><td>Slabs, beams, columns of small homes (G+0/G+1)</td></tr>
          <tr><td>M25</td><td>Design mix</td><td>RCC columns, beams, slabs of G+1 to G+3 homes</td></tr>
          <tr><td>M30+</td><td>Design mix</td><td>High-rise, commercial, heavy structures</td></tr>
        </tbody>
      </table>

      <h2>Which Grade for a Typical House?</h2>
      <ul>
        <li><strong>PCC (below footings, floor base):</strong> M10</li>
        <li><strong>Foundation footings, columns, beams, roof slab:</strong> M20 for a simple ground-floor home; M25 for G+1 and above</li>
        <li><strong>Boundary walls, sit-outs, non-load-bearing work:</strong> M15</li>
      </ul>
      <p>In Lucknow's Seismic Zone III, most engineers now specify <strong>M25</strong> for the structural frame of any home above ground floor for the extra safety margin.</p>

      <h2>Practical Tips</h2>
      <ul>
        <li>Never guess the mix on site — get a written mix specification from your engineer</li>
        <li>Use OPC 53 grade cement for M20 and above structural work</li>
        <li>Maintain the correct water-cement ratio (around 0.45–0.5) — extra water weakens concrete drastically</li>
        <li>For M25 and above, ready-mix concrete (RMC) gives more consistent quality than hand-mixing</li>
      </ul>
      <p>Use our <a href="/calculator">Construction Cost Calculator</a> to estimate cement, sand, and aggregate for each grade.</p>
    `,
  },
  {
    id: "blog-9",
    slug: "how-to-check-cement-quality-at-site",
    title: "How to Check Cement Quality at the Construction Site",
    excerpt: "You don't need a lab to spot bad cement. These 6 quick field tests — color, float, temperature, and more — help you reject damaged bags before they weaken your structure.",
    category: "cement",
    readTime: 5,
    publishedAt: "2026-08-20",
    author: "Nirman Team",
    tags: ["cement", "quality check", "field test", "construction tips"],
    content: `
      <h2>Why On-Site Testing Matters</h2>
      <p>Cement is the one material you can't afford to get wrong — a bad batch silently weakens every column and slab it goes into. Bags can be damaged by moisture, age, or poor storage long before they reach your site. These simple field tests take minutes and need no equipment.</p>

      <h2>1. Check the Manufacturing Date</h2>
      <p>Cement loses strength with age. Reject any bag older than <strong>2 months</strong> from the date of manufacture printed on it. Beyond 3 months, strength can drop 20–30%.</p>

      <h2>2. Colour Test</h2>
      <p>Good cement has a <strong>uniform greenish-grey colour</strong>. A patchy, brownish, or very light shade suggests adulteration or poor quality.</p>

      <h2>3. Feel Test</h2>
      <p>Rub a pinch of cement between your fingers. It should feel <strong>smooth and cool</strong>, not gritty or warm. A warm feeling means the cement has begun hydrating inside the bag.</p>

      <h2>4. Lump Test</h2>
      <p>Squeeze a handful. Good cement flows freely and forms no hard lumps. <strong>Hard lumps that don't crush easily</strong> mean the bag has absorbed moisture and should be rejected for structural work.</p>

      <h2>5. Float Test</h2>
      <p>Throw a small quantity of cement into a bucket of water. Good, fresh cement particles should <strong>float briefly before sinking</strong>. If it sinks immediately in a clumpy mass, it has already partially set.</p>

      <h2>6. Setting Test (overnight)</h2>
      <p>Make a stiff paste of cement and water, form it into a small cake on a glass plate, and place it in water. After 24 hours it should <strong>set hard without cracking or disintegrating</strong>.</p>

      <h2>Quick Reference</h2>
      <table>
        <thead><tr><th>Test</th><th>Good Cement</th><th>Reject If</th></tr></thead>
        <tbody>
          <tr><td>Date</td><td>Under 2 months old</td><td>Older than 3 months</td></tr>
          <tr><td>Colour</td><td>Uniform greenish-grey</td><td>Patchy or brownish</td></tr>
          <tr><td>Feel</td><td>Smooth, cool</td><td>Gritty or warm</td></tr>
          <tr><td>Lumps</td><td>None / crush easily</td><td>Hard lumps present</td></tr>
          <tr><td>Float</td><td>Floats then sinks</td><td>Sinks instantly, clumps</td></tr>
        </tbody>
      </table>

      <h2>Our Recommendation</h2>
      <p>Always buy branded cement (UltraTech, ACC, Bangur, MP Birla) from a trusted supplier with proper storage, and inspect every delivery on arrival. <a href="/products">Browse verified cement brands</a> delivered fresh across Lucknow.</p>
    `,
  },
  {
    id: "blog-10",
    slug: "concrete-curing-why-7-days-isnt-enough",
    title: "Concrete Curing: Why 7 Days Isn't Enough",
    excerpt: "Skipping proper curing is the most common — and most expensive — mistake in home construction. Here's how long to cure, why it matters, and how to do it right in Lucknow's climate.",
    category: "construction-tips",
    readTime: 5,
    publishedAt: "2026-08-16",
    author: "Nirman Team",
    tags: ["curing", "concrete", "RCC", "construction tips", "strength"],
    content: `
      <h2>What Is Curing?</h2>
      <p>Curing means keeping fresh concrete <strong>moist and at the right temperature</strong> so the cement can fully hydrate and gain strength. Concrete doesn't "dry" to become strong — it chemically reacts with water. Take that water away too early and the reaction stops.</p>

      <h2>Why 7 Days Isn't Enough</h2>
      <p>Concrete reaches only about <strong>65–70% of its strength in the first 7 days</strong>. The remaining strength develops slowly over the next three weeks. Stopping curing at day 7 can permanently reduce final strength by 20–40% and cause surface cracks.</p>
      <table>
        <thead><tr><th>Curing Age</th><th>Approx. Strength Gained</th></tr></thead>
        <tbody>
          <tr><td>3 days</td><td>~40%</td></tr>
          <tr><td>7 days</td><td>~65%</td></tr>
          <tr><td>14 days</td><td>~90%</td></tr>
          <tr><td>28 days</td><td>~99% (full design strength)</td></tr>
        </tbody>
      </table>

      <h2>Minimum Curing Periods</h2>
      <table>
        <thead><tr><th>Element</th><th>Minimum Curing</th></tr></thead>
        <tbody>
          <tr><td>Slabs, beams, columns (RCC)</td><td>14 days (21 preferred)</td></tr>
          <tr><td>Plastering</td><td>7–10 days</td></tr>
          <tr><td>Brick masonry</td><td>7 days</td></tr>
          <tr><td>PCC / flooring</td><td>7 days</td></tr>
        </tbody>
      </table>

      <h2>Curing Methods</h2>
      <ul>
        <li><strong>Ponding</strong> — build small earth bunds on slabs and keep them filled with water. Best for roof slabs.</li>
        <li><strong>Wet covering</strong> — cover with wet gunny bags, hessian cloth, or straw and keep them damp.</li>
        <li><strong>Sprinkling</strong> — spray water on vertical surfaces (columns, walls) several times a day.</li>
        <li><strong>Curing compounds</strong> — spray-on membranes that seal moisture in when water is scarce.</li>
      </ul>

      <h2>Curing in Lucknow's Climate</h2>
      <ul>
        <li><strong>Summer (April–June):</strong> extreme heat evaporates water fast — cure more frequently, ideally covered, and avoid concreting in peak afternoon heat.</li>
        <li><strong>Monsoon (July–Sept):</strong> humidity helps, but don't rely on rain alone — it's irregular. Protect fresh concrete from heavy downpour that can wash out the surface.</li>
        <li><strong>Winter:</strong> hydration slows in cold weather, so extend curing by a few extra days.</li>
      </ul>

      <h2>Bottom Line</h2>
      <p>Cure structural concrete for a <strong>minimum of 14 days</strong>, 21 if you can. It costs almost nothing but water and discipline — and it's the cheapest strength you'll ever buy.</p>
    `,
  },
  {
    id: "blog-11",
    slug: "river-sand-vs-m-sand-which-is-better",
    title: "River Sand vs M-Sand: Which Is Better for Your Home?",
    excerpt: "River sand is getting scarce and expensive, and M-Sand is now everywhere. But is manufactured sand as good for your concrete and plaster? Here's an honest comparison.",
    category: "construction-tips",
    readTime: 6,
    publishedAt: "2026-08-12",
    author: "Nirman Team",
    tags: ["sand", "M-Sand", "river sand", "concrete", "plastering"],
    content: `
      <h2>What Are They?</h2>
      <ul>
        <li><strong>River sand</strong> — naturally formed sand collected from riverbeds. Smooth, rounded grains.</li>
        <li><strong>M-Sand (Manufactured Sand)</strong> — made by crushing hard granite rock into fine particles. Angular grains, produced in a factory.</li>
      </ul>
      <p>With river sand mining increasingly restricted (especially during monsoon), M-Sand has become the mainstream choice across Uttar Pradesh.</p>

      <h2>Side-by-Side Comparison</h2>
      <table>
        <thead><tr><th>Property</th><th>River Sand</th><th>M-Sand</th></tr></thead>
        <tbody>
          <tr><td>Grain shape</td><td>Rounded, smooth</td><td>Angular, rough</td></tr>
          <tr><td>Silt / clay content</td><td>Often high, needs washing</td><td>Very low, controlled</td></tr>
          <tr><td>Consistency</td><td>Varies by source</td><td>Uniform, gradable</td></tr>
          <tr><td>Concrete strength</td><td>Good</td><td>Equal or slightly higher</td></tr>
          <tr><td>Water demand</td><td>Lower</td><td>Slightly higher</td></tr>
          <tr><td>Availability</td><td>Restricted, seasonal</td><td>Year-round</td></tr>
          <tr><td>Cost</td><td>Rising, variable</td><td>Stable, often cheaper</td></tr>
          <tr><td>Eco impact</td><td>Damages riverbeds</td><td>More sustainable</td></tr>
        </tbody>
      </table>

      <h2>Where Each Works Best</h2>
      <ul>
        <li><strong>Concrete (RCC):</strong> M-Sand is excellent — its angular grains bond well with cement and give equal or better strength.</li>
        <li><strong>Plastering:</strong> River sand gives a smoother finish, but well-graded plastering-grade M-Sand works fine with slightly more attention to the mix.</li>
        <li><strong>Brick masonry:</strong> Either works; M-Sand is the more economical and available choice.</li>
      </ul>

      <h2>Watch Out For</h2>
      <ul>
        <li>Buy <strong>plastering-grade M-Sand</strong> (finer) for plaster and <strong>concrete-grade M-Sand</strong> (coarser) for RCC — they are not the same.</li>
        <li>Always check river sand for silt — do a bottle test (settle sand in water; silt over 8% needs washing).</li>
        <li>M-Sand needs a little more water and workability admixture in the mix.</li>
      </ul>

      <h2>Our Recommendation</h2>
      <p>For most Lucknow homes today, <strong>M-Sand for concrete and a good plastering-grade M-Sand or washed river sand for finishing</strong> is the practical, cost-effective combination. It's more reliable in quality and far easier to source year-round.</p>
    `,
  },
  {
    id: "blog-12",
    slug: "how-to-spot-fake-substandard-tmt-bars",
    title: "How to Spot Fake or Substandard TMT Bars",
    excerpt: "Counterfeit and under-weight steel is a real risk — and it goes straight into your columns. Learn the 6 checks that separate genuine TMT bars from dangerous fakes.",
    category: "steel",
    readTime: 6,
    publishedAt: "2026-08-08",
    author: "Nirman Team",
    tags: ["steel", "TMT bars", "quality", "fake steel", "ISI"],
    content: `
      <h2>Why This Matters</h2>
      <p>Steel is the backbone of your structure. Substandard or fake TMT bars — under-weight, wrongly graded, or re-rolled from scrap — can fail under load or during an earthquake, and the damage is invisible once concrete is poured. A few minutes of checking protects your entire building.</p>

      <h2>1. Look for the ISI Mark & Grade</h2>
      <p>Genuine bars carry the <strong>ISI mark (IS 1786)</strong>, the manufacturer's name, and the grade (Fe500, Fe550D) <strong>embossed at regular intervals on the bar itself</strong> — not just on a tag. No marking, or a smudged one, is a red flag.</p>

      <h2>2. Verify the Rib Pattern</h2>
      <p>Every brand has a <strong>consistent, uniform rib pattern</strong>. Ribs should be evenly spaced and sharply formed along the whole length. Irregular, worn, or inconsistent ribs suggest re-rolled or fake steel.</p>

      <h2>3. Do the Weight-Per-Metre Check</h2>
      <p>Under-weight bars are the most common scam. Weigh a known length and compare against the standard (Weight = D²/162 kg/m). A bar significantly lighter than standard has a smaller true diameter than claimed.</p>
      <table>
        <thead><tr><th>Diameter</th><th>Standard Weight (kg/m)</th></tr></thead>
        <tbody>
          <tr><td>8mm</td><td>0.395</td></tr>
          <tr><td>10mm</td><td>0.617</td></tr>
          <tr><td>12mm</td><td>0.888</td></tr>
          <tr><td>16mm</td><td>1.580</td></tr>
          <tr><td>20mm</td><td>2.470</td></tr>
        </tbody>
      </table>
      <p>A tolerance of about ±3% is normal; anything beyond that is suspect.</p>

      <h2>4. Bend & Re-Bend Test</h2>
      <p>Genuine TMT bars are ductile — they should <strong>bend to 180° and re-bend without cracking</strong> at the bend. If the bar cracks, snaps, or shows surface flaking, its quality is poor.</p>

      <h2>5. Check the Surface</h2>
      <p>A light, even film of rust is normal and actually improves bonding. But <strong>heavy, flaky rust or deep pitting</strong> weakens the bar and points to old or poorly stored stock. The steel underneath should be sound, not scaly.</p>

      <h2>6. Buy from Authorized Dealers</h2>
      <p>The single best protection is your source. Buy branded bars (RHL, Sigma, and other reputable mills) from <strong>authorized dealers who provide a proper invoice and test certificate</strong>. Suspiciously cheap steel from an unknown seller is the classic sign of a fake.</p>

      <h2>Quick Checklist</h2>
      <ul>
        <li>✅ ISI mark, brand, and grade embossed on the bar</li>
        <li>✅ Uniform, sharp rib pattern</li>
        <li>✅ Weight per metre within ±3% of standard</li>
        <li>✅ Bends and re-bends without cracking</li>
        <li>✅ Only light surface rust, no deep pitting</li>
        <li>✅ Proper invoice + test certificate from an authorized dealer</li>
      </ul>

      <h2>Our Recommendation</h2>
      <p>Never compromise on steel to save a few thousand rupees — it's the one material you can't inspect after the pour. <a href="/products">Browse genuine, grade-certified TMT bars</a> delivered across Lucknow with full documentation.</p>
    `,
  },
  {
    id: "blog-13",
    slug: "pre-construction-checklist-prevent-delays-lucknow-monsoon",
    title: "Pre-Construction Checklist: How Customers Can Prevent Material & Schedule Delays (Especially in Lucknow's Monsoon)",
    excerpt: "Most construction delays start before the first brick is laid. Here's a complete pre-construction checklist — documents, phased material ordering, and monsoon site prep — to keep your project in Jankipuram Extension and across Lucknow on schedule during the rains.",
    category: "construction-tips",
    readTime: 8,
    publishedAt: "2026-08-26",
    author: "Nirman Team",
    tags: ["construction tips", "site preparation", "monsoon construction", "material planning", "Lucknow", "Jankipuram Extension"],
    content: `
      <h2>Why Preparation Beats Everything Else</h2>
      <p>Starting a construction or renovation project is exciting, but a lot of the delays and cost overruns that customers face don't come from the contractor's side at all — they come from gaps in preparation before work even begins. A missing NOC, a material order placed too late, or an open plot with no drainage plan during the rains can quietly add weeks to a project.</p>
      <p>Right now, Lucknow is in the middle of its monsoon season, with frequent rain, high humidity, and warm, muggy days. This is exactly the kind of weather that exposes gaps in planning — cement bags left uncovered, waterlogged sites halting excavation, or steel starting to rust in open storage. At Nirman, we supply cement, steel, and construction materials to homeowners and contractors across <strong>Jankipuram Extension and the wider Lucknow region</strong>, and the projects that stay on track are almost always the ones that prepared well before the first delivery arrived. This guide walks through the preparations you should complete beforehand so that material supply and the construction schedule stay on track, with special attention to what monsoon conditions demand.</p>

      <h2>1. Finalize Design and Material Specifications Before Day One</h2>
      <p>One of the most common causes of schedule slippage is customers changing their mind mid-construction — a different tile, a shifted wall, an upgraded cement grade. Every change means re-ordering material and waiting for fresh delivery, idle labour while decisions are pending, and possible rework of already-completed portions.</p>
      <p><strong>What to do:</strong> Lock in the floor plan, elevation design, and a material specification sheet — cement type (OPC or PPC), steel grade, brick or block type, tile brand, paint brand — before the first foundation stone is laid. Keep some contingency budget for minor changes, but avoid structural changes once work starts.</p>

      <h2>2. Complete Legal and Documentation Work Early</h2>
      <p>Nothing stalls a project faster than a stop-work notice. Before construction begins, customers should have:</p>
      <ul>
        <li>Approved building plan / map sanction from the local development authority (LDA in Lucknow)</li>
        <li>Land ownership documents and mutation papers in order</li>
        <li>NOC from relevant departments if the plot is near a road, park, or utility line</li>
        <li>Structural stability certificate for larger buildings, if applicable</li>
      </ul>
      <p><strong>What to do:</strong> Start this paperwork at least 4–6 weeks before the planned start date, since municipal approvals rarely move as fast as expected.</p>

      <h2>3. Plan Material Ordering Around Lead Times, Not Just Immediate Need</h2>
      <p>Cement, steel, sand, aggregate, bricks, and fittings all have different supplier lead times. Ordering everything "just in time" sounds efficient but leaves zero buffer if a supplier is delayed — which is common during monsoon when transport and quarrying activity slow down.</p>
      <p><strong>What to do:</strong></p>
      <ul>
        <li>Order cement and steel in phases matching your construction stages, not all at once (cement has a limited shelf life and should not sit for months)</li>
        <li>Confirm sand and aggregate availability in advance — river sand mining is often restricted or slower in the rains</li>
        <li>Keep a buffer stock of 5–7 days' worth of critical material during monsoon months, since supply trucks can be delayed by waterlogged roads</li>
      </ul>

      <h2>4. Prepare the Site for Monsoon Conditions</h2>
      <p>Lucknow's current weather pattern — frequent rain through the week with high humidity and temperatures in the low-to-mid 30s°C — makes site readiness critical. An unprepared site during the rains can lose several working days to waterlogging alone. Complete these before work starts:</p>
      <ul>
        <li><strong>Drainage first:</strong> Grade the site and dig temporary drainage channels so rainwater doesn't pool around the foundation or excavation pits</li>
        <li><strong>Covered material storage:</strong> Arrange a dry, elevated, covered storage area (a tarpaulin-covered platform or a temporary shed) for cement, ensuring bags are stacked on wooden pallets, off the ground, and away from walls</li>
        <li><strong>Steel protection:</strong> Store TMT bars on raised supports and cover them to prevent surface rusting, which weakens bonding with concrete if untreated</li>
        <li><strong>Access road:</strong> Ensure the approach to the site is usable by delivery trucks even after rain — temporary gravel or brick paving on muddy stretches saves days of blocked deliveries</li>
        <li><strong>Curing plan adjustment:</strong> Since ambient humidity is already high in the monsoon, discuss with your contractor how curing schedules for concrete and plaster will be adjusted, and how casting will be timed around forecasted rain</li>
      </ul>

      <h2>5. Set Up the Water and Power Supply in Advance</h2>
      <p>Construction needs a dependable water source for mixing and curing, and continuous power for tools, lighting, and pumps — especially for de-watering a flooded excavation pit during monsoon.</p>
      <p><strong>What to do:</strong> Arrange a borewell or water connection and a temporary electricity connection before the start date, along with a backup generator if power cuts are frequent in your area during storms.</p>

      <h2>6. Fix a Realistic Payment and Delivery Schedule</h2>
      <p>Material delivery is directly tied to payment milestones. If a payment is delayed, suppliers hold back the next batch of material, which stalls the schedule even if the site itself is ready.</p>
      <p><strong>What to do:</strong> Agree on a milestone-based payment schedule tied to construction stages (foundation, plinth, superstructure, roofing, finishing) and keep funds ready in advance for each stage so there's no gap between "material needed" and "material paid for".</p>

      <h2>7. Coordinate with Neighbors and Local Authorities</h2>
      <p>Especially in dense urban pockets of Lucknow, issues like shared walls, access for material trucks, or noise timing rules can cause on-site disputes that pause work.</p>
      <p><strong>What to do:</strong> Inform immediate neighbors ahead of time, confirm truck access timings allowed by the local ward, and resolve any boundary questions before excavation starts — not after.</p>

      <h2>8. Keep a Contingency Buffer in the Timeline</h2>
      <p>Even with the best preparation, monsoon weather is unpredictable. Building a buffer of 10–15% extra time into your schedule — rather than expecting an exact date — prevents the frustration of "the project is late" when a few rainy days were realistically unavoidable.</p>

      <h2>Quick Pre-Construction Checklist</h2>
      <ul>
        <li>☐ Building plan approved and documents in order</li>
        <li>☐ Final design and material specifications locked</li>
        <li>☐ Material ordering plan mapped to construction phases</li>
        <li>☐ Covered, elevated storage arranged for cement and steel</li>
        <li>☐ Site drainage and access road prepared for rain</li>
        <li>☐ Water and power connections (with backup) in place</li>
        <li>☐ Payment milestones agreed and funded in advance</li>
        <li>☐ Neighbors / authorities informed where relevant</li>
        <li>☐ Timeline includes a weather contingency buffer</li>
      </ul>

      <h2>Final Thoughts</h2>
      <p>Most construction delays aren't caused by bad luck — they're caused by preparation that happens too late. During Lucknow's current rainy spell, the projects that stay on schedule are the ones where drainage, storage, and material ordering were sorted out before the first rain, not after the first flooded pit. A little planning upfront saves weeks of disruption later.</p>
      <p>If you're building in <strong>Jankipuram Extension or anywhere across Lucknow</strong>, our team can help you plan material quantities and phased deliveries around your schedule and the weather. <a href="/products">Browse our cement and steel range</a> or use the <a href="/calculator">Construction Cost Calculator</a> to estimate exactly what you'll need before you break ground.</p>
    `,
  },
];

export const blogCategories = {
  cement: "Cement",
  steel: "Steel",
  "construction-tips": "Construction Tips",
  guides: "Guides & Estimates",
} as const;
