import { useState, useMemo } from "react";

const WASTAGE_FACTORS = {
  cement: 0.05,
  steel: 0.03,
  bricks: 0.05,
  sand: 0.10,
  aggregate: 0.05,
  tiles: 0.05,
  paint: 0.08,
  plumbing: 0.05,
  electrical: 0.05,
};

const MATERIAL_UNIT_PRICES = {
  "Cement (bags)": { unit: "bags", basePrice: 420, wastageKey: "cement" },
  "Steel (TMT bars)": { unit: "kg", basePrice: 68, wastageKey: "steel" },
  "Bricks (country)": { unit: "nos", basePrice: 8, wastageKey: "bricks" },
  "Sand (river)": { unit: "cft", basePrice: 75, wastageKey: "sand" },
  "Aggregate (20mm)": { unit: "cft", basePrice: 60, wastageKey: "aggregate" },
  "Vitrified tiles (800x800)": { unit: "sqm", basePrice: 480, wastageKey: "tiles" },
  "Ceramic tiles": { unit: "sqm", basePrice: 550, wastageKey: "tiles" },
  "Emulsion paint": { unit: "ltr", basePrice: 380, wastageKey: "paint" },
  "Primer": { unit: "ltr", basePrice: 220, wastageKey: "paint" },
  "PVC pipes": { unit: "mts", basePrice: 95, wastageKey: "plumbing" },
  "Sanitary fittings": { unit: "nos", basePrice: 3500, wastageKey: "plumbing" },
  "Electrical wiring": { unit: "mts", basePrice: 35, wastageKey: "electrical" },
  "Switch & socket": { unit: "nos", basePrice: 180, wastageKey: "electrical" },
};

function getPriority(remainingPct) {
  if (remainingPct <= 0.2) return "HIGH";
  if (remainingPct <= 0.5) return "MEDIUM";
  return "LOW";
}

function getPriorityColor(priority) {
  switch (priority) {
    case "HIGH":
      return "bg-red-100 text-red-700 border-red-200";
    case "MEDIUM":
      return "bg-yellow-100 text-yellow-700 border-yellow-200";
    case "LOW":
      return "bg-green-100 text-green-700 border-green-200";
    default:
      return "bg-gray-100 text-gray-700 border-gray-200";
  }
}

function calculateMaterials(items, progressMap = {}, concreteGrade = "M25") {
  let totalCementBags = 0;
  let totalSteelKg = 0;
  let totalBricks = 0;
  let totalSandCft = 0;
  let totalAggregateCft = 0;
  let totalTilesSqm = 0;
  let totalPaintLtr = 0;
  let totalPlumbing = 0;
  let totalElectrical = 0;

  items.forEach((item) => {
    const progress = progressMap[item.sno] || 0;
    const remaining = 1 - progress;
    const qty = item.qty * remaining;

    if (item.category === "RCC" && item.unit === "cum") {
      const cementPerCum = concreteGrade === "M30" ? 9 : concreteGrade === "M35" ? 10 : 8;
      const isColumn =
        item.description.toLowerCase().includes("column") ||
        item.description.toLowerCase().includes("footing");
      const steelPerCum = isColumn ? 110 : 80;

      totalCementBags += qty * cementPerCum;
      totalSteelKg += qty * steelPerCum;
      totalSandCft += qty * 17;
      totalAggregateCft += qty * 27;
    }

    if (item.category === "PCC" && item.unit === "sqm") {
      totalCementBags += qty * 2;
      totalSandCft += qty * 3;
      totalAggregateCft += qty * 5;
    }

    if (item.category === "Masonry" && item.unit === "sqm") {
      totalBricks += qty * 55;
      totalCementBags += qty * 1.2;
      totalSandCft += qty * 1.8;
    }

    if (item.category === "Plaster" && item.unit === "sqm") {
      totalCementBags += qty * 0.4;
      totalSandCft += qty * 0.8;
    }

    if (item.category === "Flooring" && item.unit === "sqm") {
      totalTilesSqm += qty;
    }

    if (item.category === "Painting" && item.unit === "sqm") {
      totalPaintLtr += qty * 0.08;
    }

    if (item.category === "Plumbing") {
      totalPlumbing += qty;
    }

    if (item.category === "Electrical") {
      totalElectrical += qty;
    }
  });

  const materials = [
    {
      name: "Cement (bags)",
      required: Math.round(totalCementBags),
      consumed: 0,
      unit: "bags",
      wastageFactor: WASTAGE_FACTORS.cement,
      unitPrice: 420,
    },
    {
      name: "Steel (TMT bars)",
      required: Math.round(totalSteelKg),
      consumed: 0,
      unit: "kg",
      wastageFactor: WASTAGE_FACTORS.steel,
      unitPrice: 68,
    },
    {
      name: "Bricks (country)",
      required: Math.round(totalBricks),
      consumed: 0,
      unit: "nos",
      wastageFactor: WASTAGE_FACTORS.bricks,
      unitPrice: 8,
    },
    {
      name: "Sand (river)",
      required: Math.round(totalSandCft),
      consumed: 0,
      unit: "cft",
      wastageFactor: WASTAGE_FACTORS.sand,
      unitPrice: 75,
    },
    {
      name: "Aggregate (20mm)",
      required: Math.round(totalAggregateCft),
      consumed: 0,
      unit: "cft",
      wastageFactor: WASTAGE_FACTORS.aggregate,
      unitPrice: 60,
    },
    {
      name: "Vitrified tiles (800x800)",
      required: Math.round(totalTilesSqm),
      consumed: 0,
      unit: "sqm",
      wastageFactor: WASTAGE_FACTORS.tiles,
      unitPrice: 480,
    },
    {
      name: "Emulsion paint",
      required: Math.round(totalPaintLtr),
      consumed: 0,
      unit: "ltr",
      wastageFactor: WASTAGE_FACTORS.paint,
      unitPrice: 380,
    },
    {
      name: "Sanitary fittings",
      required: Math.round(totalPlumbing),
      consumed: 0,
      unit: "nos",
      wastageFactor: WASTAGE_FACTORS.plumbing,
      unitPrice: 3500,
    },
    {
      name: "Electrical wiring",
      required: Math.round(totalElectrical * 30),
      consumed: 0,
      unit: "mts",
      wastageFactor: WASTAGE_FACTORS.electrical,
      unitPrice: 35,
    },
  ].filter((m) => m.required > 0);

  return materials.map((m) => {
    const afterWastage = Math.ceil(m.required * (1 + m.wastageFactor));
    const remaining = afterWastage - m.consumed;
    const remainingPct = afterWastage > 0 ? remaining / afterWastage : 1;
    const priority = getPriority(remainingPct);
    const cost = remaining * m.unitPrice;

    return {
      ...m,
      originalRequired: m.required,
      required: afterWastage,
      remaining,
      remainingPct,
      priority,
      estimatedCost: cost,
    };
  });
}

function formatNumber(n) {
  return n.toLocaleString("en-IN");
}

function formatCurrency(amount) {
  if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(2)}L`;
  }
  return `₹${amount.toLocaleString("en-IN")}`;
}

export default function MaterialCalculator({ boqItems, onGeneratePO }) {
  const [progressMap, setProgressMap] = useState({});
  const [expandedRow, setExpandedRow] = useState(null);
  const [concreteGrade, setConcreteGrade] = useState("M25");
  const [deliveries, setDeliveries] = useState({});

  const materials = useMemo(
    () => calculateMaterials(boqItems || [], progressMap, concreteGrade),
    [boqItems, progressMap, concreteGrade]
  );

  const summary = useMemo(() => {
    const totalMaterials = materials.length;
    const totalCost = materials.reduce((sum, m) => sum + m.estimatedCost, 0);
    const remainingToBuy = materials.reduce((sum, m) => sum + m.remaining, 0);
    const highPriority = materials.filter((m) => m.priority === "HIGH").length;
    return { totalMaterials, totalCost, remainingToBuy, highPriority };
  }, [materials]);

  function updateProgress(sno, value) {
    setProgressMap((prev) => ({
      ...prev,
      [sno]: Math.min(1, Math.max(0, parseFloat(value) / 100)),
    }));
  }

  function updateDelivery(materialName, value) {
    setDeliveries((prev) => ({
      ...prev,
      [materialName]: parseInt(value) || 0,
    }));
  }

  function materialsWithDelivery() {
    return materials.map((m) => ({
      ...m,
      consumed: deliveries[m.name] || 0,
      remaining: m.required - (deliveries[m.name] || 0),
      remainingPct: m.required > 0 ? Math.max(0, (m.required - (deliveries[m.name] || 0)) / m.required) : 1,
    }));
  }

  const finalMaterials = materialsWithDelivery();
  const finalTotalCost = finalMaterials.reduce((sum, m) => sum + m.estimatedCost, 0);
  const finalRemaining = finalMaterials.reduce((sum, m) => sum + m.remaining, 0);

  if (!boqItems || boqItems.length === 0) {
    return (
      <div className="bg-paper rounded-2xl shadow-sm p-12 text-center">
        <div className="text-5xl mb-4">📦</div>
        <h2 className="text-xl font-bold text-ink mb-2">No BOQ Data</h2>
        <p className="text-muted max-w-md mx-auto">
          Import your architect's BOQ first using the Architect Importer, then material
          calculations will appear here automatically.
        </p>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-ink">Material Calculator</h2>
        <p className="text-muted text-sm mt-1">
          Calculated from {boqItems.length} BOQ items · Grade: {concreteGrade}
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-2xl p-5 border border-gray-100">
          <div className="text-xs font-medium text-muted mb-1">Materials Needed</div>
          <div className="text-2xl font-bold text-ink">{summary.totalMaterials}</div>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-gray-100">
          <div className="text-xs font-medium text-muted mb-1">Est. Total Cost</div>
          <div className="text-2xl font-bold" style={{ color: "#C85A3E" }}>
            {formatCurrency(finalTotalCost)}
          </div>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-gray-100">
          <div className="text-xs font-medium text-muted mb-1">Remaining to Buy</div>
          <div className="text-2xl font-bold text-ink">{formatNumber(finalRemaining)} units</div>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-gray-100">
          <div className="text-xs font-medium text-muted mb-1">High Priority</div>
          <div className="text-2xl font-bold text-red-600">{summary.highPriority}</div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center gap-3 mb-4">
        <div className="flex items-center gap-2 bg-white rounded-xl px-4 py-2 border border-gray-100">
          <span className="text-sm text-muted">Concrete Grade:</span>
          <select
            value={concreteGrade}
            onChange={(e) => setConcreteGrade(e.target.value)}
            className="text-sm font-medium text-ink focus:outline-none bg-transparent"
          >
            <option value="M25">M25</option>
            <option value="M30">M30</option>
            <option value="M35">M35</option>
          </select>
        </div>

        <div className="flex items-center gap-2 bg-white rounded-xl px-4 py-2 border border-gray-100">
          <span className="text-sm text-muted">Wastage Buffer:</span>
          <span className="text-sm font-medium text-ink">
            3%–10% (auto-applied)
          </span>
        </div>

        <button
          onClick={() => {
            if (onGeneratePO) {
              onGeneratePO(finalMaterials.filter((m) => m.priority === "HIGH"));
            }
          }}
          className="ml-auto px-4 py-2 text-white text-sm font-semibold rounded-xl transition-colors hover:opacity-90"
          style={{ backgroundColor: "#25D366" }}
        >
          📄 Generate PO for High Priority
        </button>
      </div>

      {/* Progress Inputs */}
      <div className="bg-white rounded-2xl p-5 border border-gray-100 mb-6">
        <h3 className="text-sm font-semibold text-ink mb-3">
          Update Progress (per BOQ item completed)
        </h3>
        <div className="flex flex-wrap gap-2">
          {boqItems.map((item) => (
            <div
              key={item.sno}
              className="flex items-center gap-1.5 bg-gray-50 rounded-lg px-2.5 py-1.5"
            >
              <span className="text-xs text-muted max-w-[120px] truncate">
                {item.description}
              </span>
              <input
                type="number"
                min="0"
                max="100"
                value={Math.round((progressMap[item.sno] || 0) * 100)}
                onChange={(e) => updateProgress(item.sno, e.target.value)}
                className="w-12 text-right text-xs font-medium text-ink bg-transparent focus:outline-none"
              />
              <span className="text-xs text-muted">%</span>
            </div>
          ))}
        </div>
      </div>

      {/* Material Table */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 sticky top-0">
              <tr>
                <th className="text-left px-4 py-3 text-xs font-semibold text-muted">
                  Material
                </th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-muted">
                  Required (w/ wastage)
                </th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-muted">
                  Delivered
                </th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-muted">
                  Remaining
                </th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-muted">
                  Est. Cost
                </th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-muted">
                  Priority
                </th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-muted">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {finalMaterials.map((material) => (
                <>
                  <tr key={material.name} className="hover:bg-gray-50/50">
                    <td className="px-4 py-3.5">
                      <div>
                        <span className="text-sm font-medium text-ink">
                          {material.name}
                        </span>
                        <span className="text-xs text-muted ml-2">({material.unit})</span>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-right text-ink">
                      {formatNumber(material.required)}
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <input
                        type="number"
                        min="0"
                        value={deliveries[material.name] || ""}
                        onChange={(e) =>
                          updateDelivery(material.name, e.target.value)
                        }
                        placeholder="0"
                        className="w-20 text-right text-sm text-ink bg-transparent border-b border-transparent hover:border-gray-200 focus:border-[#C85A3E] focus:outline-none"
                      />
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <span
                        className={`font-medium ${
                          material.remaining <= 0
                            ? "text-green-600"
                            : material.priority === "HIGH"
                            ? "text-red-600"
                            : material.priority === "MEDIUM"
                            ? "text-yellow-600"
                            : "text-ink"
                        }`}
                      >
                        {formatNumber(Math.max(0, material.remaining))}
                      </span>
                      <div className="w-full bg-gray-100 rounded-full h-1.5 mt-1">
                        <div
                          className="h-1.5 rounded-full transition-all"
                          style={{
                            width: `${material.remainingPct * 100}%`,
                            backgroundColor:
                              material.priority === "HIGH"
                                ? "#ef4444"
                                : material.priority === "MEDIUM"
                                ? "#eab308"
                                : "#22c55e",
                          }}
                        />
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-right font-medium text-ink">
                      {formatCurrency(material.estimatedCost)}
                    </td>
                    <td className="px-4 py-3.5 text-center">
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${getPriorityColor(
                          material.priority
                        )}`}
                      >
                        {material.priority}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-center">
                      <button
                        onClick={() => {
                          if (onGeneratePO) {
                            onGeneratePO([material]);
                          }
                        }}
                        className="text-xs font-medium px-3 py-1.5 rounded-lg transition-colors hover:opacity-80"
                        style={{ backgroundColor: "#25D366", color: "#fff" }}
                      >
                        Generate PO
                      </button>
                    </td>
                  </tr>

                  {/* Expandable breakdown */}
                  {expandedRow === material.name && (
                    <tr className="bg-gray-50">
                      <td colSpan="7" className="px-4 py-3">
                        <div className="text-xs text-muted space-y-1 ml-4">
                          <p>
                            <span className="font-medium text-ink">BOQ source:</span>{" "}
                            {material.originalRequired.toLocaleString()} {material.unit} from
                            BOQ
                          </p>
                          <p>
                            <span className="font-medium text-ink">Wastage added:</span>{" "}
                            +{Math.round((material.wastageFactor || 0) * 100)}% ={" "}
                            {Math.round(material.originalRequired * (material.wastageFactor || 0))}{" "}
                            {material.unit}
                          </p>
                          <p>
                            <span className="font-medium text-ink">Unit price:</span> ₹
                            {material.unitPrice}/{material.unit}
                          </p>
                          <p>
                            <span className="font-medium text-ink">Remaining pct:</span>{" "}
                            {Math.round(material.remainingPct * 100)}%
                          </p>
                        </div>
                      </td>
                    </tr>
                  )}
                </>
              ))}
            </tbody>
          </table>
        </div>

        {finalMaterials.length === 0 && (
          <div className="text-center py-12 text-muted">
            <p>No materials calculated yet. Import a BOQ to see materials.</p>
          </div>
        )}
      </div>
    </div>
  );
}
