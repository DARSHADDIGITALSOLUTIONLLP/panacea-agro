/* ==========================================================================
   PANACEA AGRO INDIA PVT. LTD. — Structured Static Catalogue Dataset
   All 12 Agro-Input Categories, 31 Formulations, Crop Stages, Gallery & Brochures
   Note: Product names, specifications, dosages, and brochure metadata are
   original illustrative catalog entries for layout & demo; verify against
   official CIB&RC / FCO labels prior to live publishing.
   ========================================================================== */

window.PANACEA_COMPANY = {
  name: "Panacea Agro India Pvt. Ltd.",
  shortName: "Panacea Agro",
  address: "Shop No. 6, Sr. No. 1560/1, Near English School, Panchvati, Nashik, Maharashtra - 422003, India",
  phoneDisplay: "+91 98220 00000",
  phoneHref: "tel:+919822000000",
  whatsappHref: "https://wa.me/919822000000",
  email: "info@panaceaagroindia.com",
  hours: "Mon – Sat: 9:30 AM – 6:30 PM"
};

window.PANACEA_CATEGORIES = [
  {
    id: "bio-pesticides",
    name: "Bio Pesticides",
    shortName: "Bio Pesticides",
    icon: "bi-bug",
    image: "assets/img/prod-biopesticide.jpg",
    featured: true,
    description: "Botanical & microbial residue-free formulations that manage sucking pests, borers, and larvae while safeguarding beneficial insects."
  },
  {
    id: "bio-fertilizers",
    name: "Bio Fertilizers",
    shortName: "Bio Fertilizers",
    icon: "bi-flower1",
    image: "assets/img/prod-biofertilizer.jpg",
    featured: true,
    description: "Active beneficial microbes including mycorrhizae, PSB, and KMB to revive living soil ecosystems and unlock bound nutrients."
  },
  {
    id: "all-fungicides",
    name: "All Fungicides",
    shortName: "Fungicides",
    icon: "bi-shield-check",
    image: "assets/img/prod-protection.jpg",
    featured: true,
    description: "Preventive, curative, and systemic crop protection blends built for downy mildew, powdery mildew, blight, and wilt control."
  },
  {
    id: "micro-nutrients",
    name: "Micro Nutrients",
    shortName: "Micro Nutrients",
    icon: "bi-droplet-half",
    image: "assets/img/prod-nutrition.jpg",
    featured: true,
    description: "Balanced secondary and trace element nutrition plus biostimulants to enhance flowering, fruit setting, size, and Brix quality."
  },
  {
    id: "water-soluble",
    name: "Water Soluble Fertilizers",
    shortName: "Water Soluble",
    icon: "bi-moisture",
    image: "assets/img/hero-orchard.jpg",
    featured: true,
    description: "100% water-soluble crystalline NPK grades engineered for fertigation and foliar sprays across drip-irrigated orchards."
  },
  {
    id: "seeds",
    name: "Hybrid Seeds",
    shortName: "Seeds",
    icon: "bi-tree",
    image: "assets/img/prod-seeds.jpg",
    featured: true,
    description: "High-germination, disease-tolerant vegetable and horticulture seed lines selected for Indian agro-climatic zones."
  },
  {
    id: "all-pesticides",
    name: "All Pesticides",
    shortName: "Pesticides",
    icon: "bi-shield-plus",
    image: "assets/img/gallery-grapes.jpg",
    featured: false,
    description: "Targeted broad-spectrum crop protection molecules formulated for rapid knock-down and extended residual safety."
  },
  {
    id: "herbicides",
    name: "Herbicides",
    shortName: "Herbicides",
    icon: "bi-scissors",
    image: "assets/img/about-aerial.jpg",
    featured: false,
    description: "Selective and non-selective weed management solutions that reduce crop competition for soil moisture and nutrients."
  },
  {
    id: "edta-chelated",
    name: "EDTA Chelated",
    shortName: "EDTA Chelated",
    icon: "bi-hexagon",
    image: "assets/img/hero-lab.jpg",
    featured: false,
    description: "High-stability EDTA-chelated Fe, Zn, and micro-element compounds that stay bioavailable even in alkaline soils."
  },
  {
    id: "amino-chelated",
    name: "Amino Chelated",
    shortName: "Amino Chelated",
    icon: "bi-stars",
    image: "assets/img/prod-nutrition.jpg",
    featured: false,
    description: "Amino-acid complexed micronutrients for rapid foliar uptake, stress recovery, and improved chlorophyll synthesis."
  },
  {
    id: "fulvic-chelated",
    name: "Fulvic Chelated",
    shortName: "Fulvic Chelated",
    icon: "bi-gem",
    image: "assets/img/prod-biofertilizer.jpg",
    featured: false,
    description: "Fulvic & humic acid enriched chelates that stimulate white root proliferation and boost nutrient uptake efficiency."
  },
  {
    id: "npk-fertilizers",
    name: "NPK Fertilizers",
    shortName: "NPK Fertilizers",
    icon: "bi-layers",
    image: "assets/img/gallery-pomegranate.jpg",
    featured: false,
    description: "High-concentration liquid and gel NPK fertilizers tailored to vegetative, reproductive, and maturity stages."
  }
];

window.PANACEA_PRODUCTS = [
  // BIO PESTICIDES (3)
  {
    id: "pana-neemguard",
    name: "Panacea NeemGuard 1500",
    category: "bio-pesticides",
    tag: "Best Seller",
    composition: "Azadirachtin 0.15% EC Botanical Base",
    summary: "Residue-free botanical shield controlling thrips, mites, whiteflies, and aphids across export crops.",
    benefits: [
      "Disrupts pest feeding & egg-laying cycles naturally",
      "Safe for honeybees, earthworms, and natural predators",
      "Zero chemical residue — ideal for export grapes & vegetables",
      "Compatible with most standard foliar sprays"
    ],
    crops: "Grapes, Pomegranate, Tomato, Chilli, Onion, Cotton",
    dosage: "Foliar Spray: 2.0 – 3.0 ml per litre of water",
    packs: ["250 ml", "500 ml", "1 L", "5 L"],
    image: "assets/img/prod-biopesticide.jpg",
    code: "PA-BP-01"
  },
  {
    id: "panavert-bio",
    name: "PanaVert Bio-Control",
    category: "bio-pesticides",
    tag: "Eco-Safe",
    composition: "Verticillium lecanii Microbial Suspension",
    summary: "Targeted entomopathogenic bio-control formulation for mealybugs, scale insects, and sucking pests.",
    benefits: [
      "Self-propagating microbial action under humid canopy",
      "Reduces chemical load in late fruiting stages",
      "Helps prevent resistance buildup in sucking pests",
      "Maintains healthy soil and leaf microflora"
    ],
    crops: "Grapes, Pomegranate, Citrus, Papaya, Capsicum",
    dosage: "Foliar Spray: 2.5 – 4.0 ml per litre of water (evening spray)",
    packs: ["500 ml", "1 L", "5 L"],
    image: "assets/img/prod-protection.jpg",
    code: "PA-BP-02"
  },
  {
    id: "panabac-larva",
    name: "PanaBac Larva Shield",
    category: "bio-pesticides",
    tag: "Organic Fit",
    composition: "Bacillus thuringiensis Bio-Larvicide",
    summary: "Selective biological larvicide offering dependable protection against bollworms and fruit borers.",
    benefits: [
      "Targets lepidopteran larvae without harming crop foliage",
      "Safe pre-harvest interval for horticulture harvests",
      "Smooth dispersible suspension for uniform coverage",
      "Supports Integrated Pest Management (IPM) programs"
    ],
    crops: "Tomato, Brinjal, Okra, Cabbage, Cotton, Pulses",
    dosage: "Foliar Spray: 2.0 ml per litre of water",
    packs: ["250 ml", "500 ml", "1 L"],
    image: "assets/img/hero-orchard.jpg",
    code: "PA-BP-03"
  },

  // BIO FERTILIZERS (3)
  {
    id: "panamyco-root",
    name: "PanaMyco Root Plus",
    category: "bio-fertilizers",
    tag: "Top Rated",
    composition: "Endo-Mycorrhizal Fungal Consortium (VAM)",
    summary: "Concentrated root-zone bio-enhancer that expands effective root absorption area and phosphorus uptake.",
    benefits: [
      "Stimulates dense white fibrous root network",
      "Improves moisture retention and drought tolerance",
      "Unlocks fixed phosphorus and trace minerals",
      "Boosts early transplant establishment & uniformity"
    ],
    crops: "Grapes, Pomegranate, Banana, Sugarcane, Onion, Vegetables",
    dosage: "Drip / Soil Drench: 250 – 500 g per acre",
    packs: ["100 g", "250 g", "500 g", "1 kg"],
    image: "assets/img/prod-biofertilizer.jpg",
    code: "PA-BF-01"
  },
  {
    id: "panapsb-active",
    name: "PanaPSB Active",
    category: "bio-fertilizers",
    tag: "Soil Health",
    composition: "Phosphate Solubilizing Bacteria (Liquid)",
    summary: "High-CFU liquid PSB culture that converts insoluble soil phosphate into plant-ready nutrition.",
    benefits: [
      "Improves efficiency of applied phosphatic fertilizers",
      "Encourages stronger stem girth and root vigor",
      "Suitable for drip fertigation, drenching & seed treatment",
      "Enhances long-term soil organic activity"
    ],
    crops: "Wheat, Soybean, Onion, Potato, Sugarcane, Orchards",
    dosage: "Drip: 1 L per acre | Seed Treatment: 10 ml per kg seed",
    packs: ["500 ml", "1 L", "5 L"],
    image: "assets/img/about-aerial.jpg",
    code: "PA-BF-02"
  },
  {
    id: "panakmb-pro",
    name: "PanaKMB Potash Pro",
    category: "bio-fertilizers",
    tag: "Yield Boost",
    composition: "Potash Mobilizing Bacteria Consortium",
    summary: "Liquid microbial inoculant designed to mobilize native soil potassium for brighter colour and shelf life.",
    benefits: [
      "Promotes natural sugar synthesis & berry sweetness",
      "Improves fruit firmness, sheen, and storage quality",
      "Reduces leaching loss in light sandy soils",
      "Eco-friendly complement to NPK basal programs"
    ],
    crops: "Grapes, Pomegranate, Banana, Onion, Tomato, Potato",
    dosage: "Drip / Soil Drench: 1 L per acre",
    packs: ["500 ml", "1 L", "5 L"],
    image: "assets/img/gallery-grapes.jpg",
    code: "PA-BF-03"
  },

  // ALL FUNGICIDES (3)
  {
    id: "panacure-dual",
    name: "PanaCure Dual SC",
    category: "all-fungicides",
    tag: "Dual Action",
    composition: "Systemic + Contact Fungicide Suspension",
    summary: "Broad-spectrum dual-mode fungicide engineered for rapid preventive and curative blight & mildew control.",
    benefits: [
      "Protects both existing foliage and fresh emerging shoots",
      "Excellent rainfastness after drying on leaf surface",
      "Delivers crisp green canopy effect post-application",
      "Fine SC particle size ensures zero nozzle clogging"
    ],
    crops: "Grapes, Tomato, Potato, Onion, Chilli, Pomegranate",
    dosage: "Foliar Spray: 1.5 – 2.0 ml per litre of water",
    packs: ["250 ml", "500 ml", "1 L"],
    image: "assets/img/prod-protection.jpg",
    code: "PA-FN-01"
  },
  {
    id: "panasulf-80",
    name: "PanaSulf 80 WDG",
    category: "all-fungicides",
    tag: "Multi-Use",
    composition: "Sulphur 80% WDG Micronized Granules",
    summary: "Dust-free water-dispersible sulphur granules delivering powdery mildew control plus essential sulphur nutrition.",
    benefits: [
      "Instantly disperses in water with minimal foaming",
      "Dual fungicide + secondary nutrient advantage",
      "Mild on tender crop foliage when applied as advised",
      "Supports healthy oil and protein synthesis"
    ],
    crops: "Grapes, Mango, Pea, Onion, Chilli, Pulses",
    dosage: "Foliar Spray: 2.0 – 3.0 g per litre of water",
    packs: ["500 g", "1 kg", "5 kg"],
    image: "assets/img/hero-vineyard.jpg",
    code: "PA-FN-02"
  },
  {
    id: "panashield-sys",
    name: "PanaShield Systemic",
    category: "all-fungicides",
    tag: "Protective",
    composition: "Broad-Spectrum Triazole-Blend Emulsion",
    summary: "Reliable systemic protection against rust, leaf spot, anthracnose, and early fruiting-stage fungal stress.",
    benefits: [
      "Fast acropetal movement across plant vascular tissue",
      "Long-lasting protection window reducing spray rounds",
      "Minimizes blossom drop from latent fungal infections",
      "Consistent quality-tested formulation batches"
    ],
    crops: "Pomegranate, Grapes, Soybean, Groundnut, Chilli",
    dosage: "Foliar Spray: 1.0 – 1.5 ml per litre of water",
    packs: ["100 ml", "250 ml", "500 ml", "1 L"],
    image: "assets/img/gallery-pomegranate.jpg",
    code: "PA-FN-03"
  },

  // MICRO NUTRIENTS (3)
  {
    id: "panamicro-max",
    name: "PanaMicro Max",
    category: "micro-nutrients",
    tag: "Popular",
    composition: "Multi-Micronutrient Liquid Complex",
    summary: "Balanced foliar blend correcting hidden Zinc, Iron, Boron, Manganese & Copper deficiencies swiftly.",
    benefits: [
      "Restores lush dark-green chlorophyll density",
      "Improves pollen viability and uniform fruit set",
      "Gentle buffered pH for rapid stomatal absorption",
      "Ideal for high-value horticulture and vegetables"
    ],
    crops: "Grapes, Pomegranate, Tomato, Onion, Citrus, Banana",
    dosage: "Foliar Spray: 2.0 ml per litre of water",
    packs: ["250 ml", "500 ml", "1 L", "5 L"],
    image: "assets/img/prod-nutrition.jpg",
    code: "PA-MN-01"
  },
  {
    id: "panasize-booster",
    name: "PanaSize Booster",
    category: "micro-nutrients",
    tag: "Export Grade",
    composition: "Seaweed Extract + Biostimulant + K-B Complex",
    summary: "Targeted fruit-sizing and quality enhancer improving berry elongation, uniform weight, and natural sheen.",
    benefits: [
      "Supports active cell division and uniform sizing",
      "Enhances Brix levels, colour development & shine",
      "Helps plants recover rapidly from abiotic stress",
      "Reduces fruit cracking and premature drop"
    ],
    crops: "Grapes, Pomegranate, Mango, Tomato, Capsicum, Banana",
    dosage: "Foliar: 1.5 – 2.0 ml/L | Drip: 500 ml/acre",
    packs: ["250 ml", "500 ml", "1 L"],
    image: "assets/img/gallery-grapes.jpg",
    code: "PA-MN-02"
  },
  {
    id: "panazinc-pro",
    name: "PanaZinc Pro",
    category: "micro-nutrients",
    tag: "Concentrated",
    composition: "Liquid Zinc Oxide 39.5% Suspension",
    summary: "High-analysis flowable zinc formulation preventing rosetting, stunted internodes, and chlorosis.",
    benefits: [
      "Superior bioavailability vs. conventional zinc salts",
      "Promotes auxin hormone synthesis & shoot vigour",
      "Easy-pour flowable concentrate with zero dust",
      "Suitable across cereals, orchards & vegetable rows"
    ],
    crops: "Paddy, Wheat, Maize, Onion, Grapes, Pomegranate",
    dosage: "Foliar Spray: 1.0 – 1.5 ml per litre of water",
    packs: ["250 ml", "500 ml", "1 L"],
    image: "assets/img/hero-lab.jpg",
    code: "PA-MN-03"
  },

  // WATER SOLUBLE FERTILIZERS (3)
  {
    id: "panasol-191919",
    name: "PanaSol 19-19-19 + TE",
    category: "water-soluble",
    tag: "100% Soluble",
    composition: "Balanced NPK 19:19:19 + Trace Elements",
    summary: "Crystal-clear balanced water-soluble fertilizer for uniform vegetative growth and healthy canopy building.",
    benefits: [
      "Completely free-flowing with ultra-low salt index",
      "Zero insolubles — keeps drip emitters clean",
      "Ideal during active vegetative & post-pruning stages",
      "Enriched with chelated secondary micro-elements"
    ],
    crops: "All Drip-Irrigated Orchards, Vegetables & Field Crops",
    dosage: "Foliar: 4–5 g/L | Drip Fertigation: 3–5 kg/acre",
    packs: ["1 kg", "5 kg", "25 kg"],
    image: "assets/img/hero-orchard.jpg",
    code: "PA-WS-01"
  },
  {
    id: "panasol-005234",
    name: "PanaSol 00-52-34",
    category: "water-soluble",
    tag: "Bloom Stage",
    composition: "Mono Potassium Phosphate (MKP)",
    summary: "High phosphorus-potash specialty grade driving vigorous root push, uniform flowering, and fruit setting.",
    benefits: [
      "Low EC, nitrogen-free formula ideal before flowering",
      "Strengthens flower stalks and reduces blossom drop",
      "Enhances maturity consistency and disease resilience",
      "Rapid foliar and root-zone uptake"
    ],
    crops: "Grapes, Pomegranate, Onion, Tomato, Chilli, Cotton",
    dosage: "Foliar: 4–5 g/L | Drip: 3–5 kg/acre",
    packs: ["1 kg", "5 kg", "25 kg"],
    image: "assets/img/gallery-pomegranate.jpg",
    code: "PA-WS-02"
  },
  {
    id: "panasol-130045",
    name: "PanaSol 13-00-45",
    category: "water-soluble",
    tag: "Color & Weight",
    composition: "Potassium Nitrate Specialty Grade",
    summary: "Nitrate-nitrogen and high-potassium blend formulated to optimize bulb weight, berry Brix, and lustre.",
    benefits: [
      "Promotes rapid sugar translocation to developing fruit",
      "Chloride-free safety for sensitive export crops",
      "Boosts skin firmness and post-harvest shelf life",
      "Enhances stress resilience during peak temperatures"
    ],
    crops: "Grapes, Pomegranate, Onion, Banana, Tomato, Potato",
    dosage: "Foliar: 5 g/L | Drip: 4–6 kg/acre",
    packs: ["1 kg", "5 kg", "25 kg"],
    image: "assets/img/gallery-grapes.jpg",
    code: "PA-WS-03"
  },

  // HYBRID SEEDS (3)
  {
    id: "panaseed-tomato",
    name: "PanaSeed Tomato F1 Hybrid",
    category: "seeds",
    tag: "High Yield",
    composition: "Determinate High-Brix Hybrid Seed Line",
    summary: "Vigorous, firm-fruited tomato hybrid bred for heavy picking cycles, deep red colour, and transport strength.",
    benefits: [
      "High germination percentage & uniform seedling stand",
      "Strong tolerance to leaf curl and early blight stress",
      "Thick pericarp ideal for long-distance mandi transit",
      "Consistent oval-round fruit weight (85–100 g)"
    ],
    crops: "Kharif, Rabi & Summer Tomato Cultivation",
    dosage: "Seed Rate: ~60–80 g per acre (nursery raising)",
    packs: ["10 g", "25 g", "50 g"],
    image: "assets/img/hero-orchard.jpg",
    code: "PA-SD-01"
  },
  {
    id: "panaseed-onion",
    name: "PanaSeed Nashik Red Onion",
    category: "seeds",
    tag: "Storage King",
    composition: "Uniform Globular Red Onion Selection",
    summary: "Deep-red, tightly scaled onion variety renowned for uniform bulb size and extended storage durability.",
    benefits: [
      "Minimal bolting & twin-bulb incidence",
      "Glossy dark-red skin with pungent market appeal",
      "Excellent shelf life for Rabi storage sheds",
      "Adapted to Nashik & Maharashtra soil profiles"
    ],
    crops: "Rabi & Late Kharif Onion Belts",
    dosage: "Seed Rate: 2.5 – 3.0 kg per acre",
    packs: ["250 g", "500 g", "1 kg"],
    image: "assets/img/prod-seeds.jpg",
    code: "PA-SD-02"
  },
  {
    id: "panaseed-chilli",
    name: "PanaSeed Chilli Flame F1",
    category: "seeds",
    tag: "Vibrant",
    composition: "High-Pungency Dual-Purpose Hybrid",
    summary: "Prolific branching chilli hybrid delivering glossy dark-green fresh pods and vibrant dry red harvests.",
    benefits: [
      "Continuous fruiting flush with easy picking habit",
      "Strong field tolerance to common sucking-pest stress",
      "Uniform pod length (9–11 cm) & rich colour retention",
      "High market acceptability for fresh & spice buyers"
    ],
    crops: "Open-Field Chilli Belts Across India",
    dosage: "Seed Rate: 80–100 g per acre",
    packs: ["10 g", "25 g"],
    image: "assets/img/about-aerial.jpg",
    code: "PA-SD-03"
  },

  // ALL PESTICIDES (3)
  {
    id: "panastrike-gold",
    name: "PanaStrike Gold",
    category: "all-pesticides",
    tag: "Fast Action",
    composition: "Targeted Insecticide Emulsion Concentrate",
    summary: "Quick-acting crop protection solution formulated against chewing caterpillars and stubborn fruit borers.",
    benefits: [
      "Rapid cessation of pest feeding within hours",
      "Strong translaminar action reaches leaf undersides",
      "Reliable performance across warm field conditions",
      "Precision batch testing for consistent purity"
    ],
    crops: "Cotton, Chilli, Okra, Tomato, Cabbage, Soybean",
    dosage: "Foliar Spray: 0.4 – 0.5 g or ml per litre (per label)",
    packs: ["100 g", "250 g", "500 g"],
    image: "assets/img/prod-protection.jpg",
    code: "PA-CP-01"
  },
  {
    id: "panathrix-pro",
    name: "PanaThrix Pro",
    category: "all-pesticides",
    tag: "Sucking Pest",
    composition: "Systemic Water-Dispersible Granule",
    summary: "Effective systemic control against thrips, jassids, aphids, and whiteflies protecting tender shoots.",
    benefits: [
      "Low dose efficiency reduces handling volume",
      "Longer interval between successive spray cycles",
      "Rapid uptake through roots and foliage",
      "Preserves lush canopy during peak flush"
    ],
    crops: "Grapes, Cotton, Paddy, Chilli, Mango, Citrus",
    dosage: "Foliar Spray: 0.5 – 1.0 ml per litre (verify label)",
    packs: ["100 ml", "250 ml", "500 ml"],
    image: "assets/img/hero-vineyard.jpg",
    code: "PA-CP-02"
  },
  {
    id: "panaclear-sp",
    name: "PanaClear SP",
    category: "all-pesticides",
    tag: "Broad Range",
    composition: "Soluble Powder Broad-Spectrum Control",
    summary: "Time-tested soluble formulation engineered for rapid dissolve and dependable crop canopy protection.",
    benefits: [
      "Dual contact & systemic suppression of insect pests",
      "Clean solubility leaving minimal tank residue",
      "Cost-effective protection for large field acreage",
      "Stable shelf performance in sealed packs"
    ],
    crops: "Cotton, Sugarcane, Pulses, Vegetables, Oilseeds",
    dosage: "Foliar Spray: 1.5 g per litre of water (verify label)",
    packs: ["250 g", "500 g", "1 kg"],
    image: "assets/img/rd-lab.jpg",
    code: "PA-CP-03"
  },

  // HERBICIDES (2)
  {
    id: "panaweed-select",
    name: "PanaWeed Select",
    category: "herbicides",
    tag: "Selective",
    composition: "Selective Post-Emergence Herbicide",
    summary: "Removes narrow and broad-leaf weeds cleanly without checking the main crop's growth rhythm.",
    benefits: [
      "Minimizes manual weeding labour and turnaround time",
      "Reduces weed competition for NPK and drip water",
      "Wide application window for early vegetative stages",
      "Easy tank-mix handling with standard sprayers"
    ],
    crops: "Onion, Soybean, Wheat, Maize, Groundnut",
    dosage: "Apply per recommended crop-specific weed guide",
    packs: ["250 ml", "500 ml", "1 L"],
    image: "assets/img/about-aerial.jpg",
    code: "PA-HB-01"
  },
  {
    id: "panaburn-zero",
    name: "PanaBurn Zero",
    category: "herbicides",
    tag: "Pre-Plant",
    composition: "Broad-Spectrum Contact Weed Control",
    summary: "Rapid non-selective burndown for field bunds, orchard inter-rows, and pre-sowing land preparation.",
    benefits: [
      "Visible weed desiccation quickly in sunny conditions",
      "Ideal for directed spraying between orchard trellises",
      "Prepares clean, moisture-retentive seedbeds",
      "Tightly sealed leak-proof HDPE containers"
    ],
    crops: "Orchard Inter-Rows, Bunds & Fallow Land Prep",
    dosage: "Directed Spray: Follow statutory label dilution",
    packs: ["500 ml", "1 L", "5 L"],
    image: "assets/img/hero-orchard.jpg",
    code: "PA-HB-02"
  },

  // EDTA CHELATED (2)
  {
    id: "panaedta-fe12",
    name: "PanaEDTA Fe-12%",
    category: "edta-chelated",
    tag: "High Purity",
    composition: "Chelated Iron (Fe-EDTA 12%) Microgranule",
    summary: "Instantly soluble chelated iron that corrects interveinal yellowing rapidly across high-pH soils.",
    benefits: [
      "100% water-soluble microgranule with zero caking",
      "Prevents leaf chlorosis in calcareous Maharashtra soils",
      "Revives bright green leaf photosynthetic power",
      "Stable across a wide pH fertigation window"
    ],
    crops: "Grapes, Pomegranate, Citrus, Banana, Rose, Vegetables",
    dosage: "Foliar: 0.5–1.0 g/L | Drip: 500 g/acre",
    packs: ["100 g", "250 g", "500 g", "1 kg"],
    image: "assets/img/hero-lab.jpg",
    code: "PA-ED-01"
  },
  {
    id: "panaedta-zn12",
    name: "PanaEDTA Zn-12%",
    category: "edta-chelated",
    tag: "Fast Uptake",
    composition: "Chelated Zinc (Zn-EDTA 12%) Microgranule",
    summary: "Precision zinc nutrition preventing soil fixation and maximizing enzyme activation during early growth.",
    benefits: [
      "Up to 4x higher uptake efficiency than zinc sulphate",
      "Encourages balanced internode growth & leaf expansion",
      "Compatible with standard water-soluble NPK tanks",
      "Gentle on tender flower clusters & new foliage"
    ],
    crops: "Grapes, Onion, Paddy, Maize, Citrus, Tomato",
    dosage: "Foliar: 0.5–1.0 g/L | Drip: 250–500 g/acre",
    packs: ["100 g", "250 g", "500 g", "1 kg"],
    image: "assets/img/prod-nutrition.jpg",
    code: "PA-ED-02"
  },

  // AMINO CHELATED (2)
  {
    id: "panaamino-multi",
    name: "PanaAmino Multi",
    category: "amino-chelated",
    tag: "Bio-Active",
    composition: "Amino Acid Chelated Multi-Element Liquid",
    summary: "Organic-origin amino chelates delivering rapid stress relief, stomatal opening, and vigorous flush.",
    benefits: [
      "Ultra-low molecular weight for fast cuticle absorption",
      "Boosts recovery after heatwave, hail, or pruning shock",
      "Activates natural metabolic pathways & yield potential",
      "Residue-free & gentle on beneficial soil microbes"
    ],
    crops: "Grapes, Pomegranate, Tomato, Chilli, Strawberry, Floriculture",
    dosage: "Foliar: 1.5–2.0 ml/L | Drip: 500 ml–1 L/acre",
    packs: ["250 ml", "500 ml", "1 L", "5 L"],
    image: "assets/img/prod-nutrition.jpg",
    code: "PA-AM-01"
  },
  {
    id: "panaamino-cab",
    name: "PanaAmino Ca-B",
    category: "amino-chelated",
    tag: "No Crack",
    composition: "Amino-Chelated Calcium & Boron Liquid",
    summary: "Synergistic cell-wall strengthening formula minimizing fruit cracking, blossom-end rot, and tip burn.",
    benefits: [
      "Improves cell-wall elasticity during rapid fruit swell",
      "Promotes uniform pollen germination & fruit retention",
      "Extends shipping durability & market shelf life",
      "Zero nitrate burn risk on young berries & pods"
    ],
    crops: "Pomegranate, Grapes, Tomato, Apple, Capsicum, Mango",
    dosage: "Foliar Spray: 1.5 – 2.0 ml per litre of water",
    packs: ["250 ml", "500 ml", "1 L"],
    image: "assets/img/gallery-pomegranate.jpg",
    code: "PA-AM-02"
  },

  // FULVIC CHELATED (2)
  {
    id: "panafulvic-gold",
    name: "PanaFulvic Gold",
    category: "fulvic-chelated",
    tag: "Root Stim",
    composition: "Bio-Available Fulvic Acid & Trace Chelate",
    summary: "Concentrated organic acid catalyst boosting root respiration, nutrient chelation, and canopy resilience.",
    benefits: [
      "Enhances Cation Exchange Capacity (CEC) in depleted soils",
      "Maximizes effectiveness of companion drip fertilizers",
      "Triggers rapid white-root flush post-transplanting",
      "Completely soluble — ideal for modern drip networks"
    ],
    crops: "All Fruit Orchards, Vegetables, Sugarcane & Floriculture",
    dosage: "Drip: 500 g–1 kg/acre | Foliar: 1.0–1.5 g/L",
    packs: ["250 g", "500 g", "1 kg"],
    image: "assets/img/prod-biofertilizer.jpg",
    code: "PA-FC-01"
  },
  {
    id: "panahumic-power",
    name: "PanaHumic Power 98%",
    category: "fulvic-chelated",
    tag: "Soil Revival",
    composition: "Potassium Humate + Fulvic Shiny Flakes",
    summary: "High-grade shiny humic flakes that rejuvenate tired soil structure, moisture holding, and microbial life.",
    benefits: [
      "Improves soil aeration and dark humus formation",
      "Reduces nutrient tie-up in saline & heavy clay soils",
      "Stimulates robust seedling germination & root depth",
      "Economic bulk coverage across large farm plots"
    ],
    crops: "Grapes, Onion, Sugarcane, Banana, Cotton, Wheat",
    dosage: "Drip / Soil: 500 g–1 kg per acre",
    packs: ["500 g", "1 kg", "5 kg"],
    image: "assets/img/prod-seeds.jpg",
    code: "PA-FC-02"
  },

  // NPK FERTILIZERS (2)
  {
    id: "pananpk-126100",
    name: "PanaNPK Gel 12-61-00",
    category: "npk-fertilizers",
    tag: "Gel Tech",
    composition: "High-Concentration Suspension NPK Gel",
    summary: "Premium suspension gel delivering rapid phosphorus availability with enhanced adhesion and low pH.",
    benefits: [
      "Superior foliar adherence vs. loose powder fertilizers",
      "Accelerates vigorous root development after transplanting",
      "Acidic pH buffers hard irrigation water naturally",
      "Stimulates uniform floral bud differentiation"
    ],
    crops: "Grapes, Pomegranate, Tomato, Onion, Potato, Chilli",
    dosage: "Drip: 2–3 L/acre | Foliar: 2–3 ml/L",
    packs: ["1 L", "5 L", "20 L"],
    image: "assets/img/hero-lab.jpg",
    code: "PA-NK-01"
  },
  {
    id: "pananpk-202020",
    name: "PanaNPK Liquid 20-20-20",
    category: "npk-fertilizers",
    tag: "All-Rounder",
    composition: "Concentrated Liquid NPK + Micronutrients",
    summary: "All-stage balanced liquid fertilizer designed for rapid fertigation dosing and lush balanced foliage.",
    benefits: [
      "Easy-to-measure liquid formulation with zero dust",
      "Fast absorption for mid-season nutrition corrections",
      "Maintains strong shoot-to-fruit canopy balance",
      "Engineered for zero emitter scaling"
    ],
    crops: "Vegetables, Fruit Orchards, Sugarcane, Flowers & Polyhouse",
    dosage: "Drip: 2–3 L/acre | Foliar: 2.5–3.0 ml/L",
    packs: ["1 L", "5 L", "20 L"],
    image: "assets/img/hero-lab.jpg",
    code: "PA-NK-02"
  }
];

window.PANACEA_CROPS = [
  {
    id: "grapes",
    name: "Grapes",
    icon: "bi-flower3",
    image: "assets/img/gallery-grapes.jpg",
    tagline: "Export-grade berry elongation, crisp shine, and residue-free mildew management tailored for Nashik vineyards.",
    stages: [
      { stage: "Stage 1 · Post-Pruning", focus: "Root Push & Canopy Base", products: ["PanaMyco Root Plus", "PanaHumic Power 98%", "PanaSol 19-19-19 + TE"] },
      { stage: "Stage 2 · Pre-Bloom", focus: "Shoot Balance & Protection", products: ["PanaSol 00-52-34", "PanaSulf 80 WDG", "PanaEDTA Zn-12%"] },
      { stage: "Stage 3 · Berry Set", focus: "Sizing & Sucking Pest Shield", products: ["PanaSize Booster", "Panacea NeemGuard 1500", "PanaAmino Ca-B"] },
      { stage: "Stage 4 · Maturity", focus: "Brix, Lustre & Shelf Life", products: ["PanaSol 13-00-45", "PanaKMB Potash Pro", "PanaVert Bio-Control"] }
    ]
  },
  {
    id: "pomegranate",
    name: "Pomegranate",
    icon: "bi-heart-pulse",
    image: "assets/img/gallery-pomegranate.jpg",
    tagline: "Deep ruby aril colour, crack-free rinds, and balanced nutrition for profitable export orchards.",
    stages: [
      { stage: "Stage 1 · Bahar Start", focus: "White Root Revival", products: ["PanaMyco Root Plus", "PanaFulvic Gold", "PanaNPK Gel 12-61-00"] },
      { stage: "Stage 2 · Flowering", focus: "Pollination & Set", products: ["PanaSol 00-52-34", "PanaMicro Max", "PanaShield Systemic"] },
      { stage: "Stage 3 · Fruit Swell", focus: "No-Crack Wall Strength", products: ["PanaAmino Ca-B", "PanaSize Booster", "Panacea NeemGuard 1500"] },
      { stage: "Stage 4 · Colouring", focus: "Gloss & Weight", products: ["PanaSol 13-00-45", "PanaKMB Potash Pro", "PanaAmino Multi"] }
    ]
  },
  {
    id: "onion",
    name: "Onion",
    icon: "bi-record-circle",
    image: "assets/img/about-aerial.jpg",
    tagline: "Uniform bulb girth, deep glossy red scales, and extended Rabi storage life with zero thrips setback.",
    stages: [
      { stage: "Stage 1 · Seed / Nursery", focus: "Healthy Stand & Root", products: ["PanaSeed Nashik Red Onion", "PanaPSB Active", "PanaHumic Power 98%"] },
      { stage: "Stage 2 · Vegetative", focus: "Foliage & Weed Freedom", products: ["PanaWeed Select", "PanaSol 19-19-19 + TE", "PanaZinc Pro"] },
      { stage: "Stage 3 · Bulb Initiation", focus: "Thrips & Blight Guard", products: ["PanaThrix Pro", "PanaCure Dual SC", "PanaSol 00-52-34"] },
      { stage: "Stage 4 · Bulb Fill", focus: "Firmness & Storage", products: ["PanaSol 13-00-45", "PanaSulf 80 WDG", "PanaKMB Potash Pro"] }
    ]
  },
  {
    id: "tomato",
    name: "Tomato",
    icon: "bi-brightness-high",
    image: "assets/img/hero-orchard.jpg",
    tagline: "Vigorous picking cycles, firm transport-ready tomatoes, and clean IPM protection from day one.",
    stages: [
      { stage: "Stage 1 · Transplant", focus: "Strong Roots & Seed", products: ["PanaSeed Tomato F1 Hybrid", "PanaMyco Root Plus", "PanaNPK Gel 12-61-00"] },
      { stage: "Stage 2 · Vegetative", focus: "Flush & Virus Defence", products: ["PanaSol 19-19-19 + TE", "Panacea NeemGuard 1500", "PanaEDTA Fe-12%"] },
      { stage: "Stage 3 · Fruit Set", focus: "Borer & Blight Shield", products: ["PanaBac Larva Shield", "PanaCure Dual SC", "PanaAmino Ca-B"] },
      { stage: "Stage 4 · Harvest", focus: "Uniform Weight & Gloss", products: ["PanaSize Booster", "PanaSol 13-00-45", "PanaAmino Multi"] }
    ]
  },
  {
    id: "sugarcane",
    name: "Sugarcane",
    icon: "bi-bar-chart-steps",
    image: "assets/img/hero-orchard.jpg",
    tagline: "Denser tillering, heavier internodes, and healthier soil biology across high-tonnage cane belts.",
    stages: [
      { stage: "Stage 1 · Planting", focus: "Germination & Setts", products: ["PanaPSB Active", "PanaHumic Power 98%", "PanaMyco Root Plus"] },
      { stage: "Stage 2 · Tillering", focus: "Vigorous Shoot Count", products: ["PanaNPK Liquid 20-20-20", "PanaZinc Pro", "PanaClear SP"] },
      { stage: "Stage 3 · Grand Growth", focus: "Internode & Sugar Build", products: ["PanaSol 19-19-19 + TE", "PanaFulvic Gold", "PanaMicro Max"] },
      { stage: "Stage 4 · Ripening", focus: "CCS % & Tonnage", products: ["PanaKMB Potash Pro", "PanaSol 13-00-45", "PanaAmino Multi"] }
    ]
  },
  {
    id: "cotton",
    name: "Cotton",
    icon: "bi-cloud-sun",
    image: "assets/img/rd-lab.jpg",
    tagline: "Clean boll retention, balanced square formation, and dependable pest management through peak season.",
    stages: [
      { stage: "Stage 1 · Basal & Early", focus: "Root & Establishment", products: ["PanaMyco Root Plus", "PanaPSB Active", "PanaWeed Select"] },
      { stage: "Stage 2 · Squaring", focus: "Sucking Pest Control", products: ["PanaThrix Pro", "Panacea NeemGuard 1500", "PanaEDTA Zn-12%"] },
      { stage: "Stage 3 · Boll Set", focus: "Bollworm IPM Shield", products: ["PanaBac Larva Shield", "PanaStrike Gold", "PanaSol 00-52-34"] },
      { stage: "Stage 4 · Boll Fill", focus: "Weight & Quality Lint", products: ["PanaSol 13-00-45", "PanaAmino Ca-B", "PanaAmino Multi"] }
    ]
  }
];

window.PANACEA_DOWNLOADS = [
  {
    id: "master-catalogue",
    title: "Master Product Catalogue 2026",
    category: "Catalogue",
    pages: "24 Pages · Printable Overview",
    size: "Sample Preview",
    icon: "bi-journal-richtext",
    summary: "Complete range summary covering all 12 Panacea Agro categories, active ingredients, pack sizes, and quick dosage reference.",
    highlights: ["31+ Core Formulations", "Bio Pesticides & Bio Fertilizers", "Water Soluble & Chelated Lines", "Hybrid Vegetable & Onion Seeds"]
  },
  {
    id: "grape-schedule",
    title: "Grape Vineyard Nutrition & IPM Guide",
    category: "Crop Guide",
    pages: "12 Pages · Stage Chart",
    size: "Sample Preview",
    icon: "bi-file-earmark-spreadsheet",
    summary: "Day-wise post-pruning fertigation, micro-element correction, and export-friendly residue-free spray schedules for grapes.",
    highlights: ["Post-Pruning Root Revival", "Pre-Bloom Berry Protection", "Brix & Colour Development", "MRL-Conscious Bio Inputs"]
  },
  {
    id: "pomegranate-manual",
    title: "Pomegranate Bahar Management Manual",
    category: "Crop Guide",
    pages: "10 Pages · Field Manual",
    size: "Sample Preview",
    icon: "bi-file-earmark-text",
    summary: "Comprehensive stage chart addressing flowering, fruit cracking prevention, fungal vigilance, and bright aril colouration.",
    highlights: ["Calcium-Boron Anti-Crack Plan", "Mycorrhizal Soil Conditioning", "Sucking Pest Bio-Control", "Harvest Shelf-Life Optimization"]
  },
  {
    id: "soil-health-chart",
    title: "Soil Health & Bio-Fertilizer Handbook",
    category: "Technical",
    pages: "8 Pages · Technical Brief",
    size: "Sample Preview",
    icon: "bi-moisture",
    summary: "Practical field instructions on drip application of Mycorrhizae, PSB, KMB, Fulvic & Humic chelates to revive depleted soils.",
    highlights: ["Application Timing & Moisture", "Chemical Compatibility Rules", "pH & EC Fertigation Tips", "Microbial Shelf Storage Notes"]
  },
  {
    id: "dealer-profile",
    title: "Corporate & Dealership Profile",
    category: "Corporate",
    pages: "6 Pages · Partner Deck",
    size: "Sample Preview",
    icon: "bi-building-check",
    summary: "Overview of Panacea Agro India Pvt. Ltd., quality assurance standards, supply logistics, and distributor partnership support.",
    highlights: ["Company Vision & Quality Policy", "Warehouse & Dispatch Process", "Dealer Training & Field Demos", "Territory Partnership Enquiry"]
  },
  {
    id: "safety-sheet",
    title: "Safe Handling & Spray Guidelines",
    category: "Safety",
    pages: "6 Pages · Poster Ready",
    size: "Sample Preview",
    icon: "bi-shield-exclamation",
    summary: "Essential grower guidelines for PPE, tank-mixing order, measuring accuracy, and eco-responsible empty container disposal.",
    highlights: ["Standard Jar-Test Mixing Order", "Evening Spray Window for Bio", "Personal Safety Checklist", "Storage & Disposal Standards"]
  }
];

window.PANACEA_GALLERY = [
  { id: "g1", title: "Nashik Export Grape Vineyard Trial", category: "fields", type: "photo", image: "assets/img/gallery-grapes.jpg", caption: "Uniform bunch elongation and clean berry sheen recorded under integrated nutrition." },
  { id: "g2", title: "Pomegranate Orchard Colour & Yield", category: "fields", type: "photo", image: "assets/img/gallery-pomegranate.jpg", caption: "Healthy crack-free fruit set supported by Calcium-Boron and bio-fertilizer protocols." },
  { id: "g3", title: "Quality & Formulation Research Lab", category: "lab", type: "photo", image: "assets/img/hero-lab.jpg", caption: "Precision glassware and analytical testing verifying solubility and stability." },
  { id: "g4", title: "Agronomist Field & Crop Diagnostics", category: "fields", type: "photo", image: "assets/img/rd-lab.jpg", caption: "On-site leaf diagnostics and tailored spray guidance for progressive growers." },
  { id: "g5", title: "Precision Formulation & Stability Lab", category: "facility", type: "photo", image: "assets/img/hero-lab.jpg", caption: "Controlled analytical formulation vessels built for consistent batch purity." },
  { id: "g6", title: "Terraced Vegetable & Orchard Belt", category: "fields", type: "photo", image: "assets/img/about-aerial.jpg", caption: "Aerial overview of lush green farm belts served by Panacea Agro advisory." },
  { id: "g7", title: "Active Vineyard Dew & Canopy Check", category: "fields", type: "photo", image: "assets/img/hero-vineyard.jpg", caption: "Golden-hour vineyard scouting verifying lush canopy protection and foliage vigor." },
  { id: "g8", title: "Drip-Irrigated Vegetable & Orchard Rows", category: "fields", type: "photo", image: "assets/img/hero-orchard.jpg", caption: "Balanced NPK and bio-pesticide care supporting thriving drip-irrigated crop rows." },
  { id: "g9", title: "Seed Quality & Germination Testing", category: "lab", type: "photo", image: "assets/img/prod-seeds.jpg", caption: "Clean seed vigor checks prior to packaging across hybrid vegetable lines." },
  { id: "v1", title: "Bio-Fertilizer Drip Application Guide", category: "videos", type: "video", image: "assets/img/prod-biofertilizer.jpg", duration: "02:45 Demo", caption: "Step-by-step demonstration of preparing and applying microbial solutions safely via drip." },
  { id: "v2", title: "Inside Panacea Quality Testing Workflow", category: "videos", type: "video", image: "assets/img/hero-lab.jpg", duration: "03:20 Tour", caption: "Visual walkthrough of batch sampling, solubility verification, and leak-proof sealing." },
  { id: "v3", title: "Managing Sucking Pests Residue-Free", category: "videos", type: "video", image: "assets/img/prod-biopesticide.jpg", duration: "04:10 Field Talk", caption: "Agronomist tips on timing botanical sprays for maximum canopy protection in vineyards." }
];
