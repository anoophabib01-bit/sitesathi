import { useState, useMemo } from "react";

const TRADES = [
  "Mason",
  "Carpenter",
  "Plumber",
  "Electrician",
  "Bar Bender",
  "Painter",
  "General Worker",
  "Contractor",
];

const CATEGORIES = [
  "Earthwork",
  "PCC",
  "RCC",
  "Masonry",
  "Plaster",
  "Flooring",
  "Painting",
  "Plumbing",
  "Electrical",
  "Others",
];

const PHASES = [
  "Excavation",
  "Foundation",
  "Structure",
  "Finishing",
];

const PHASE_WEEKS = {
  Excavation: "Week 1-2",
  Foundation: "Week 2-3",
  Structure: "Week 3-5",
  Finishing: "Week 9-12",
};

const CATEGORY_PHASE_MAP = {
  Earthwork: "Excavation",
  PCC: "Foundation",
  RCC: "Structure",
  Masonry: "Structure",
  Plaster: "Finishing",
  Flooring: "Finishing",
  Painting: "Finishing",
  Plumbing: "Finishing",
  Electrical: "Finishing",
  Others: "Finishing",
};

const DEFAULT_BOQ = [
  {
    sno: 1,
    description: "Earthwork Excavation (footing)",
    unit: "cum",
    qty: 120,
    rate: 350,
    category: "Earthwork",
    trades: ["General Worker", "Contractor"],
  },
  {
    sno: 2,
    description: "PCC under footing & plinth",
    unit: "sqm",
    qty: 85,
    rate: 320,
    category: "PCC",
    trades: ["General Worker"],
  },
  {
    sno: 3,
    description: "RCC in footing & columns",
    unit: "cum",
    qty: 18,
    rate: 9500,
    category: "RCC",
    trades: ["Contractor", "Bar Bender"],
  },
  {
    sno: 4,
    description: "RCC in GF+1 slab & beams",
    unit: "cum",
    qty: 22,
    rate: 9000,
    category: "RCC",
    trades: ["Contractor", "Bar Bender"],
  },
  {
    sno: 5,
    description: "Brickwork (230mm thick)",
    unit: "sqm",
    qty: 480,
    rate: 420,
    category: "Masonry",
    trades: ["Mason"],
  },
  {
    sno: 6,
    description: "Internal plaster (12mm)",
    unit: "sqm",
    qty: 1100,
    rate: 145,
    category: "Plaster",
    trades: ["Mason"],
  },
  {
    sno: 7,
    description: "External plaster (18mm)",
    unit: "sqm",
    qty: 550,
    rate: 165,
    category: "Plaster",
    trades: ["Mason"],
  },
  {
    sno: 8,
    description: "Vitrified tile flooring (800x800)",
    unit: "sqm",
    qty: 90,
    rate: 480,
    category: "Flooring",
    trades: ["Carpenter"],
  },
  {
    sno: 9,
    description: "Bathroom ceramic tiling",
    unit: "sqm",
    qty: 24,
    rate: 550,
    category: "Flooring",
    trades: ["Carpenter"],
  },
  {
    sno: 10,
    description: "Primer + 2 coat emulsion painting",
    unit: "sqm",
    qty: 1650,
    rate: 52,
    category: "Painting",
    trades: ["Painter"],
  },
  {
    sno: 11,
    description: "Plumbing & sanitary (8 points)",
    unit: "nos",
    qty: 8,
    rate: 8500,
    category: "Plumbing",
    trades: ["Plumber"],
  },
  {
    sno: 12,
    description: "Electrical wiring & fixtures",
    unit: "points",
    qty: 65,
    rate: 650,
    category: "Electrical",
    trades: ["Electrician"],
  },
];

const UNITS = ["cum", "sqm", "kg", "nos", "ltr", "cft", "rm", "mts"];

function calculateBuiltUpArea(plotArea, floors, far = 1.75) {
  return Math.round(plotArea * far * floors);
}

function estimateDaysPerItem(item) {
  const multipliers = {
    cum: 3,
    sqm: 0.05,
    kg: 0.01,
    nos: 0.3,
    ltr: 0.1,
    cft: 0.03,
    rm: 0.15,
    mts: 0.2,
  };
  const m = multipliers[item.unit] || 0.1;
  const days = Math.max(1, Math.round(item.qty * m));
  return days;
}

function getPhaseForItem(category) {
  return CATEGORY_PHASE_MAP[category] || "Finishing";
}

function parseExcelText(text) {
  const lines = text.trim().split("\n").filter((l) => l.trim());
  const items = [];
  for (let i = 0; i < lines.length; i++) {
    const parts = lines[i].split("\t");
    const qty = parseFloat(parts[2]);
    const rate = parseFloat(parts[3]);
    if (!isNaN(qty) && !isNaN(rate)) {
      items.push({
        sno: items.length + 1,
        description: parts[0] || "",
        unit: parts[1] || "nos",
        qty: qty || 0,
        rate: rate || 0,
        category: "Others",
        trades: [],
      });
    }
  }
  return items;
}

function formatCurrency(amount) {
  if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(2)}L`;
  }
  return `₹${amount.toLocaleString("en-IN")}`;
}

const STEPS = [
  { label: "Project Basics", icon: "🏠" },
  { label: "BOQ Data", icon: "📋" },
  { label: "Trade Assign", icon: "👷" },
  { label: "Review & Import", icon: "✅" },
];

export default function ArchitectImporter({ onImportComplete }) {
  const [step, setStep] = useState(0);
  const [project, setProject] = useState({
    name: "",
    plotWidth: 40,
    plotLength: 30,
    floors: 2,
    far: 1.75,
    structureType: "RCC frame",
    concreteGrade: "M25",
    location: "Bangalore",
  });
  const [items, setItems] = useState([]);
  const [imported, setImported] = useState(false);
  const [importResult, setImportResult] = useState(null);
  const [manualItem, setManualItem] = useState({
    description: "",
    unit: "nos",
    qty: "",
    rate: "",
    category: "Others",
  });

  const builtUpArea = useMemo(
    () => calculateBuiltUpArea(project.plotWidth * project.plotLength, project.floors, project.far),
    [project.plotWidth, project.plotLength, project.floors, project.far]
  );

  const grandTotal = useMemo(
    () => items.reduce((sum, item) => sum + (item.qty * item.rate), 0),
    [items]
  );

  function loadSampleBOQ() {
    setItems(DEFAULT_BOQ.map((it) => ({ ...it, amount: it.qty * it.rate })));
  }

  function handlePasteImport(e) {
    e.preventDefault();
    const text = e.target.elements.excelText.value;
    const parsed = parseExcelText(text);
    if (parsed.length > 0) {
      setItems(parsed.map((p, i) => ({ ...p, sno: i + 1, amount: p.qty * p.rate })));
    }
  }

  function addManualItem() {
    if (!manualItem.description || !manualItem.qty || !manualItem.rate) return;
    const newItem = {
      sno: items.length + 1,
      description: manualItem.description,
      unit: manualItem.unit,
      qty: parseFloat(manualItem.qty) || 0,
      rate: parseFloat(manualItem.rate) || 0,
      category: manualItem.category,
      trades: [],
    };
    setItems([...items, newItem]);
    setManualItem({ description: "", unit: "nos", qty: "", rate: "", category: "Others" });
  }

  function updateItem(index, field, value) {
    const updated = [...items];
    updated[index] = { ...updated[index], [field]: value };
    if (field === "qty" || field === "rate") {
      updated[index].amount = (parseFloat(updated[index].qty) || 0) * (parseFloat(updated[index].rate) || 0);
    }
    setItems(updated);
  }

  function deleteItem(index) {
    setItems(items.filter((_, i) => i !== index).map((it, i) => ({ ...it, sno: i + 1 })));
  }

  function toggleTrade(index, trade) {
    const updated = [...items];
    const current = updated[index].trades || [];
    if (current.includes(trade)) {
      updated[index].trades = current.filter((t) => t !== trade);
    } else {
      updated[index].trades = [...current, trade];
    }
    setItems(updated);
  }

  function handleImport() {
    const errors = items.filter((it) => !it.description || it.qty <= 0 || it.rate <= 0);
    const valid = items.filter((it) => it.description && it.qty > 0 && it.rate > 0);
    setImportResult({
      success: valid.length,
      errors: errors.length,
      items: valid,
    });
    setImported(true);
  }

  function handleConfirmImport() {
    onImportComplete({
      project,
      items: items.filter((it) => it.description && it.qty > 0 && it.rate > 0),
    });
  }

  const canProceedStep0 = project.name.trim().length > 0;
  const canProceedStep2 = items.length > 0;
  const canProceedStep3 = items.every((it) => (it.trades || []).length > 0);

  // Import complete screen
  if (imported && importResult) {
    return (
      <div className="bg-paper rounded-2xl shadow-sm p-8 max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <div className="text-5xl mb-3">
            {importResult.errors === 0 ? "✅" : "⚠️"}
          </div>
          <h2 className="text-2xl font-bold text-ink">Import Complete</h2>
          <p className="text-muted mt-1">
            {importResult.success} items imported successfully
            {importResult.errors > 0 && ` · ${importResult.errors} items skipped (invalid data)`}
          </p>
        </div>

        {importResult.errors > 0 && (
          <div className="bg-white rounded-xl p-4 mb-6 border border-red-200">
            <h3 className="text-sm font-semibold text-red-700 mb-2">Skipped Items</h3>
            <ul className="text-sm text-red-600 space-y-1">
              {items
                .filter((it) => !it.description || it.qty <= 0 || it.rate <= 0)
                .map((it) => (
                  <li key={it.sno}>Row {it.sno}: Missing required fields</li>
                ))}
            </ul>
          </div>
        )}

        <div className="bg-white rounded-xl p-4 mb-6">
          <h3 className="text-sm font-semibold text-ink mb-2">Project Summary</h3>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <span className="text-muted">Project</span>
              <p className="font-medium text-ink">{project.name}</p>
            </div>
            <div>
              <span className="text-muted">Built-up Area</span>
              <p className="font-medium text-ink">{builtUpArea.toLocaleString()} sq.ft</p>
            </div>
            <div>
              <span className="text-muted">Floors</span>
              <p className="font-medium text-ink">{project.floors} ({project.structureType})</p>
            </div>
            <div>
              <span className="text-muted">BOQ Value</span>
              <p className="font-medium text-ink">{formatCurrency(grandTotal)}</p>
            </div>
            <div>
              <span className="text-muted">Structure</span>
              <p className="font-medium text-ink">{project.structureType} — {project.concreteGrade}</p>
            </div>
            <div>
              <span className="text-muted">Location</span>
              <p className="font-medium text-ink">{project.location}</p>
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => setImported(false)}
            className="flex-1 py-3 px-6 border-2 border-ink/20 text-ink font-semibold rounded-xl hover:bg-white transition-colors"
          >
            Go Back & Edit
          </button>
          <button
            onClick={handleConfirmImport}
            className="flex-1 py-3 px-6 text-white font-semibold rounded-xl transition-colors"
            style={{ backgroundColor: "#C85A3E" }}
          >
            Confirm & Go to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-ink">Architect BOQ Importer</h1>
        <p className="text-muted mt-1">
          Import your architect's Bill of Quantities and project specifications
        </p>
      </div>

      {/* Step Indicator */}
      <div className="flex items-center justify-center gap-2 mb-8">
        {STEPS.map((s, i) => (
          <div key={i} className="flex items-center">
            <div className="flex flex-col items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all ${
                  i <= step
                    ? "text-white shadow-md"
                    : "bg-white text-muted border border-gray-200"
                }`}
                style={i <= step ? { backgroundColor: "#C85A3E" } : {}}
              >
                {i < step ? "✓" : s.icon}
              </div>
              <span
                className={`text-xs mt-1 font-medium ${
                  i <= step ? "text-ink" : "text-muted"
                }`}
              >
                {s.label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div
                className={`w-16 h-0.5 mx-2 rounded ${
                  i < step ? "bg-[#C85A3E]" : "bg-gray-200"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      <div className="bg-paper rounded-2xl shadow-sm p-6 md:p-8">
        {/* Step 1: Project Basics */}
        {step === 0 && (
          <div>
            <h2 className="text-xl font-bold text-ink mb-6">Project Basics</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-ink mb-1">
                  Project Name
                </label>
                <input
                  type="text"
                  value={project.name}
                  onChange={(e) => setProject({ ...project, name: e.target.value })}
                  placeholder="e.g. Krishna House"
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-ink placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#C85A3E]/20 focus:border-[#C85A3E]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-ink mb-1">
                  Plot Width (ft)
                </label>
                <input
                  type="number"
                  value={project.plotWidth}
                  onChange={(e) =>
                    setProject({ ...project, plotWidth: parseFloat(e.target.value) || 0 })
                  }
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-ink focus:outline-none focus:ring-2 focus:ring-[#C85A3E]/20 focus:border-[#C85A3E]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-ink mb-1">
                  Plot Length (ft)
                </label>
                <input
                  type="number"
                  value={project.plotLength}
                  onChange={(e) =>
                    setProject({ ...project, plotLength: parseFloat(e.target.value) || 0 })
                  }
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-ink focus:outline-none focus:ring-2 focus:ring-[#C85A3E]/20 focus:border-[#C85A3E]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-ink mb-1">
                  Number of Floors
                </label>
                <input
                  type="number"
                  min="1"
                  max="5"
                  value={project.floors}
                  onChange={(e) =>
                    setProject({ ...project, floors: parseInt(e.target.value) || 1 })
                  }
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-ink focus:outline-none focus:ring-2 focus:ring-[#C85A3E]/20 focus:border-[#C85A3E]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-ink mb-1">
                  FAR (Floor Area Ratio)
                </label>
                <input
                  type="number"
                  step="0.05"
                  value={project.far}
                  onChange={(e) =>
                    setProject({ ...project, far: parseFloat(e.target.value) || 1.75 })
                  }
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-ink focus:outline-none focus:ring-2 focus:ring-[#C85A3E]/20 focus:border-[#C85A3E]"
                />
                <p className="text-xs text-muted mt-1">
                  Typical Bangalore: 1.75. Check local bye-laws.
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-ink mb-1">
                  Structure Type
                </label>
                <select
                  value={project.structureType}
                  onChange={(e) =>
                    setProject({ ...project, structureType: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-ink focus:outline-none focus:ring-2 focus:ring-[#C85A3E]/20 focus:border-[#C85A3E]"
                >
                  <option>RCC frame</option>
                  <option>Load bearing</option>
                  <option>Composite</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-ink mb-1">
                  Concrete Grade
                </label>
                <select
                  value={project.concreteGrade}
                  onChange={(e) =>
                    setProject({ ...project, concreteGrade: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-ink focus:outline-none focus:ring-2 focus:ring-[#C85A3E]/20 focus:border-[#C85A3E]"
                >
                  <option>M25</option>
                  <option>M30</option>
                  <option>M35</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-ink mb-1">
                  Location (City)
                </label>
                <select
                  value={project.location}
                  onChange={(e) =>
                    setProject({ ...project, location: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-ink focus:outline-none focus:ring-2 focus:ring-[#C85A3E]/20 focus:border-[#C85A3E]"
                >
                  <option>Bangalore</option>
                  <option>Mumbai</option>
                  <option>Delhi</option>
                  <option>Hyderabad</option>
                  <option>Chennai</option>
                  <option>Pune</option>
                </select>
              </div>

              {/* Built-up area display */}
              <div className="md:col-span-2">
                <div className="bg-white rounded-xl p-4 border-2 border-[#C85A3E]/20">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-sm text-muted">Plot Area</span>
                      <p className="text-lg font-bold text-ink">
                        {(project.plotWidth * project.plotLength).toLocaleString()} sq.ft
                      </p>
                    </div>
                    <div className="text-2xl text-muted">×</div>
                    <div>
                      <span className="text-sm text-muted">FAR</span>
                      <p className="text-lg font-bold text-ink">{project.far}</p>
                    </div>
                    <div className="text-2xl text-muted">×</div>
                    <div>
                      <span className="text-sm text-muted">Floors</span>
                      <p className="text-lg font-bold text-ink">{project.floors}</p>
                    </div>
                    <div className="text-2xl text-muted">=</div>
                    <div>
                      <span className="text-sm font-medium" style={{ color: "#C85A3E" }}>
                        Built-up Area
                      </span>
                      <p className="text-xl font-bold" style={{ color: "#C85A3E" }}>
                        {builtUpArea.toLocaleString()} sq.ft
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: BOQ Import */}
        {step === 1 && (
          <div>
            <h2 className="text-xl font-bold text-ink mb-2">BOQ Import</h2>
            <p className="text-muted text-sm mb-6">
              Import your architect's Bill of Quantities. Start with the sample or paste from Excel.
            </p>

            {/* Quick actions */}
            <div className="flex flex-wrap gap-3 mb-6">
              <button
                onClick={loadSampleBOQ}
                className="px-5 py-2.5 text-white font-semibold rounded-xl text-sm transition-colors hover:opacity-90"
                style={{ backgroundColor: "#C85A3E" }}
              >
                📦 Load Sample BOQ (30x40 G+1)
              </button>
              <button
                onClick={() => {
                  const text = `Description\tUnit\tQty\tRate
Earthwork Excavation\tcum\t120\t350
PCC under footing\tsqm\t85\t320
RCC footing & columns\tcum\t18\t9500
RCC slab & beams\tcum\t22\t9000
Brickwork 230mm\tsqm\t480\t420
Internal plaster\tsqm\t1100\t145
External plaster\tsqm\t550\t165
Vitrified tile flooring\tsqm\t90\t480
Bathroom tiling\tsqm\t24\t550
Painting primer+emulsion\tsqm\t1650\t52
Plumbing points\tnos\t8\t8500
Electrical points\tpoints\t65\t650`;
                  navigator.clipboard.writeText(text);
                }}
                className="px-5 py-2.5 border-2 border-gray-200 text-ink font-semibold rounded-xl text-sm hover:bg-white transition-colors"
              >
                📋 Copy Sample Format
              </button>
            </div>

            {/* Three import methods */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Method 1: Paste from Excel */}
              <div className="lg:col-span-2">
                <h3 className="text-sm font-semibold text-ink mb-2">
                  Method 1: Paste from Excel
                </h3>
                <p className="text-xs text-muted mb-2">
                  Copy columns from Excel (tab-separated) and paste below. Format:
                  Description | Unit | Qty | Rate
                </p>
                <form onSubmit={handlePasteImport}>
                  <textarea
                    name="excelText"
                    rows={8}
                    placeholder={`Earthwork Excavation\tcum\t120\t350\nPCC under footing\tsqm\t85\t320\n...`}
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm text-ink placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#C85A3E]/20 focus:border-[#C85A3E] font-mono"
                  />
                  <button
                    type="submit"
                    className="mt-2 px-4 py-2 bg-[#C85A3E] text-white text-sm font-semibold rounded-lg hover:opacity-90 transition-colors"
                  >
                    Parse & Import
                  </button>
                </form>
              </div>

              {/* Method 2: Manual Entry */}
              <div>
                <h3 className="text-sm font-semibold text-ink mb-2">
                  Method 2: Add Item Manually
                </h3>
                <div className="space-y-2">
                  <input
                    type="text"
                    value={manualItem.description}
                    onChange={(e) =>
                      setManualItem({ ...manualItem, description: e.target.value })
                    }
                    placeholder="Description"
                    className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-ink placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#C85A3E]/20"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <select
                      value={manualItem.unit}
                      onChange={(e) =>
                        setManualItem({ ...manualItem, unit: e.target.value })
                      }
                      className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-ink focus:outline-none"
                    >
                      {UNITS.map((u) => (
                        <option key={u} value={u}>{u}</option>
                      ))}
                    </select>
                    <select
                      value={manualItem.category}
                      onChange={(e) =>
                        setManualItem({ ...manualItem, category: e.target.value })
                      }
                      className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-ink focus:outline-none"
                    >
                      {CATEGORIES.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="number"
                      value={manualItem.qty}
                      onChange={(e) =>
                        setManualItem({ ...manualItem, qty: e.target.value })
                      }
                      placeholder="Qty"
                      className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-ink placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#C85A3E]/20"
                    />
                    <input
                      type="number"
                      value={manualItem.rate}
                      onChange={(e) =>
                        setManualItem({ ...manualItem, rate: e.target.value })
                      }
                      placeholder="Rate (₹)"
                      className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-ink placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#C85A3E]/20"
                    />
                  </div>
                  <button
                    onClick={addManualItem}
                    className="w-full py-2 border-2 border-[#C85A3E] text-[#C85A3E] font-semibold rounded-lg text-sm hover:bg-[#C85A3E]/5 transition-colors"
                  >
                    + Add Item
                  </button>
                </div>
              </div>
            </div>

            {/* BOQ Table */}
            {items.length > 0 && (
              <div className="mt-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold text-ink">
                    BOQ Items ({items.length})
                  </h3>
                  <p className="text-sm font-bold" style={{ color: "#C85A3E" }}>
                    Total: {formatCurrency(grandTotal)}
                  </p>
                </div>
                <div className="overflow-x-auto bg-white rounded-xl border border-gray-100">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="text-left px-3 py-2 text-xs font-semibold text-muted">#</th>
                        <th className="text-left px-3 py-2 text-xs font-semibold text-muted">Description</th>
                        <th className="text-left px-3 py-2 text-xs font-semibold text-muted">Category</th>
                        <th className="text-left px-3 py-2 text-xs font-semibold text-muted">Unit</th>
                        <th className="text-right px-3 py-2 text-xs font-semibold text-muted">Qty</th>
                        <th className="text-right px-3 py-2 text-xs font-semibold text-muted">Rate</th>
                        <th className="text-right px-3 py-2 text-xs font-semibold text-muted">Amount</th>
                        <th className="px-3 py-2 text-xs font-semibold text-muted"></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {items.map((item, i) => (
                        <tr key={item.sno} className="hover:bg-gray-50/50">
                          <td className="px-3 py-2.5 text-muted">{item.sno}</td>
                          <td className="px-3 py-2.5">
                            <input
                              type="text"
                              value={item.description}
                              onChange={(e) => updateItem(i, "description", e.target.value)}
                              className="bg-transparent border-b border-transparent hover:border-gray-200 focus:border-[#C85A3E] focus:outline-none w-full min-w-[180px]"
                            />
                          </td>
                          <td className="px-3 py-2.5">
                            <select
                              value={item.category}
                              onChange={(e) => updateItem(i, "category", e.target.value)}
                              className="bg-transparent text-xs focus:outline-none cursor-pointer"
                            >
                              {CATEGORIES.map((c) => (
                                <option key={c} value={c}>{c}</option>
                              ))}
                            </select>
                          </td>
                          <td className="px-3 py-2.5">
                            <select
                              value={item.unit}
                              onChange={(e) => updateItem(i, "unit", e.target.value)}
                              className="bg-transparent text-xs focus:outline-none cursor-pointer"
                            >
                              {UNITS.map((u) => (
                                <option key={u} value={u}>{u}</option>
                              ))}
                            </select>
                          </td>
                          <td className="px-3 py-2.5 text-right">
                            <input
                              type="number"
                              value={item.qty}
                              onChange={(e) => updateItem(i, "qty", e.target.value)}
                              className="w-20 bg-transparent text-right focus:outline-none"
                            />
                          </td>
                          <td className="px-3 py-2.5 text-right">
                            <input
                              type="number"
                              value={item.rate}
                              onChange={(e) => updateItem(i, "rate", e.target.value)}
                              className="w-24 bg-transparent text-right focus:outline-none"
                            />
                          </td>
                          <td className="px-3 py-2.5 text-right font-medium text-ink">
                            {formatCurrency(item.qty * item.rate)}
                          </td>
                          <td className="px-3 py-2.5 text-center">
                            <button
                              onClick={() => deleteItem(i)}
                              className="text-red-400 hover:text-red-600 text-xs"
                            >
                              ✕
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Step 3: Trade Assignment */}
        {step === 2 && (
          <div>
            <h2 className="text-xl font-bold text-ink mb-2">Trade Assignment</h2>
            <p className="text-muted text-sm mb-6">
              Assign each BOQ item to the trades responsible for it. Multiple trades can be selected.
            </p>

            <div className="space-y-3">
              {items.map((item, i) => (
                <div key={item.sno} className="bg-white rounded-xl p-4 border border-gray-100">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-bold text-muted bg-gray-100 rounded-full w-6 h-6 flex items-center justify-center">
                          {item.sno}
                        </span>
                        <span className="text-sm font-medium text-ink">{item.description}</span>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-muted ml-8">
                        <span>{item.qty} {item.unit}</span>
                        <span>·</span>
                        <span>@ ₹{item.rate.toLocaleString()}</span>
                        <span>·</span>
                        <span className="font-medium" style={{ color: "#C85A3E" }}>
                          {formatCurrency(item.qty * item.rate)}
                        </span>
                        <span>·</span>
                        <span>~{estimateDaysPerItem(item)} days</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 ml-8">
                    {TRADES.map((trade) => (
                      <button
                        key={trade}
                        onClick={() => toggleTrade(i, trade)}
                        className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                          (item.trades || []).includes(trade)
                            ? "text-white shadow-sm"
                            : "bg-gray-100 text-muted hover:bg-gray-200"
                        }`}
                        style={
                          (item.trades || []).includes(trade)
                            ? { backgroundColor: "#C85A3E" }
                            : {}
                        }
                      >
                        {trade}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Step 4: Review & Import */}
        {step === 3 && (
          <div>
            <h2 className="text-xl font-bold text-ink mb-2">Review & Import</h2>
            <p className="text-muted text-sm mb-6">
              Review all project details before importing to the app.
            </p>

            {/* Phase-wise breakdown */}
            <div className="mb-8">
              <h3 className="text-sm font-semibold text-ink mb-3">Phase-wise Breakdown</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {["Excavation", "Foundation", "Structure", "Finishing"].map((phase) => {
                  const phaseItems = items.filter(
                    (it) => getPhaseForItem(it.category) === phase
                  );
                  const phaseTotal = phaseItems.reduce(
                    (sum, it) => sum + it.qty * it.rate,
                    0
                  );
                  if (phaseItems.length === 0) return null;
                  return (
                    <div key={phase} className="bg-white rounded-xl p-3 border border-gray-100">
                      <h4 className="text-xs font-semibold text-muted mb-1">{phase}</h4>
                      <p className="text-sm font-bold text-ink">
                        {formatCurrency(phaseTotal)}
                      </p>
                      <p className="text-xs text-muted">
                        {phaseItems.length} item{phaseItems.length !== 1 ? "s" : ""} ·{" "}
                        {PHASE_WEEKS[phase] || ""}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Trade summary */}
            <div className="mb-8">
              <h3 className="text-sm font-semibold text-ink mb-3">Trade Assignment Summary</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {TRADES.map((trade) => {
                  const tradeItems = items.filter((it) =>
                    (it.trades || []).includes(trade)
                  );
                  if (tradeItems.length === 0) return null;
                  return (
                    <div key={trade} className="bg-white rounded-xl p-3 border border-gray-100">
                      <h4 className="text-xs font-semibold text-muted mb-1">{trade}</h4>
                      <p className="text-sm font-bold text-ink">
                        {tradeItems.length} item{tradeItems.length !== 1 ? "s" : ""}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Full item list */}
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-ink mb-3">All Items ({items.length})</h3>
              <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="text-left px-3 py-2 text-xs font-semibold text-muted">#</th>
                      <th className="text-left px-3 py-2 text-xs font-semibold text-muted">Description</th>
                      <th className="text-left px-3 py-2 text-xs font-semibold text-muted">Category</th>
                      <th className="text-left px-3 py-2 text-xs font-semibold text-muted">Trades</th>
                      <th className="text-right px-3 py-2 text-xs font-semibold text-muted">Qty</th>
                      <th className="text-right px-3 py-2 text-xs font-semibold text-muted">Rate</th>
                      <th className="text-right px-3 py-2 text-xs font-semibold text-muted">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {items.map((item) => (
                      <tr key={item.sno}>
                        <td className="px-3 py-2 text-muted">{item.sno}</td>
                        <td className="px-3 py-2 text-ink">{item.description}</td>
                        <td className="px-3 py-2 text-muted">{item.category}</td>
                        <td className="px-3 py-2">
                          <div className="flex flex-wrap gap-1">
                            {(item.trades || []).map((t) => (
                              <span
                                key={t}
                                className="px-2 py-0.5 rounded-full text-xs font-medium text-white"
                                style={{ backgroundColor: "#C85A3E" }}
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td className="px-3 py-2 text-right text-muted">
                          {item.qty} {item.unit}
                        </td>
                        <td className="px-3 py-2 text-right text-muted">
                          ₹{item.rate.toLocaleString()}
                        </td>
                        <td className="px-3 py-2 text-right font-medium text-ink">
                          {formatCurrency(item.qty * item.rate)}
                        </td>
                      </tr>
                    ))}
                    <tr className="bg-gray-50 font-semibold">
                      <td colSpan="6" className="px-3 py-2.5 text-right text-ink">
                        Grand Total
                      </td>
                      <td className="px-3 py-2.5 text-right" style={{ color: "#C85A3E" }}>
                        {formatCurrency(grandTotal)}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-200">
          <button
            onClick={() => setStep(Math.max(0, step - 1))}
            disabled={step === 0}
            className="px-6 py-2.5 border-2 border-gray-200 text-ink font-semibold rounded-xl text-sm disabled:opacity-30 hover:bg-white transition-colors"
          >
            ← Back
          </button>

          {step < 3 ? (
            <button
              onClick={() => {
                if (step === 0 && !canProceedStep0) {
                  alert("Please enter a project name");
                  return;
                }
                if (step === 1 && !canProceedStep2) {
                  alert("Please import at least one BOQ item");
                  return;
                }
                setStep(step + 1);
              }}
              className="px-6 py-2.5 text-white font-semibold rounded-xl text-sm transition-colors hover:opacity-90"
              style={{ backgroundColor: "#C85A3E" }}
            >
              Continue →
            </button>
          ) : (
            <button
              onClick={handleImport}
              disabled={!canProceedStep3}
              className="px-8 py-3 text-white font-bold rounded-xl transition-colors hover:opacity-90 disabled:opacity-40"
              style={{ backgroundColor: "#25D366" }}
            >
              Import to App
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
