import { useState, useMemo } from 'react'

const CATEGORIES = [
  { key: 'cement', label: 'Cement', emoji: '🏗️' },
  { key: 'steel', label: 'Steel', emoji: '⚙️' },
  { key: 'bricks', label: 'Bricks', emoji: '🧱' },
  { key: 'sand', label: 'Sand & Aggregate', emoji: '🏖️' },
  { key: 'tiles', label: 'Tiles', emoji: '🟫' },
  { key: 'paint', label: 'Paint', emoji: '🎨' },
  { key: 'plumbing', label: 'Plumbing', emoji: '🚿' },
  { key: 'electrical', label: 'Electrical', emoji: '⚡' },
]

const MATERIALS = [
  // ── Cement ──
  { id: 1, name: 'OPC 53', category: 'Cement', grade: '53 Grade', sizes: ['50 kg bag'], unit: 'bag', priceRange: '₹380-450', uses: 'RCC work, high-strength structures, commercial buildings', storage: 'Store in dry, ventilated shed. Stack max 10 bags high on wooden planks.', brand: 'UltraTech, ACC, Ambuja' },
  { id: 2, name: 'PPC', category: 'Cement', grade: 'Portland Pozzolana', sizes: ['50 kg bag'], unit: 'bag', priceRange: '₹350-410', uses: 'General construction, plastering, masonry, sustainable builds', storage: 'Keep away from moisture. Cover with tarpaulin during monsoon.', brand: 'Dalmia, Ramco, JK Lakshmi' },
  { id: 3, name: 'OPC 43', category: 'Cement', grade: '43 Grade', sizes: ['50 kg bag'], unit: 'bag', priceRange: '₹340-400', uses: 'Residential construction, plastering, tile fixing', storage: 'Dry storage mandatory. First-in-first-out rotation.', brand: 'ACC, Ambuja, UltraTech' },

  // ── Steel ──
  { id: 10, name: 'TMT 8mm', category: 'Steel', grade: 'Fe500 / Fe550', sizes: ['8mm × 12m'], unit: 'rod', priceRange: '₹52-58/kg', uses: 'Stirrups, links, light reinforcement, lintels', storage: 'Store on flat surface, keep dry. Avoid contact with soil.', brand: 'Tata Tiscon, JSW, SAIL' },
  { id: 11, name: 'TMT 10mm', category: 'Steel', grade: 'Fe500 / Fe550', sizes: ['10mm × 12m'], unit: 'rod', priceRange: '₹50-56/kg', uses: 'Column reinforcement, window grills, door frames', storage: 'Cover with tarpaulin. Stack horizontally with spacers.', brand: 'Tata Tiscon, JSW Neosteel' },
  { id: 12, name: 'TMT 12mm', category: 'Steel', grade: 'Fe500 / Fe550', sizes: ['12mm × 12m'], unit: 'rod', priceRange: '₹49-55/kg', uses: 'Column main bars, beam top bars, slab reinforcement', storage: 'Keep off ground. Use wooden sleepers. Avoid stacking too high.', brand: 'Tata Tiscon, JSW, SAIL RINL' },
  { id: 13, name: 'TMT 16mm', category: 'Steel', grade: 'Fe500 / Fe550', sizes: ['16mm × 12m'], unit: 'rod', priceRange: '₹48-54/kg', uses: 'Main column bars, heavy beams, foundation piles', storage: 'Heavy rods - use proper stacking frames. Check for rust regularly.', brand: 'Tata Tiscon, JSW, SAIL' },
  { id: 14, name: 'TMT 20mm', category: 'Steel', grade: 'Fe500 / Fe550', sizes: ['20mm × 12m'], unit: 'rod', priceRange: '₹47-53/kg', uses: 'Main column bars for high-rise, pile caps, heavy structures', storage: 'Heavy load - reinforced stacking only. PPE required for handling.', brand: 'SAIL, Tata Tiscon, JSW' },
  { id: 15, name: 'TMT 25mm', category: 'Steel', grade: 'Fe550D', sizes: ['25mm × 12m'], unit: 'rod', priceRange: '₹46-52/kg', uses: 'Primary structural columns, seismic zones, high-rise cores', storage: 'Maximum weight - heavy equipment for stacking. Monitor for bending.', brand: 'SAIL, Tata Tiscon' },

  // ── Bricks ──
  { id: 20, name: 'Red Clay Bricks', category: 'Bricks', grade: 'Class I / II', sizes: ['230×115×75mm'], unit: 'piece', priceRange: '₹6-12/piece', uses: 'Traditional masonry, load-bearing walls, boundary walls', storage: 'Stack on firm ground in 3-4 rows. Alternate header-stretcher pattern.', brand: 'Local kilns, IBTL' },
  { id: 21, name: 'Fly Ash Bricks', category: 'Bricks', grade: '7.5 MPa', sizes: ['230×115×75mm'], unit: 'piece', priceRange: '₹5-9/piece', uses: 'Eco-friendly construction, partition walls, non-load bearing', storage: 'Stack on pallets. Keep dry - fly ash bricks are water-sensitive.', brand: 'ACC, UltraTech, local mfg' },
  { id: 22, name: 'AAC Blocks', category: 'Bricks', grade: 'Grade I (4 MPa)', sizes: ['600×200×200mm', '600×200×150mm'], unit: 'block', priceRange: '₹55-85/block', uses: 'Lightweight partition walls, thermal insulation, earthquake zones', storage: 'Keep under cover. Stack max 3 layers. Handle with gloves.', brand: 'Aerocon, Siporex, Biltech' },
  { id: 23, name: 'Concrete Solid Blocks', category: 'Bricks', grade: '4-6 MPa', sizes: ['400×200×200mm'], unit: 'block', priceRange: '₹40-65/block', uses: 'Load-bearing walls, compound walls, foundations', storage: 'Stack on level surface. Cover with polythene if raining.', brand: 'Local mfg, ACC' },
  { id: 24, name: 'Concrete Hollow Blocks', category: 'Bricks', grade: '3.5-5 MPa', sizes: ['400×200×200mm'], unit: 'block', priceRange: '₹35-55/block', uses: 'Partition walls, infill panels, faster construction', storage: 'Stack with voids aligned. Check for chipped edges on delivery.', brand: 'Local mfg' },

  // ── Sand & Aggregate ──
  { id: 30, name: 'River Sand', category: 'Sand & Aggregate', grade: 'Zone II / III', sizes: ['Fine aggregate'], unit: 'cubic ft', priceRange: '₹55-80/cft', uses: 'Concrete mixing, plastering, mortar, RCC work', storage: 'Cover with tarpaulin. Keep away from construction debris. Test for silt content.', brand: 'N/A (natural source)' },
  { id: 31, name: 'M-Sand', category: 'Sand & Aggregate', grade: 'Grade I', sizes: ['Fine aggregate'], unit: 'cubic ft', priceRange: '₹45-65/cft', uses: 'Concrete, plastering (eco-friendly alternative to river sand)', storage: 'Store on raised platform. Cover to prevent contamination.', brand: 'L&T, TAFE, local mfg' },
  { id: 32, name: 'Plastering Sand', category: 'Sand & Aggregate', grade: 'Fine, washed', sizes: ['Fine aggregate'], unit: 'cubic ft', priceRange: '₹50-70/cft', uses: 'Wall plastering, tile grout, finishing work', storage: 'Washed and screened. Keep dry and covered.', brand: 'Local mfg' },
  { id: 33, name: '10mm Aggregate', category: 'Sand & Aggregate', grade: 'IS 383', sizes: ['10mm'], unit: 'cubic ft', priceRange: '₹55-75/cft', uses: 'Column & beam concrete, tile flooring bedding', storage: 'Stack on clean surface. Separate from sand to avoid mixing.', brand: 'Local crusher' },
  { id: 34, name: '20mm Aggregate', category: 'Sand & Aggregate', grade: 'IS 383', sizes: ['20mm'], unit: 'cubic ft', priceRange: '₹50-70/cft', uses: 'RCC slabs, foundations, road sub-base, PCC', storage: 'Larger stones - stack carefully. Keep separate by size.', brand: 'Local crusher' },
  { id: 35, name: '40mm Aggregate', category: 'Sand & Aggregate', grade: 'IS 383', sizes: ['40mm'], unit: 'cubic ft', priceRange: '₹45-65/cft', uses: 'Foundation PCC, road base, drainage layers', storage: 'Largest size - stable stacking required.', brand: 'Local crusher' },
  { id: 36, name: 'Crushed Stone Dust', category: 'Sand & Aggregate', grade: 'IS 383', sizes: ['Fine (<4.75mm)'], unit: 'cubic ft', priceRange: '₹40-60/cft', uses: 'Paver block base, road filling, leveling', storage: 'Cover to prevent clay contamination.', brand: 'Local crusher' },
  { id: 37, name: 'Grit (Stone Chips)', category: 'Sand & Aggregate', grade: 'IS 383', sizes: ['6mm-12mm'], unit: 'cubic ft', priceRange: '₹50-70/cft', uses: 'Mosaic flooring, decorative concrete, precast', storage: 'Dry storage. Label sizes clearly.', brand: 'Local crusher' },

  // ── Tiles ──
  { id: 40, name: 'Vitrified 600×1200', category: 'Tiles', grade: 'Double charge', sizes: ['600×1200mm'], unit: 'sq.ft', priceRange: '₹85-180/sq.ft', uses: 'Living room, bedrooms, office flooring, high-traffic areas', storage: 'Store upright in racks. Do not stack flat - risk of breakage.', brand: 'Kajaria, Somany, Orientbell' },
  { id: 41, name: 'Vitrified 800×800', category: 'Tiles', grade: 'Double charge / GVT', sizes: ['800×800mm'], unit: 'sq.ft', priceRange: '₹90-200/sq.ft', uses: 'Living areas, hallways, large format modern flooring', storage: 'Stack with spacers. Max 8-10 tiles per stack.', brand: 'Kajaria, Johnson, Viglacera' },
  { id: 42, name: 'Ceramic 300×300', category: 'Tiles', grade: 'Glazed', sizes: ['300×300mm', '300×600mm'], unit: 'sq.ft', priceRange: '₹40-90/sq.ft', uses: 'Bathroom walls, kitchen backsplash, balcony flooring', storage: 'Box storage recommended. Keep dry.', brand: 'Somany, Kajaria, Nitco' },
  { id: 43, name: 'Granite Slabs', category: 'Tiles', grade: 'Premium / Commercial', sizes: ['Custom cut'], unit: 'sq.ft', priceRange: '₹120-500/sq.ft', uses: 'Kitchen countertops, flooring, staircases, premium interiors', storage: 'Vertical storage only. Use racks with padding.', brand: 'Local quarries, Rajasthan, Karnataka' },
  { id: 44, name: 'Marble Slabs', category: 'Tiles', grade: 'Makrana / Italian', sizes: ['Custom cut'], unit: 'sq.ft', priceRange: '₹200-2,000/sq.ft', uses: 'Flooring in premium areas, temple floors, luxury interiors', storage: 'Vertical on padded racks. Avoid acid-based cleaners nearby.', brand: 'Makrana, Carrara, local quarries' },

  // ── Paint ──
  { id: 50, name: 'Emulsion Paint', category: 'Paint', grade: 'Premium / Economy', sizes: ['1L', '4L', '10L', '20L'], unit: 'litre', priceRange: '₹180-400/L', uses: 'Interior walls, ceilings. Washable, low VOC, smooth finish.', storage: 'Tightly sealed. Store below 35°C. Do not freeze.', brand: 'Asian Paints, Berger, Nerolac' },
  { id: 51, name: 'Distemper Paint', category: 'Paint', grade: 'Acrylic / Synthetic', sizes: ['1L', '4L', '10L', '20L'], unit: 'litre', priceRange: '₹90-180/L', uses: 'Interior walls (budget option). Not washable.', storage: 'Keep away from extreme heat. Use within shelf life.', brand: 'Asian Paints, Dulux, Birla' },
  { id: 52, name: 'Primer (PVA)', category: 'Paint', grade: 'Water-based', sizes: ['1L', '4L', '10L'], unit: 'litre', priceRange: '₹80-150/L', uses: 'Pre-paint surface preparation for walls and wood', storage: 'Seal tightly. Use within 12 months of manufacture.', brand: 'Asian Paints, Berger, JK' },
  { id: 53, name: 'Wall Putty', category: 'Paint', grade: 'White / Acrylic', sizes: ['1kg', '5kg', '20kg', '40kg'], unit: 'kg', priceRange: '₹20-45/kg', uses: 'Wall surface leveling before paint. Fills pores and cracks.', storage: 'Dry storage only. Use within 6-8 months.', brand: 'Birla White, JK Wall Putty' },

  // ── Plumbing ──
  { id: 60, name: 'PVC Pipe (4" / 3" / 2")', category: 'Plumbing', grade: 'Schedule 40', sizes: ['½" to 4"'], unit: 'piece', priceRange: '₹60-350/piece', uses: 'Drainage, vent pipes, underground sewage', storage: 'Horizontal stacking on flat surface. Avoid direct sun.', brand: 'Astral, Finolex, Supreme' },
  { id: 61, name: 'CPVC Pipe', category: 'Plumbing', grade: 'ASTM / IS 14982', sizes: ['½" to 2"'], unit: 'piece', priceRange: '₹80-300/piece', uses: 'Hot & cold water supply lines in buildings', storage: 'Keep away from sharp objects. Store flat.', brand: 'Astral, Finolex, Ashirvad' },
  { id: 62, name: 'GI Pipe', category: 'Plumbing', grade: 'Medium / Heavy', sizes: ['½" to 2"'], unit: 'piece', priceRange: '₹200-600/piece', uses: 'Water supply, gas lines, industrial plumbing', storage: 'Vertical storage recommended. Check for threading damage.', brand: 'Tata, Jindal, Zenith' },
  { id: 63, name: 'PVC Fittings Set', category: 'Plumbing', grade: 'ISI marked', sizes: ['Various'], unit: 'set', priceRange: '₹150-800/set', uses: 'Elbows, tees, couplings, bends for pipe connections', storage: 'Sort by size. Keep in dry containers.', brand: 'Astral, Finolex, Prince' },

  // ── Electrical ──
  { id: 70, name: 'Copper Wire 1.5 sqmm', category: 'Electrical', grade: 'FR / FRLS', sizes: ['90m roll', '180m roll'], unit: 'roll', priceRange: '₹800-1,400/roll', uses: 'Light circuits, fan connections, small appliances', storage: 'Store on wooden spools. Keep dry. Avoid mechanical damage.', brand: 'Polycab, Havells, Finolex' },
  { id: 71, name: 'Copper Wire 2.5 sqmm', category: 'Electrical', grade: 'FR / FRLS', sizes: ['90m roll', '180m roll'], unit: 'roll', priceRange: '₹1,200-2,000/roll', uses: 'Power circuits, AC lines, heavy appliance wiring', storage: 'Same as 1.5 sqmm. Label gauge clearly.', brand: 'Polycab, Havells, Finolex' },
  { id: 72, name: 'Copper Wire 4 sqmm', category: 'Electrical', grade: 'FR / FRLS', sizes: ['90m roll'], unit: 'roll', priceRange: '₹1,800-3,000/roll', uses: 'Main distribution lines, sub-main circuits, heavy loads', storage: 'Heavy rolls - store on proper spool racks.', brand: 'Polycab, Havells, KEI' },
  { id: 73, name: 'PVC Conduit Pipe', category: 'Electrical', grade: 'ISI marked', sizes: ['20mm', '25mm', '32mm'], unit: 'piece', priceRange: '₹40-120/piece', uses: 'Protecting electrical wires in walls and ceilings', storage: 'Horizontal stacking. Avoid bending beyond 90°.', brand: 'BEC, Modi, Polycab' },
  { id: 74, name: 'MCB (Single Pole)', category: 'Electrical', grade: '6kA / 10kA', sizes: ['6A to 63A'], unit: 'piece', priceRange: '₹80-350/piece', uses: 'Circuit protection for individual circuits', storage: 'Keep in original packaging. Avoid moisture.', brand: 'Siemens, ABB, Havells, Legrand' },
  { id: 75, name: 'Switch & Socket', category: 'Electrical', grade: 'Modular / Conventional', sizes: ['Various'], unit: 'piece', priceRange: '₹40-300/piece', uses: 'Light switches, power sockets, data points', storage: 'Boxed storage. Keep accessories organized by type.', brand: 'Anchor, Havells, Legrand' },
]

export default function MaterialCatalog({ onAddToProject }) {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')
  const [selectedMaterial, setSelectedMaterial] = useState(null)

  const filtered = useMemo(() => {
    let items = MATERIALS
    if (activeCategory !== 'all') {
      const catKey = activeCategory
      const catLabel = CATEGORIES.find(c => c.key === catKey)?.label
      items = items.filter(m => m.category === catLabel)
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      items = items.filter(m =>
        m.name.toLowerCase().includes(q) ||
        m.category.toLowerCase().includes(q) ||
        m.brand.toLowerCase().includes(q) ||
        m.uses.toLowerCase().includes(q)
      )
    }
    return items
  }, [searchQuery, activeCategory])

  return (
    <div className="min-h-screen bg-cream pb-8">
      {/* Header */}
      <div className="bg-paper px-5 pt-6 pb-4 rounded-b-[2rem]">
        <h1 className="text-xl font-bold text-ink">📦 Material Catalog</h1>
        <p className="text-xs text-muted mt-0.5">Indian Construction Materials Knowledge Base</p>

        {/* Search */}
        <div className="mt-4 relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted text-sm">🔍</span>
          <input
            type="text"
            placeholder="Search materials, brands, uses..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full bg-white rounded-xl pl-9 pr-4 py-2.5 text-sm text-ink placeholder:text-gray-400 border-0"
          />
        </div>

        {/* Category tabs */}
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1 -mx-5 px-5 scrollbar-hide">
          <button
            onClick={() => setActiveCategory('all')}
            className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
              activeCategory === 'all' ? 'text-white' : 'bg-cream text-ink'
            }`}
            style={activeCategory === 'all' ? { backgroundColor: '#C85A3E' } : {}}
          >
            All
          </button>
          {CATEGORIES.map(cat => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-colors flex items-center gap-1 ${
                activeCategory === cat.key ? 'text-white' : 'bg-cream text-ink'
              }`}
              style={activeCategory === cat.key ? { backgroundColor: '#C85A3E' } : {}}
            >
              <span>{cat.emoji}</span>
              <span className="whitespace-nowrap">{cat.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 mt-4">
        {/* Results count */}
        <p className="text-xs text-muted mb-2 px-1">
          {filtered.length} material{filtered.length !== 1 ? 's' : ''} found
        </p>

        {/* Material cards */}
        <div className="space-y-3">
          {filtered.map(mat => (
            <div
              key={mat.id}
              onClick={() => setSelectedMaterial(mat)}
              className="bg-white rounded-2xl p-4 shadow-sm active:scale-[0.98] transition-transform cursor-pointer"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-bold text-ink truncate">{mat.name}</h3>
                    <span className="flex-shrink-0 text-[10px] bg-cream px-2 py-0.5 rounded-full text-muted font-medium">
                      {mat.category}
                    </span>
                  </div>
                  {mat.grade && (
                    <p className="text-xs text-muted mt-0.5">{mat.grade}</p>
                  )}
                </div>
                <span className="text-xs font-bold text-terracotta whitespace-nowrap ml-2">
                  {mat.priceRange}
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5 mt-2.5">
                {mat.sizes.map(s => (
                  <span key={s} className="text-[10px] bg-cream px-2 py-0.5 rounded-full text-muted">
                    {s}
                  </span>
                ))}
                <span className="text-[10px] bg-cream px-2 py-0.5 rounded-full text-muted">
                  / {mat.unit}
                </span>
              </div>

              <p className="text-xs text-muted mt-2 line-clamp-2 leading-relaxed">{mat.uses}</p>

              <div className="flex items-center justify-between mt-3">
                <span className="text-[10px] text-muted">🏷️ {mat.brand}</span>
                <button
                  onClick={e => {
                    e.stopPropagation()
                    onAddToProject?.(mat)
                  }}
                  className="text-xs font-medium text-white px-3 py-1.5 rounded-lg transition-colors"
                  style={{ backgroundColor: '#C85A3E' }}
                >
                  + Add to project
                </button>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-12">
            <span className="text-4xl">🔍</span>
            <p className="text-sm text-muted mt-2">No materials found</p>
            <p className="text-xs text-muted mt-1">Try a different search term</p>
          </div>
        )}
      </div>

      {/* Material detail modal */}
      {selectedMaterial && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
          <div className="absolute inset-0 bg-black/40" onClick={() => setSelectedMaterial(null)} />
          <div className="relative bg-paper rounded-t-[2rem] sm:rounded-2xl w-full max-w-lg max-h-[85vh] overflow-y-auto m-0 sm:m-4 shadow-xl">
            {/* Handle bar (mobile) */}
            <div className="sticky top-0 bg-paper px-5 pt-4 pb-3 z-10 flex items-center justify-between border-b border-gray-100">
              <h2 className="text-lg font-bold text-ink">{selectedMaterial.name}</h2>
              <button onClick={() => setSelectedMaterial(null)} className="w-8 h-8 flex items-center justify-center rounded-full bg-cream text-ink text-sm">
                ✕
              </button>
            </div>

            <div className="p-5 space-y-4">
              {/* Badges */}
              <div className="flex flex-wrap gap-2">
                <span className="text-xs bg-terracotta/10 text-terracotta px-3 py-1 rounded-full font-medium">
                  {selectedMaterial.category}
                </span>
                {selectedMaterial.grade && (
                  <span className="text-xs bg-cream text-ink px-3 py-1 rounded-full font-medium">
                    {selectedMaterial.grade}
                  </span>
                )}
                <span className="text-xs bg-green-50 text-green-700 px-3 py-1 rounded-full font-medium">
                  {selectedMaterial.priceRange}
                </span>
              </div>

              {/* Specs grid */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white rounded-xl p-3">
                  <p className="text-[10px] text-muted uppercase tracking-wide">Sizes</p>
                  <div className="flex flex-wrap gap-1 mt-1.5">
                    {selectedMaterial.sizes.map(s => (
                      <span key={s} className="text-xs bg-cream px-2 py-0.5 rounded-md text-ink">{s}</span>
                    ))}
                  </div>
                </div>
                <div className="bg-white rounded-xl p-3">
                  <p className="text-[10px] text-muted uppercase tracking-wide">Unit</p>
                  <p className="text-sm font-medium text-ink mt-1.5">per {selectedMaterial.unit}</p>
                </div>
              </div>

              {/* Uses */}
              <div className="bg-white rounded-xl p-4">
                <p className="text-[10px] text-muted uppercase tracking-wide mb-1.5">Common Uses</p>
                <p className="text-sm text-ink leading-relaxed">{selectedMaterial.uses}</p>
              </div>

              {/* Storage tips */}
              <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
                <p className="text-[10px] text-yellow-700 uppercase tracking-wide mb-1.5 font-medium">📦 Storage Tips</p>
                <p className="text-sm text-yellow-900 leading-relaxed">{selectedMaterial.storage}</p>
              </div>

              {/* Brands */}
              <div className="bg-white rounded-xl p-4">
                <p className="text-[10px] text-muted uppercase tracking-wide mb-1.5">Popular Brands</p>
                <p className="text-sm text-ink font-medium">{selectedMaterial.brand}</p>
              </div>

              <button
                onClick={() => {
                  onAddToProject?.(selectedMaterial)
                  setSelectedMaterial(null)
                }}
                className="w-full py-3 rounded-xl text-white font-semibold text-sm active:scale-[0.98] transition-transform"
                style={{ backgroundColor: '#C85A3E' }}
              >
                + Add to Project
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
