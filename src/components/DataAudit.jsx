import { useState } from "react";

const AUDIT_FINDINGS = [
  {
    id: 1,
    severity: "high",
    category: "Labour",
    title: "Labour costs not included in BOQ",
    description:
      "The BOQ only contains material costs. Labour for masonry, carpentry, plumbing, electrical, and painting is completely missing. This is the most common reason residential project budgets blow out by 30–40%.",
    suggestion: "Add labour line items (₹2,800/day × ~90 working days ≈ ₹3.5L) or create a separate labour budget section.",
    actionLabel: "Add labour budget",
  },
  {
    id: 2,
    severity: "high",
    category: "Contingency",
    title: "No contingency buffer",
    description:
      "No buffer for unforeseen costs (design changes, material price increases, rework, delays). Industry standard is 5–10% of project cost.",
    suggestion: "Add 5% contingency = ₹65,000 on current BOQ. Increase to 7.5% if the project is first-time construction.",
    actionLabel: "Add 5% contingency",
  },
  {
    id: 3,
    severity: "medium",
    category: "Waterproofing",
    title: "No waterproofing item",
    description:
      "No line item for waterproofing in the BOQ. Waterproofing of the terrace, bathrooms, and external walls is essential for a 30×40 G+1 house. Without it, water seepage damage costs ₹1–3L in repairs later.",
    suggestion: "Add terrace waterproofing (~₹18K), bathroom waterproofing (~₹7K). Total ~₹25,000.",
    actionLabel: "Add waterproofing",
  },
  {
    id: 4,
    severity: "medium",
    category: "Painting",
    title: "Painting specification may be insufficient",
    description:
      "BOQ shows painting for 3,800 sqft but only 2 coats specified. For exterior walls in most Indian climates, 3 coats are recommended (primer + 2 putty coats + 2 paint coats).",
    suggestion: "Consider 3-coat system for exterior painting. Increase paint quantity by ~30% and add wall putty item.",
    actionLabel: "Update painting spec",
  },
  {
    id: 5,
    severity: "medium",
    category: "Steel",
    title: "Steel not itemized separately",
    description:
      "RCC appears as a composite item but steel quantity is not broken out. This makes it hard to verify ordering or check pricing. For 30×40 G+1, you need ~1,900 kg TMT Fe500 steel.",
    suggestion: "Add separate line item for TMT steel (12mm + 8mm rods) with weight-based quantity. ~1,900 kg for GF + FF slabs, beams, columns.",
    actionLabel: "Add steel item",
  },
  {
    id: 6,
    severity: "medium",
    category: "Materials",
    title: "Sand & cement for plaster not calculated",
    description:
      "The BOQ has brickwork and concrete items but no separate material calculation for plaster mortar. For 1,650 sqm of internal + external plaster, you need ~864 cft sand and ~144 cement bags for plaster mortar alone.",
    suggestion: "Add material consumption for plaster: 864 cft sand, 144 cement bags. Estimated cost: ~₹18,000.",
    actionLabel: "Add plaster materials",
  },
  {
    id: 7,
    severity: "low",
    category: "Doors & Windows",
    title: "No door/window frames item",
    description:
      "No item for door or window frames. For a 30×40 G+1, you typically need 18 door frames and 12 window frames. Teak/veneer frames with hardware cost ~₹35,000–₹50,000.",
    suggestion: "Add door frames (18 nos) and window frames (12 nos) with specifications. Budget ~₹35,000.",
    actionLabel: "Add frames item",
  },
  {
    id: 8,
    severity: "low",
    category: "Hardware",
    title: "No door/window hardware",
    description:
      "Locks, handles, hinges, tower bolts, and door closers are not itemized. These small items add up and are often forgotten until installation time.",
    suggestion: "Add hardware pack: 18 door lock sets, 36 hinge sets, tower bolts, and door closers. ~₹12,000.",
    actionLabel: "Add hardware item",
  },
  {
    id: 9,
    severity: "low",
    category: "Plumbing",
    title: "No plumbing fixtures",
    description:
      "Taps, showers, health faucets, and flush cisterns are not in the BOQ. These are essential finishing items that should be ordered early.",
    suggestion: "Add CP/bathroom fittings: 3 bathroom sets (taps, showers, health faucets, flush). ~₹30,000.",
    actionLabel: "Add plumbing fixtures",
  },
  {
    id: 10,
    severity: "low",
    category: "Electrical",
    title: "No electrical fixtures",
    description:
      "Switches, sockets, LED lights, and fans are not listed. These finishing items are typically 10–15% of electrical budget.",
    suggestion: "Add modular switches (45 nos), LED downlights (28 nos), ceiling fans (8 nos). ~₹25,000.",
    actionLabel: "Add electrical fixtures",
  },
];

const SEVERITY_CONFIG = {
  high: { color: "bg-red-100 text-red-800 border-red-200", dot: "bg-red-500", label: "🔴 High", icon: "⚠️" },
  medium: { color: "bg-amber-100 text-amber-800 border-amber-200", dot: "bg-amber-500", label: "🟡 Medium", icon: "⚡" },
  low: { color: "bg-blue-100 text-blue-800 border-blue-200", dot: "bg-blue-500", label: "🔵 Low", icon: "ℹ️" },
};

const CATEGORY_COLORS = {
  Labour: "bg-purple-50 text-purple-700",
  Contingency: "bg-red-50 text-red-700",
  Waterproofing: "bg-blue-50 text-blue-700",
  Painting: "bg-amber-50 text-amber-700",
  Steel: "bg-orange-50 text-orange-700",
  Materials: "bg-teal-50 text-teal-700",
  "Doors & Windows": "bg-indigo-50 text-indigo-700",
  Hardware: "bg-pink-50 text-pink-700",
  Plumbing: "bg-cyan-50 text-cyan-700",
  Electrical: "bg-yellow-50 text-yellow-700",
};

function ScoreCircle({ score }) {
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  let scoreColor = "text-red-500";
  let strokeColor = "#ef4444";
  if (score >= 80) { scoreColor = "text-green-600"; strokeColor = "#22c55e"; }
  else if (score >= 60) { scoreColor = "text-amber-500"; strokeColor = "#f59e0b"; }
  else if (score >= 40) { scoreColor = "text-orange-500"; strokeColor = "#f97316"; }

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width="140" height="140" className="transform -rotate-90">
        <circle cx="70" cy="70" r={radius} fill="none" stroke="#f1f5f9" strokeWidth="10" />
        <circle cx="70" cy="70" r={radius} fill="none" stroke={strokeColor} strokeWidth="10"
          strokeDasharray={circumference} strokeDashoffset={offset} strokeLinecap="round"
          style={{ transition: "stroke-dashoffset 1s ease-in-out" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className={`text-3xl font-bold ${scoreColor}`}>{score}</span>
        <span className="text-xs text-muted">/ 100</span>
      </div>
    </div>
  );
}

export default function DataAudit() {
  const [expandedId, setExpandedId] = useState(null);
  const [acceptedItems, setAcceptedItems] = useState(new Set());
  const [activeFilter, setActiveFilter] = useState("all");

  const severityCounts = AUDIT_FINDINGS.reduce(
    (acc, f) => { acc[f.severity] = (acc[f.severity] || 0) + 1; return acc; },
    { high: 0, medium: 0, low: 0 }
  );

  const overallScore = Math.max(0, 100 - severityCounts.high * 12 - severityCounts.medium * 5 - severityCounts.low * 2);

  const filteredFindings =
    activeFilter === "all"
      ? AUDIT_FINDINGS
      : AUDIT_FINDINGS.filter((f) => {
          if (activeFilter === "critical") return f.severity === "high";
          if (activeFilter === "warnings") return f.severity === "medium";
          if (activeFilter === "suggestions") return f.severity === "low";
          return true;
        });

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const toggleAccept = (id) => {
    setAcceptedItems((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const acceptAll = () => {
    setAcceptedItems(new Set(AUDIT_FINDINGS.map((f) => f.id)));
  };

  const resetAll = () => {
    setAcceptedItems(new Set());
  };

  return (
    <div className="space-y-5">
      {/* Audit Report Card */}
      <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className="flex-shrink-0">
            <ScoreCircle score={overallScore} />
          </div>
          <div className="flex-1 text-center sm:text-left">
            <h2 className="text-xl font-bold text-ink mb-1">BOQ Audit Report</h2>
            <p className="text-sm text-muted mb-4">
              Krishna House — 30×40 G+1 Residential
            </p>
            <div className="flex flex-wrap justify-center sm:justify-start gap-3">
              <div className="flex items-center gap-2 bg-red-50 px-3 py-1.5 rounded-full border border-red-100">
                <span className="w-2 h-2 rounded-full bg-red-500" />
                <span className="text-sm font-medium text-red-700">{severityCounts.high} Critical</span>
              </div>
              <div className="flex items-center gap-2 bg-amber-50 px-3 py-1.5 rounded-full border border-amber-100">
                <span className="w-2 h-2 rounded-full bg-amber-500" />
                <span className="text-sm font-medium text-amber-700">{severityCounts.medium} Warnings</span>
              </div>
              <div className="flex items-center gap-2 bg-blue-50 px-3 py-1.5 rounded-full border border-blue-100">
                <span className="w-2 h-2 rounded-full bg-blue-500" />
                <span className="text-sm font-medium text-blue-700">{severityCounts.low} Suggestions</span>
              </div>
            </div>
          </div>
          <div className="flex sm:flex-col gap-2 flex-shrink-0">
            <button
              onClick={acceptAll}
              disabled={acceptedItems.size === AUDIT_FINDINGS.length}
              className="px-4 py-2.5 bg-terracotta text-white rounded-xl text-sm font-medium hover:bg-terracotta/90 transition-colors shadow-sm disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Accept All
            </button>
            <button
              onClick={resetAll}
              disabled={acceptedItems.size === 0}
              className="px-4 py-2.5 bg-white border border-stone-200 text-muted rounded-xl text-sm font-medium hover:text-ink transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Reset
            </button>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-1 bg-white rounded-xl border border-stone-200 p-1 shadow-sm">
        {[
          { key: "all", label: `All (${AUDIT_FINDINGS.length})` },
          { key: "critical", label: `🔴 Critical (${severityCounts.high})` },
          { key: "warnings", label: `🟡 Warnings (${severityCounts.medium})` },
          { key: "suggestions", label: `🔵 Suggestions (${severityCounts.low})` },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveFilter(tab.key)}
            className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeFilter === tab.key
                ? "bg-cream text-ink shadow-sm"
                : "text-muted hover:text-ink hover:bg-stone-50"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Accepted Items Banner */}
      {acceptedItems.size > 0 && (
        <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-center gap-3">
          <svg className="w-5 h-5 text-green-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-sm text-green-800">
            <span className="font-semibold">{acceptedItems.size}</span> item{acceptedItems.size > 1 ? "s" : ""} accepted.{" "}
            Review your BOQ to add these items before finalizing the budget.
          </p>
        </div>
      )}

      {/* Issue List */}
      <div className="space-y-3">
        {filteredFindings.map((finding) => {
          const sevConfig = SEVERITY_CONFIG[finding.severity];
          const catColor = CATEGORY_COLORS[finding.category] || "bg-gray-50 text-gray-700";
          const isExpanded = expandedId === finding.id;
          const isAccepted = acceptedItems.has(finding.id);

          return (
            <div
              key={finding.id}
              className={`bg-white rounded-2xl border shadow-sm transition-all ${
                isAccepted ? "border-green-300 ring-1 ring-green-200" : "border-stone-200"
              }`}
            >
              <div
                className="p-4 cursor-pointer"
                onClick={() => toggleExpand(finding.id)}
              >
                <div className="flex items-start gap-3">
                  <span className="text-lg mt-0.5">{sevConfig.icon}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${sevConfig.color}`}>
                        {sevConfig.label}
                      </span>
                      <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${catColor}`}>
                        {finding.category}
                      </span>
                      {isAccepted && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-green-50 text-green-700 border border-green-200">
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                          Accepted
                        </span>
                      )}
                    </div>
                    <h4 className="text-sm font-semibold text-ink">{finding.title}</h4>
                    {!isExpanded && (
                      <p className="text-xs text-muted mt-1 line-clamp-1">{finding.description}</p>
                    )}
                  </div>
                  <svg
                    className={`w-5 h-5 text-muted flex-shrink-0 transition-transform ${isExpanded ? "rotate-180" : ""}`}
                    fill="none" stroke="currentColor" viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>

              {isExpanded && (
                <div className="px-4 pb-4">
                  <div className="border-t border-stone-100 pt-3">
                    <p className="text-sm text-ink/80 leading-relaxed mb-3">{finding.description}</p>
                    <div className="bg-cream rounded-xl p-3.5 mb-4">
                      <p className="text-xs font-medium text-muted uppercase tracking-wider mb-1">Suggestion</p>
                      <p className="text-sm text-ink">{finding.suggestion}</p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={(e) => { e.stopPropagation(); toggleAccept(finding.id); }}
                        className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                          isAccepted
                            ? "bg-green-50 text-green-700 border border-green-200 hover:bg-green-100"
                            : "bg-terracotta text-white hover:bg-terracotta/90 shadow-sm"
                        }`}
                      >
                        {isAccepted ? "✓ Accepted" : finding.actionLabel}
                      </button>
                      <button
                        onClick={(e) => { e.stopPropagation(); toggleAccept(finding.id); }}
                        className="px-4 py-2 bg-white border border-stone-200 text-muted rounded-xl text-sm font-medium hover:text-ink hover:border-stone-300 transition-colors"
                      >
                        Ignore
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {filteredFindings.length === 0 && (
        <div className="text-center py-12 bg-white rounded-2xl border border-stone-200">
          <p className="text-muted text-sm">No issues found in this category. ✓</p>
        </div>
      )}
    </div>
  );
}
