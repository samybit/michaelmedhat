export interface Project {
  id: string;
  title: string;
  category: 'kitchens' | 'bathrooms' | 'apartments' | 'bedrooms';
  categoryLabel: string;
  location: string;
  year: string;
  tagline: string;
  description: string;
  concept: string;
  materials: string[];
  specs: { label: string; value: string }[];
  imageUrl: string;
  secondaryImageUrl: string;
  isFeatured: boolean;
}

export const CATEGORIES = [
  { id: 'kitchens', name: 'Kitchens', description: 'Culinary sanctuaries that balance functional precision with tactile warmth.' },
  { id: 'bathrooms', name: 'Bathrooms', description: 'Tranquil wet rooms crafted from natural stone and cedar wood, designed for restorative pause.' },
  { id: 'apartments', name: 'Apartments', description: 'Residential scales reimagined through asymmetrical layouts, sliding panels, and negative space.' },
  { id: 'bedrooms', name: 'Bedrooms', description: 'Restful cocoons dominated by soft linen layers, floating panels, and low-profile wood.' },
] as const;

export const portfolioData: Project[] = [
  {
    id: 'nordic-plaster-kitchen',
    title: 'The Nordic Plaster Kitchen',
    category: 'kitchens',
    categoryLabel: 'Kitchens',
    location: 'Copenhagen, Denmark',
    year: '2025',
    tagline: 'An exercise in soft tactile simplicity and light oak.',
    description: 'Designed as the heart of a seaside family residence, this kitchen project strips away excessive cabinetry in favor of breathable wall spaces finished in raw clay plaster. Light-reflecting oak fronts feature integrated pocket pulls, while a central worktop of honed sand-coloured limestone anchors the space. Natural daylight wraps around the curved plaster corners, softening shadows throughout the day.',
    concept: 'Harmonizing cool Scandinavian minimalism with Japanese wabi-sabi tactile warmth, using native timbers and local stone slabs.',
    materials: ['Sanded White Oak', 'Lime Plaster', 'Honed Jura Limestone', 'Patinated Brass'],
    specs: [
      { label: 'Total Footprint', value: '28 m²' },
      { label: 'Timber Source', value: 'Danish Fyn Ash & White Oak' },
      { label: 'Surface Finish', value: 'Natural White Pigment Oil' },
      { label: 'Hardware', value: 'Concealed Soft-Close Pivot' }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    secondaryImageUrl: 'https://images.unsplash.com/photo-1556912173-3bb406ef7e77?auto=format&fit=crop&w=1200&q=80',
    isFeatured: true
  },
  {
    id: 'monolithic-travertine-kitchen',
    title: 'Monolithic Travertine Kitchen',
    category: 'kitchens',
    categoryLabel: 'Kitchens',
    location: 'Kyoto, Japan',
    year: '2025',
    tagline: 'Sculptural stone interventions within an active kitchen space.',
    description: 'This kitchen revolves around a singular 4.2-meter monolithic island of Italian travertine stone. The stone is left unfilled and lightly brushed to emphasize its geological history. To balance the heavy weight of the stone, the surrounding tall cabinets are clad in deep fumed oak, establishing a strong, dark charcoal backdrop. A custom brass lighting bar floats delicately overhead, mimicking the island’s silhouette.',
    concept: 'Introducing large-scale natural volumes into domestic settings, allowing the weight of the stone to guide the room\'s flow.',
    materials: ['Unfilled Italian Travertine', 'Fumed Oak', 'Brushed Acid-Washed Brass', 'Matte Clay Plaster'],
    specs: [
      { label: 'Total Footprint', value: '34 m²' },
      { label: 'Island Weight', value: '1.2 Tons (Engineered Support)' },
      { label: 'Stone Finish', value: 'Matte Brushed, Water-Repellent Seal' },
      { label: 'Appliances', value: 'Gaggenau Integrated Series' }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80',
    secondaryImageUrl: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
    isFeatured: false
  },
  {
    id: 'serene-spa-sanctuary',
    title: 'Serene Spa Sanctuary',
    category: 'bathrooms',
    categoryLabel: 'Bathrooms',
    location: 'Stockholm, Sweden',
    year: '2024',
    tagline: 'A wet room designed to encourage slowness and quiet contemplation.',
    description: 'This bathroom is conceptualized as a modern bathhouse, prioritizing atmospheric qualities over standard tiling grids. Walls and floors are seamlessly coated in warm sand-toned microcement. A custom oval stone tub sits against a large architectural window looking out into a private cedar courtyard, merging interior bathing with the changing outdoor seasons. Subtle LED coves illuminate the soft texture of the walls.',
    concept: 'Designing a space of sanctuary where the transition between water, timber, and concrete creates a tactile bathing experience.',
    materials: ['Honed Sandstone Tub', 'Cream Microcement', 'Aromatic Red Cedarwood', 'Satin Nickel'],
    specs: [
      { label: 'Total Footprint', value: '16 m²' },
      { label: 'Water Systems', value: 'Thermostatic Rain Canopy' },
      { label: 'Timber Elements', value: 'Untreated Cedar Slats (Moisture Resistant)' },
      { label: 'Lighting', value: '2700K Low-Voltage Warm LED Cove' }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80',
    secondaryImageUrl: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80',
    isFeatured: true
  },
  {
    id: 'minimalist-bamboo-washroom',
    title: 'Minimalist Bamboo Washroom',
    category: 'bathrooms',
    categoryLabel: 'Bathrooms',
    location: 'Aarhus, Denmark',
    year: '2026',
    tagline: 'Linear timber detailing meets local Scandinavian granite.',
    description: 'Formed of intersecting geometric volumes, this washroom relies on clean vertical bamboo slats to partition the layout without blocking light. A bespoke sink carved from a single piece of dark Swedish granite contrasts against the light bamboo wall screens. Water controls are minimal, flush-mounted pins of gunmetal finish, emphasizing the purity of the surrounding surfaces.',
    concept: 'Juxtaposing vertical linear wooden screens with dark monolithic stone elements to create visual rhythm.',
    materials: ['Natural Bamboo Panels', 'Swedish Black Granite', 'Gunmetal Fittings', 'Waterproof Plaster'],
    specs: [
      { label: 'Total Footprint', value: '12 m²' },
      { label: 'Sink Design', value: 'Bespoke Block-Carved Granite' },
      { label: 'Bamboo Treatment', value: 'Steam-treated, Water-Repellent Seal' },
      { label: 'Ventilation', value: 'Concealed Silent Extraction System' }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=1200&q=80',
    secondaryImageUrl: 'https://images.unsplash.com/photo-1620626011160-9928f1b9b630?auto=format&fit=crop&w=1200&q=80',
    isFeatured: false
  },
  {
    id: 'wabi-sabi-loft',
    title: 'The Wabi-Sabi Loft',
    category: 'apartments',
    categoryLabel: 'Apartments',
    location: 'Munich, Germany',
    year: '2025',
    tagline: 'A residential restoration embracing natural textures and low-profile living.',
    description: 'This apartment redesign transforms a cold post-industrial loft into a quiet, warm residence. The concrete floor is finished in a light clay screed, and structural pillars are coated with soft textured stucco. Furniture is kept intentionally low to the ground to expand the verticality of the space, using linen sofas, low solid-oak benches, and oversized paper pendant lamps. Woven rush mats define dedicated resting areas.',
    concept: 'Reclaiming modern structures through organic, low-impact wabi-sabi interiors that cultivate a feeling of calm and retreat.',
    materials: ['Clay Screed Flooring', 'Textured Stucco Plaster', 'Flax Linen upholstery', 'Washi Paper Lighting'],
    specs: [
      { label: 'Total Footprint', value: '98 m²' },
      { label: 'Ceiling Height', value: '3.6 meters' },
      { label: 'Textiles', value: 'Unbleached Organic Belgian Linen' },
      { label: 'Lighting Layout', value: 'Isamu Noguchi Akari Series' }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80',
    secondaryImageUrl: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
    isFeatured: true
  },
  {
    id: 'copenhagen-pied-a-terre',
    title: 'Copenhagen Pied-à-Terre',
    category: 'apartments',
    categoryLabel: 'Apartments',
    location: 'Copenhagen, Denmark',
    year: '2024',
    tagline: 'A warm, compact home layout styled for an art collector.',
    description: 'In this historical apartment, space-saving layouts are achieved through custom-made sliding doors inspired by Japanese shoji screens, wrapped in fine cotton textile. The walls are finished in a muted warm-white clay that absorbs bright Nordic daylight rather than reflecting it harshly. A select array of vintage furniture is carefully placed to provide ample visual clearance and emphasize the negative spaces.',
    concept: 'Employing mobile light partitions and warm plaster to establish fluid zoning in compact historical interiors.',
    materials: ['Ash Wood Screens', 'Cotton Gauze Panels', 'Clay Wash Paint', 'Honed Limestone Flooring'],
    specs: [
      { label: 'Total Footprint', value: '62 m²' },
      { label: 'Partition Type', value: 'Top-hung Shoji Sliding tracks' },
      { label: 'Acoustics', value: 'Sub-floor acoustic cork insulation' },
      { label: 'Heating', value: 'Underfloor Hydronic Loop' }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
    secondaryImageUrl: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80',
    isFeatured: false
  },
  {
    id: 'linen-canopy-sanctuary',
    title: 'Linen Canopy Sanctuary',
    category: 'bedrooms',
    categoryLabel: 'Bedrooms',
    location: 'Oslo, Norway',
    year: '2025',
    tagline: 'An airy bedroom layered in unrefined textiles and neutral tones.',
    description: 'This bedroom project emphasizes sleep hygiene and sensory decompression. The bed frame is custom-crafted from native pine wood and sits only 12 centimeters off the floor. Floating ivory linen panels serve as window dressings and soft room dividers, diffusing direct southern light into a gentle glow. The walls are textured with sand-infused plaster, echoing the surrounding forest landscapes.',
    concept: 'Using layers of soft-washed textiles and low-level structures to quiet the mind and reduce environmental noise.',
    materials: ['Unrefined Pine Wood', 'Flax Linen Canopy', 'Sand-Infused Plaster', 'Woven Sisal Rugs'],
    specs: [
      { label: 'Total Footprint', value: '22 m²' },
      { label: 'Bed Frame', value: 'Custom 12cm Low-Profile Platform' },
      { label: 'Wall Finish', value: 'Natural Lime-Sand Stucco' },
      { label: 'Curtain Drop', value: 'Ceiling-recessed linen folds' }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80',
    secondaryImageUrl: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1200&q=80',
    isFeatured: true
  },
  {
    id: 'earthy-retreat',
    title: 'The Earthy Retreat',
    category: 'bedrooms',
    categoryLabel: 'Bedrooms',
    location: 'Gothenburg, Sweden',
    year: '2024',
    tagline: 'A protective room design utilizing warm clay and timber.',
    description: 'The Earthy Retreat challenges the notion that bedrooms must be bright white. Using a rich palette of deep espresso and natural terracotta clays, the walls envelop the bed in warmth. To prevent the dark colors from feeling heavy, the ceiling is kept in a soft alabaster plaster, and a large horizontal oak ledge provides space for pottery and books, drawing the eye across the room.',
    concept: 'Creating a dark, tactile, cave-like sleeping space that fosters a deep sense of enclosure and physical security.',
    materials: ['Terracotta Lime Stucco', 'Fumed Oak Ledge', 'Bouclé Wool Blankets', 'Muted Copper Accents'],
    specs: [
      { label: 'Total Footprint', value: '18 m²' },
      { label: 'Wall Paint', value: 'Washed Clay pigment plaster' },
      { label: 'Mattress Support', value: 'Integrated timber slat grid' },
      { label: 'Acoustic Rating', value: 'NRC 0.65 acoustic ceiling wash' }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1617806118233-18e1db207f62?auto=format&fit=crop&w=1200&q=80',
    secondaryImageUrl: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80',
    isFeatured: false
  }
];

export const philosophyText = {
  quote: "Beauty is found in the unadorned, the asymmetrical, and the space left quiet.",
  intro: "Evelyn Sterling is a fine arts graduate whose design methodology sits at the precise intersection of physical art and interior architecture. Rejecting the cold industrial trends of modern brutalism, her practice champions a design philosophy centered on warmth, breathability, and tactile honesty.",
  points: [
    {
      title: "Asymmetric Balance",
      description: "Steering away from rigid symmetry in favor of natural balances. Off-center groupings, uneven textures, and floating lines invite the eye to explore rather than command it to conform."
    },
    {
      title: "Tactile Honesty",
      description: "Surfaces are left in their organic states: lime wash plaster that catches daylight, unpolished travertine, brushed white oak, and hand-loomed flax linens that soften with age."
    },
    {
      title: "Active Negative Space",
      description: "Whitespace is not empty space; it is a design element in its own right. We leave walls blank and corners open to allow architectural lines to breathe and light to pool naturally."
    }
  ]
};
