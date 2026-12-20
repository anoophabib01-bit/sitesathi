import { useState, useRef } from "react";

const TRADES = [
  "Mason",
  "Carpenter",
  "Plumber",
  "Electrician",
  "Bar Bender",
  "Painter",
  "All Trades",
];

const TRADE_COLORS = {
  Mason: { bg: "bg-terracotta", text: "text-white", light: "bg-terracotta/10", border: "border-terracotta/30", chip: "bg-terracotta text-white" },
  Carpenter: { bg: "bg-amber-500", text: "text-white", light: "bg-amber-500/10", border: "border-amber-500/30", chip: "bg-amber-500 text-white" },
  Plumber: { bg: "bg-blue-500", text: "text-white", light: "bg-blue-500/10", border: "border-blue-500/30", chip: "bg-blue-500 text-white" },
  Electrician: { bg: "bg-yellow-500", text: "text-ink", light: "bg-yellow-500/10", border: "border-yellow-500/30", chip: "bg-yellow-500 text-ink" },
  "Bar Bender": { bg: "bg-purple-500", text: "text-white", light: "bg-purple-500/10", border: "border-purple-500/30", chip: "bg-purple-500 text-white" },
  Painter: { bg: "bg-teal-500", text: "text-white", light: "bg-teal-500/10", border: "border-teal-500/30", chip: "bg-teal-500 text-white" },
  "All Trades": { bg: "bg-ink", text: "text-white", light: "bg-ink/5", border: "border-ink/20", chip: "bg-ink text-white" },
};

const STATUS_CONFIG = {
  "not started": { bg: "bg-gray-100", text: "text-gray-600", label: "Not Started", dot: "bg-gray-400" },
  "in progress": { bg: "bg-blue-50", text: "text-blue-700", label: "In Progress", dot: "bg-blue-500" },
  completed: { bg: "bg-green-50", text: "text-green-700", label: "Completed", dot: "bg-green-500" },
};

const TRADE_DATA = {
  Mason: {
    workers: ["Ramesh (Supervisor)", "Ganesh", "Krishna", "Helper Ravi"],
    dailyWage: 2450,
    wageBreakdown: "3 × ₹700 + 1 × ₹350",
    attendance: { present: 4, absent: 0, totalDays: 5, thisWeek: "Mon–Fri" },
    pendingPayments: "₹12,250 (5 days)",
    workItems: [
      { id: 1, description: "Brickwork", totalQty: 480, completedQty: 280, unit: "sqm", status: "in progress" },
      { id: 2, description: "Internal Plaster", totalQty: 1100, completedQty: 0, unit: "sqm", status: "not started" },
      { id: 3, description: "External Plaster", totalQty: 550, completedQty: 0, unit: "sqm", status: "not started" },
      { id: 4, description: "Flooring - Living", totalQty: 320, completedQty: 0, unit: "sqft", status: "not started" },
    ],
    weekTarget: {
      goal: "Complete GF brickwork — 200 more sqm",
      materials: ["11,000 bricks", "30 cement bags", "36 cft sand"],
      workersNeeded: "3 masons + 1 helper",
    },
    materials: [
      { name: "Bricks (wire-cut)", available: 22000, needed: 11000, unit: "nos", priority: "high" },
      { name: "Cement (OPC 53)", available: 50, needed: 30, unit: "bags", priority: "medium" },
      { name: "Sand (river)", available: 20, needed: 36, unit: "cft", priority: "high" },
      { name: "Aggregate 20mm", available: 80, needed: 50, unit: "cft", priority: "low" },
    ],
    checkIns: [
      { time: "Today 8:30 AM", sender: "Ramesh (Supervisor)", message: "3 masons, 2 helpers on site. Starting GF brickwork near staircase.", type: "supervisor" },
      { time: "Today 10:00 AM", sender: "Ganesh (Mason)", message: "Brickwork 80% done on GF living area. Moving to bedroom 1 after lunch.", type: "worker" },
      { time: "Yesterday 6:00 PM", sender: "Ramesh (Supervisor)", message: "Day complete — 280 sqm brickwork finished. Quality check passed.", type: "supervisor" },
    ],
    commands: [
      { cmd: '"36 bricks laid"', desc: "Log brickwork progress" },
      { cmd: '"Cement needed"', desc: "Request cement delivery" },
      { cmd: '"Work done"', desc: "End of day summary" },
      { cmd: '"2 masons on site"', desc: "Report attendance" },
    ],
  },
  Carpenter: {
    workers: ["Suresh (Lead)", "Manoj", "Helper Kiran"],
    dailyWage: 1800,
    wageBreakdown: "2 × ₹800 + 1 × ₹200",
    attendance: { present: 3, absent: 0, totalDays: 5, thisWeek: "Mon–Fri" },
    pendingPayments: "₹9,000 (5 days)",
    workItems: [
      { id: 1, description: "Door Frames", totalQty: 18, completedQty: 6, unit: "nos", status: "in progress" },
      { id: 2, description: "Window Frames", totalQty: 12, completedQty: 4, unit: "nos", status: "in progress" },
      { id: 3, description: "Modular Kitchen", totalQty: 1, completedQty: 0, unit: "set", status: "not started" },
      { id: 4, description: "TV Unit + Storage", totalQty: 1, completedQty: 0, unit: "set", status: "not started" },
    ],
    weekTarget: {
      goal: "Complete door/window frames — 8 more frames",
      materials: ["Teak wood planks 40 ft", "Plywood 12mm — 4 sheets", "Hardware kit"],
      workersNeeded: "2 carpenters + 1 helper",
    },
    materials: [
      { name: "Teak wood planks", available: 60, needed: 40, unit: "ft", priority: "high" },
      { name: "Plywood 12mm", available: 6, needed: 4, unit: "sheets", priority: "medium" },
      { name: "Hardware kit (hinges/locks)", available: 30, needed: 20, unit: "sets", priority: "medium" },
      { name: "Shuttering plywood", available: 20, needed: 10, unit: "sheets", priority: "low" },
    ],
    checkIns: [
      { time: "Today 9:00 AM", sender: "Suresh (Lead)", message: "Door frames 6/18 complete. Working on window frames now.", type: "supervisor" },
      { time: "Today 1:30 PM", sender: "Manoj (Carpenter)", message: "Lunch break. 4 window frames cut to size.", type: "worker" },
      { time: "Yesterday 7:00 PM", sender: "Suresh", message: "Door frames for all bedrooms done. Starting hall frame tomorrow.", type: "supervisor" },
    ],
    commands: [
      { cmd: '"Door frames 6/10"', desc: "Log frame progress" },
      { cmd: '"Wood required"', desc: "Request wood delivery" },
      { cmd: '"Shuttering done"', desc: "Report shuttering completion" },
      { cmd: '"3 carpenters on site"', desc: "Report attendance" },
    ],
  },
  Plumber: {
    workers: ["Prakash (Lead)", "Helper Sunil"],
    dailyWage: 1400,
    wageBreakdown: "1 × ₹800 + 1 × ₹600",
    attendance: { present: 2, absent: 0, totalDays: 5, thisWeek: "Mon–Fri" },
    pendingPayments: "₹7,000 (5 days)",
    workItems: [
      { id: 1, description: "Water Supply Pipes", totalQty: 200, completedQty: 80, unit: "m", status: "in progress" },
      { id: 2, description: "Drainage Pipes", totalQty: 150, completedQty: 0, unit: "m", status: "not started" },
      { id: 3, description: "Bathroom Fixtures", totalQty: 3, completedQty: 1, unit: "sets", status: "in progress" },
      { id: 4, description: "Kitchen Sink + Plumbing", totalQty: 1, completedQty: 0, unit: "set", status: "not started" },
    ],
    weekTarget: {
      goal: "Complete GF water supply lines + 2 bathroom rough-ins",
      materials: ["PVC pipes 80m", "CPVC fittings 40nos", "Bathroom accessories"],
      workersNeeded: "1 plumber + 1 helper",
    },
    materials: [
      { name: "PVC pipes (1\")", available: 100, needed: 80, unit: "m", priority: "high" },
      { name: "CPVC fittings", available: 60, needed: 40, unit: "nos", priority: "medium" },
      { name: "Bathroom accessories", available: 0, needed: 3, unit: "sets", priority: "high" },
      { name: "Water tank (500L)", available: 0, needed: 1, unit: "nos", priority: "medium" },
    ],
    checkIns: [
      { time: "Today 7:45 AM", sender: "Prakash (Lead)", message: "On site. Starting GF water supply lines near overhead tank.", type: "supervisor" },
      { time: "Yesterday 5:30 PM", sender: "Prakash", message: "Master bathroom rough-in 60% complete. Need pipe bends.", type: "supervisor" },
    ],
    commands: [
      { cmd: '"Pipes laid 80m"', desc: "Log pipe laying progress" },
      { cmd: '"Fixtures needed"', desc: "Request fixtures delivery" },
      { cmd: '"Inspection ready"', desc: "Notify ready for inspection" },
    ],
  },
  Electrician: {
    workers: ["Deepak (Lead)", "Helper Ajay"],
    dailyWage: 1500,
    wageBreakdown: "1 × ₹900 + 1 × ₹600",
    attendance: { present: 2, absent: 1, totalDays: 5, thisWeek: "Mon–Fri" },
    pendingPayments: "₹6,300 (4 days)",
    workItems: [
      { id: 1, description: "Conduit Wiring (Electrical)", totalQty: 350, completedQty: 0, unit: "m", status: "not started" },
      { id: 2, description: "Switch & Socket Points", totalQty: 45, completedQty: 0, unit: "nos", status: "not started" },
      { id: 3, description: "LED Light Fixtures", totalQty: 28, completedQty: 0, unit: "nos", status: "not started" },
    ],
    weekTarget: {
      goal: "Start conduit work on GF after brickwork inspection",
      materials: ["Conduit pipes 500m", "Wiring (1.5 sqmm) 800m", "MCB box 12nos"],
      workersNeeded: "1 electrician + 1 helper",
    },
    materials: [
      { name: "Conduit pipes (20mm)", available: 200, needed: 500, unit: "m", priority: "high" },
      { name: "Wiring (1.5 sqmm)", available: 400, needed: 800, unit: "m", priority: "high" },
      { name: "MCB distribution box", available: 6, needed: 12, unit: "nos", priority: "medium" },
      { name: "LED fixtures", available: 0, needed: 28, unit: "nos", priority: "low" },
    ],
    checkIns: [
      { time: "Yesterday 4:00 PM", sender: "Deepak (Lead)", message: "Brickwork not yet ready for conduit. Waiting on mason schedule.", type: "supervisor" },
    ],
    commands: [
      { cmd: '"Conduits done 0m"', desc: "Log conduit progress" },
      { cmd: '"Wiring done"', desc: "Report wiring completion" },
      { cmd: '"Points completed"', desc: "Log switch point progress" },
    ],
  },
  "Bar Bender": {
    workers: ["Ravi (Lead)", "Helper Santosh"],
    dailyWage: 2000,
    wageBreakdown: "1 × ₹1100 + 1 × ₹900",
    attendance: { present: 2, absent: 0, totalDays: 3, thisWeek: "Wed–Fri" },
    pendingPayments: "₹6,000 (3 days)",
    workItems: [
      { id: 1, description: "RCC Slab - GF", totalQty: 800, completedQty: 800, unit: "sqft", status: "completed" },
      { id: 2, description: "RCC Slab - FF", totalQty: 800, completedQty: 0, unit: "sqft", status: "not started" },
      { id: 3, description: "Columns & Beams", totalQty: 24, completedQty: 12, unit: "nos", status: "in progress" },
    ],
    weekTarget: {
      goal: "Complete GF columns + start FF slab centering",
      materials: ["Steel rods TMT 12mm 500m", "Steel rods 8mm 800m", "Binding wire 25kg"],
      workersNeeded: "1 bar bender + 1 helper",
    },
    materials: [
      { name: "TMT Steel 12mm", available: 500, needed: 500, unit: "m", priority: "high" },
      { name: "TMT Steel 8mm", available: 400, needed: 800, unit: "m", priority: "high" },
      { name: "Binding wire", available: 15, needed: 25, unit: "kg", priority: "medium" },
      { name: "Shuttering material", available: 1200, needed: 800, unit: "sqft", priority: "high" },
    ],
    checkIns: [
      { time: "Today 8:00 AM", sender: "Ravi (Lead)", message: "GF slab steel complete. Starting column steel for FF.", type: "supervisor" },
      { time: "Yesterday 7:00 PM", sender: "Ravi", message: "GF slab 800 sqft — rebar complete. Quality OK.", type: "supervisor" },
    ],
    commands: [
      { cmd: '"Steel 500m bent"', desc: "Log rebar bending progress" },
      { cmd: '"Stands ready"', desc: "Report centering ready" },
      { cmd: '"Concrete poured"', desc: "Log concrete pour completion" },
    ],
  },
  Painter: {
    workers: ["Mohan (Lead)"],
    dailyWage: 700,
    wageBreakdown: "1 × ₹700",
    attendance: { present: 1, absent: 0, totalDays: 5, thisWeek: "Mon–Fri" },
    pendingPayments: "₹3,500 (5 days)",
    workItems: [
      { id: 1, description: "Primer - Internal", totalQty: 1800, completedQty: 0, unit: "sqft", status: "not started" },
      { id: 2, description: "Paint - Internal (2 coats)", totalQty: 1800, completedQty: 0, unit: "sqft", status: "not started" },
      { id: 3, description: "Exterior Paint", totalQty: 2000, completedQty: 0, unit: "sqft", status: "not started" },
    ],
    weekTarget: {
      goal: "Pending — depends on internal plaster completion",
      materials: ["Wall primer 50L", "Interior paint 100L", "Exterior paint 80L"],
      workersNeeded: "1 painter",
    },
    materials: [
      { name: "Wall primer", available: 20, needed: 50, unit: "L", priority: "low" },
      { name: "Interior paint (Asian)", available: 30, needed: 100, unit: "L", priority: "low" },
      { name: "Exterior paint", available: 10, needed: 80, unit: "L", priority: "low" },
      { name: "Paint rollers + trays", available: 4, needed: 6, unit: "sets", priority: "low" },
    ],
    checkIns: [
      { time: "Yesterday 6:00 PM", sender: "Mohan (Lead)", message: "Waiting for plaster to finish. Will start primer next week.", type: "supervisor" },
    ],
    commands: [
      { cmd: '"Primer done"', desc: "Log primer completion" },
      { cmd: '"Paint 1st coat"', desc: "Log paint coat progress" },
      { cmd: '"Touchup needed"', desc: "Report touch-up requirements" },
    ],
  },
};

export default function TradeDashboard() {
  const [selectedTrade, setSelectedTrade] = useState("Mason");
  const [copiedCmd, setCopiedCmd] = useState(null);
  const [expandedIssues, setExpandedIssues] = useState({});
  const [activeFilter, setActiveFilter] = useState("all");

  const isAllTrades = selectedTrade === "All Trades";
  const tradesToShow = isAllTrades ? Object.keys(TRADE_DATA) : [selectedTrade];
  const currentColor = TRADE_COLORS[selectedTrade];

  const copyToClipboard = (cmd) => {
    navigator.clipboard?.writeText(cmd);
    setCopiedCmd(cmd);
    setTimeout(() => setCopiedCmd(null), 2000);
  };

  const renderProgressBar = (pct) => {
    let barColor = "bg-gray-300";
    if (pct >= 100) barColor = "bg-green-500";
    else if (pct >= 60) barColor = "bg-blue-500";
    else if (pct >= 25) barColor = "bg-amber-400";
    return barColor;
  };

  const renderStatusBadge = (status) => {
    const config = STATUS_CONFIG[status] || STATUS_CONFIG["not started"];
    return (
      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${config.bg} ${config.text}`}>
        <span className={`w-1.5 h-1.5 rounded-full ${config.dot}`} />
        {config.label}
      </span>
    );
  };

  const renderMaterialCard = (mat, priority) => {
    const shortage = mat.needed - mat.available;
    const isAvailable = mat.available >= mat.needed;
    return (
      <div className="bg-white rounded-xl border border-stone-200 p-3.5 shadow-sm">
        <div className="flex items-start justify-between mb-2">
          <div>
            <p className="text-sm font-medium text-ink">{mat.name}</p>
            <p className="text-xs text-muted mt-0.5">
              {mat.available} / {mat.needed} {mat.unit} available
            </p>
          </div>
          {priority === "high" && (
            <span className="text-xs bg-red-50 text-red-700 px-2 py-0.5 rounded-full font-medium">Urgent</span>
          )}
          {priority === "medium" && (
            <span className="text-xs bg-amber-50 text-amber-700 px-2 py-0.5 rounded-full font-medium">Soon</span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <div className="flex-1 h-2 bg-stone-100 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all ${isAvailable ? "bg-green-500" : "bg-red-400"}`}
              style={{ width: `${Math.min(100, (mat.available / mat.needed) * 100)}%` }}
            />
          </div>
          <span className={`text-xs font-medium ${isAvailable ? "text-green-600" : "text-red-500"}`}>
            {isAvailable ? "OK" : `${shortage} short`}
          </span>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-5">
      {/* Section 1: Trade Selector */}
      <div>
        <h2 className="text-lg font-semibold text-ink mb-3">Trade Dashboard</h2>
        <div className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1 scrollbar-hide">
          {TRADES.map((trade) => {
            const color = TRADE_COLORS[trade];
            const isActive = selectedTrade === trade;
            return (
              <button
                key={trade}
                onClick={() => setSelectedTrade(trade)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                  isActive
                    ? `${color.chip} shadow-md scale-105`
                    : "bg-white text-muted border border-stone-200 hover:border-stone-300"
                }`}
              >
                {trade}
              </button>
            );
          })}
        </div>
      </div>

      {isAllTrades ? (
        /* All Trades Overview */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Object.entries(TRADE_DATA).map(([trade, data]) => {
            const color = TRADE_COLORS[trade];
            const completedItems = data.workItems.filter((w) => w.status === "completed").length;
            const totalItems = data.workItems.length;
            const overallProgress = data.workItems.reduce((s, w) => s + (w.completedQty / w.totalQty) * 100, 0) / totalItems;
            return (
              <div key={trade} className="bg-white rounded-2xl border border-stone-200 p-5 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className={`w-3 h-3 rounded-full ${color.bg}`} />
                    <h3 className="font-semibold text-ink">{trade}</h3>
                  </div>
                  <span className="text-xs text-muted">{data.workers.length} workers</span>
                </div>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-muted">Overall Progress</span>
                      <span className="font-medium text-ink">{Math.round(overallProgress)}%</span>
                    </div>
                    <div className="h-2 bg-stone-100 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${color.bg}`} style={{ width: `${Math.min(100, overallProgress)}%` }} />
                    </div>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-muted">Items: {completedItems}/{totalItems} done</span>
                    <span className="font-medium text-ink">₹{data.dailyWage.toLocaleString()}/day</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs ${color.light} ${color.text} font-medium`}>
                      {data.attendance.present}/{data.attendance.totalDays} present
                    </span>
                    {data.pendingPayments && (
                      <span className="text-xs text-red-600 font-medium">⚠ {data.pendingPayments}</span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Single Trade Detail */
        <div className="space-y-5">
          {/* Section 2: Trade Summary */}
          <div className="bg-white rounded-2xl border border-stone-200 p-5 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <span className={`w-4 h-4 rounded-full ${currentColor.bg}`} />
              <h3 className="font-semibold text-ink text-lg">{selectedTrade} — Summary</h3>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="bg-cream rounded-xl p-3.5">
                <p className="text-xs text-muted mb-1">Workers</p>
                <p className="text-lg font-semibold text-ink">{TRADE_DATA[selectedTrade].workers.length}</p>
                <p className="text-xs text-muted mt-1">{TRADE_DATA[selectedTrade].workers.join(", ")}</p>
              </div>
              <div className="bg-cream rounded-xl p-3.5">
                <p className="text-xs text-muted mb-1">Daily Wage</p>
                <p className="text-lg font-semibold text-ink">₹{TRADE_DATA[selectedTrade].dailyWage.toLocaleString()}</p>
                <p className="text-xs text-muted mt-1">{TRADE_DATA[selectedTrade].wageBreakdown}</p>
              </div>
              <div className="bg-cream rounded-xl p-3.5">
                <p className="text-xs text-muted mb-1">This Week</p>
                <p className="text-lg font-semibold text-ink">{TRADE_DATA[selectedTrade].attendance.present}/{TRADE_DATA[selectedTrade].attendance.totalDays}</p>
                <p className="text-xs text-muted mt-1">Present / Working days</p>
              </div>
              <div className="bg-cream rounded-xl p-3.5">
                <p className="text-xs text-muted mb-1">Pending Payment</p>
                <p className="text-lg font-semibold text-red-600">{TRADE_DATA[selectedTrade].pendingPayments}</p>
                <p className="text-xs text-muted mt-1">Settle before weekend</p>
              </div>
            </div>
          </div>

          {/* Section 3: Work Assigned (BOQ) */}
          <div className="bg-white rounded-2xl border border-stone-200 p-5 shadow-sm">
            <h3 className="font-semibold text-ink text-lg mb-4">Work Assigned (BOQ)</h3>
            <div className="space-y-4">
              {TRADE_DATA[selectedTrade].workItems.map((item) => {
                const pct = Math.round((item.completedQty / item.totalQty) * 100);
                return (
                  <div key={item.id} className="bg-cream rounded-xl p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <h4 className="text-sm font-medium text-ink">{item.description}</h4>
                        <p className="text-xs text-muted mt-0.5">
                          {item.completedQty.toLocaleString()} / {item.totalQty.toLocaleString()} {item.unit}
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="text-sm font-semibold text-ink">{pct}%</span>
                        {renderStatusBadge(item.status)}
                      </div>
                    </div>
                    <div className="h-3 bg-white rounded-full overflow-hidden shadow-inner">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${renderProgressBar(pct)}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <p className="text-xs text-muted mt-1.5">
                      {pct < 100 ? `${(item.totalQty - item.completedQty).toLocaleString()} ${item.unit} remaining` : "Complete ✓"}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Section 4: This Week's Target */}
          <div className="bg-white rounded-2xl border border-stone-200 p-5 shadow-sm">
            <h3 className="font-semibold text-ink text-lg mb-4">📋 This Week's Target</h3>
            <div className="space-y-4">
              <div className={`${currentColor.light} ${currentColor.border} border rounded-xl p-4`}>
                <p className="text-sm font-medium text-ink">{TRADE_DATA[selectedTrade].weekTarget.goal}</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-xs font-medium text-muted uppercase tracking-wider mb-2">Materials Needed</p>
                  <ul className="space-y-1.5">
                    {TRADE_DATA[selectedTrade].weekTarget.materials.map((m, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-ink">
                        <span className="w-1.5 h-1.5 rounded-full bg-terracotta" />
                        {m}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-xs font-medium text-muted uppercase tracking-wider mb-2">Workers Needed</p>
                  <p className="text-sm text-ink bg-cream rounded-lg p-3">{TRADE_DATA[selectedTrade].weekTarget.workersNeeded}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Section 5: Material Requirements */}
          <div className="bg-white rounded-2xl border border-stone-200 p-5 shadow-sm">
            <h3 className="font-semibold text-ink text-lg mb-4">📦 Material Requirements</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {TRADE_DATA[selectedTrade].materials.map((mat, i) => (
                <div key={i}>{renderMaterialCard(mat, mat.priority)}</div>
              ))}
            </div>
          </div>

          {/* Section 6: Daily Check-in */}
          <div className="bg-white rounded-2xl border border-stone-200 p-5 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-ink text-lg">💬 Daily Check-ins</h3>
              <button
                onClick={() => {
                  const msg = encodeURIComponent(`Hello ${selectedTrade} team, please share today's site update.`);
                  window.open(`https://wa.me/?text=${msg}`, "_blank");
                }}
                className="flex items-center gap-2 px-4 py-2 bg-[#25D366] text-white rounded-xl text-sm font-medium hover:bg-[#1da851] transition-colors shadow-sm"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
                Send WhatsApp Reminder
              </button>
            </div>
            <div className="space-y-3">
              {TRADE_DATA[selectedTrade].checkIns.map((checkIn, idx) => (
                <div key={idx} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${checkIn.type === "supervisor" ? "bg-terracotta text-white" : "bg-blue-100 text-blue-700"}`}>
                      {checkIn.sender.split(" ")[0][0]}
                    </div>
                    {idx < TRADE_DATA[selectedTrade].checkIns.length - 1 && <div className="w-0.5 flex-1 bg-stone-200 mt-1" />}
                  </div>
                  <div className="flex-1 pb-4">
                    <div className="bg-cream rounded-2xl rounded-tl-sm p-3.5 border border-stone-100">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-medium text-ink">{checkIn.sender}</span>
                        <span className="text-xs text-muted">{checkIn.time}</span>
                      </div>
                      <p className="text-sm text-ink/80 leading-relaxed">{checkIn.message}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section 7: WhatsApp Commands */}
          <div className="bg-white rounded-2xl border border-stone-200 p-5 shadow-sm">
            <h3 className="font-semibold text-ink text-lg mb-1">📱 WhatsApp Commands</h3>
            <p className="text-xs text-muted mb-4">Send these to workers for quick updates</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {TRADE_DATA[selectedTrade].commands.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between bg-cream rounded-xl p-3.5 border border-stone-100">
                  <div>
                    <code className="text-sm font-mono text-ink bg-white px-2 py-1 rounded-lg border border-stone-200">{item.cmd}</code>
                    <p className="text-xs text-muted mt-1.5">{item.desc}</p>
                  </div>
                  <button
                    onClick={() => copyToClipboard(item.cmd.replace(/"/g, ""))}
                    className={`ml-3 p-2 rounded-lg transition-colors flex-shrink-0 ${
                      copiedCmd === item.cmd.replace(/"/g, "")
                        ? "bg-green-100 text-green-700"
                        : "bg-white border border-stone-200 text-muted hover:text-ink hover:border-stone-300"
                    }`}
                    title="Copy command"
                  >
                    {copiedCmd === item.cmd.replace(/"/g, "") ? (
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                    ) : (
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
