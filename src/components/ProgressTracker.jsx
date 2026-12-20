import { useState } from 'react';

const TOTAL_WEEKS = 14;
const TODAY_WEEK = 4; // Simulated current week

const BOQ_ITEMS = [
  { id: 1, name: 'Earthwork Excavation', category: 'Foundation', trade: 'Excavation', plannedStart: 1, plannedEnd: 2, actualStart: 1, actualEnd: 2, status: 'ahead' },
  { id: 2, name: 'PCC', category: 'Foundation', trade: 'Concrete', plannedStart: 1, plannedEnd: 2, actualStart: 1, actualEnd: 2, status: 'ahead' },
  { id: 3, name: 'RCC Footing & Columns', category: 'Foundation', trade: 'RCC', plannedStart: 3, plannedEnd: 5, actualStart: 4, actualEnd: null, progress: 78, status: 'slight-behind' },
  { id: 4, name: 'RCC GF+1 Slab', category: 'Superstructure', trade: 'RCC', plannedStart: 6, plannedEnd: 8, actualStart: null, actualEnd: null, progress: 0, status: 'not-started' },
  { id: 5, name: 'Brickwork', category: 'Superstructure', trade: 'Masonry', plannedStart: 6, plannedEnd: 7, actualStart: 8, actualEnd: null, progress: 58, status: 'behind' },
  { id: 6, name: 'Internal Plaster', category: 'Finishing', trade: 'Plaster', plannedStart: 9, plannedEnd: 10, actualStart: null, actualEnd: null, progress: 0, status: 'not-started' },
  { id: 7, name: 'External Plaster', category: 'Finishing', trade: 'Plaster', plannedStart: 11, plannedEnd: 12, actualStart: null, actualEnd: null, progress: 0, status: 'not-started' },
  { id: 8, name: 'Vitrified Flooring', category: 'Finishing', trade: 'Flooring', plannedStart: 11, plannedEnd: 12, actualStart: null, actualEnd: null, progress: 0, status: 'not-started' },
  { id: 9, name: 'Bathroom Tiling', category: 'Finishing', trade: 'Tiling', plannedStart: 12, plannedEnd: 12, actualStart: null, actualEnd: null, progress: 0, status: 'not-started' },
  { id: 10, name: 'Painting', category: 'Finishing', trade: 'Painting', plannedStart: 13, plannedEnd: 14, actualStart: null, actualEnd: null, progress: 0, status: 'not-started' },
  { id: 11, name: 'Plumbing', category: 'Services', trade: 'Plumbing', plannedStart: 10, plannedEnd: 12, actualStart: null, actualEnd: null, progress: 0, status: 'not-started' },
  { id: 12, name: 'Electrical', category: 'Services', trade: 'Electrical', plannedStart: 10, plannedEnd: 12, actualStart: null, actualEnd: null, progress: 46, status: 'behind' },
];

const ALERTS = [
  {
    id: 1,
    severity: 'high',
    title: 'Brickwork 5 days behind',
    impact: 'Slab casting delayed by 3 days',
    action: 'Schedule overtime masonry crew. Consider prefabricated block option.',
    itemId: 5,
  },
  {
    id: 2,
    severity: 'medium',
    title: 'Electrical started 3 days late',
    impact: 'Contractor delay — may cascade to painting',
    action: 'Escalate with electrical contractor. Add second shift if material is ready.',
    itemId: 12,
  },
  {
    id: 3,
    severity: 'low',
    title: 'RCC Footing & Columns slight behind',
    impact: '1 week slip — GF+1 slab start affected',
    action: 'Monitor formwork progress. Add resources if rebar placement is the bottleneck.',
    itemId: 3,
  },
];

const STATUS_CONFIG = {
  ahead: { label: 'Ahead', color: 'bg-green-100 text-green-700 border-green-200', barColor: 'bg-green-500' },
  'slight-behind': { label: 'Slightly Behind', color: 'bg-yellow-100 text-yellow-700 border-yellow-200', barColor: 'bg-yellow-500' },
  behind: { label: 'Behind', color: 'bg-red-100 text-red-700 border-red-200', barColor: 'bg-red-500' },
  'not-started': { label: 'Not Started', color: 'bg-gray-100 text-gray-500 border-gray-200', barColor: 'bg-gray-300' },
};

const SEVERITY_CONFIG = {
  high: { label: 'High', color: 'bg-red-50 border-red-200 text-red-700', icon: '🔴' },
  medium: { label: 'Medium', color: 'bg-yellow-50 border-yellow-200 text-yellow-700', icon: '🟡' },
  low: { label: 'Low', color: 'bg-blue-50 border-blue-200 text-blue-700', icon: '🔵' },
};

function weekToPixel(week, ganttWidth) {
  return (week / TOTAL_WEEKS) * ganttWidth;
}

function getVariance(item) {
  if (item.actualEnd) {
    return item.plannedEnd - item.actualEnd;
  }
  if (item.actualStart) {
    return item.plannedStart - item.actualStart;
  }
  return null;
}

function formatVariance(days) {
  if (days === null) return '—';
  if (days > 0) return `${days}d ahead`;
  if (days < 0) return `${Math.abs(days)}d behind`;
  return 'On schedule';
}

function getVarianceColor(days) {
  if (days === null) return 'text-muted';
  if (days > 0) return 'text-green-600';
  if (days < 0) return 'text-red-600';
  return 'text-ink';
}

export default function ProgressTracker({ projectName = 'Krishna House' }) {
  const [view, setView] = useState('gantt');
  const [selectedItem, setSelectedItem] = useState(null);
  const [ganttWidth, setGanttWidth] = useState(900);
  const ganttRef = useRef(null);

  // Count statuses
  const counts = BOQ_ITEMS.reduce(
    (acc, item) => {
      acc[item.status] = (acc[item.status] || 0) + 1;
      return acc;
    },
    { ahead: 0, 'slight-behind': 0, behind: 0, 'not-started': 0 }
  );

  // Weighted schedule health
  const totalWeight = BOQ_ITEMS.length;
  const healthScore = Math.round(
    ((counts.ahead * 100 + counts['slight-behind'] * 70) / totalWeight)
  );

  return (
    <div className="bg-paper rounded-2xl shadow-sm">
      {/* Header */}
      <div className="bg-cream p-5 rounded-t-2xl">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-ink">📊 Progress Tracker</h2>
            <p className="text-sm text-muted mt-0.5">
              {projectName} — Week {TODAY_WEEK} of {TOTAL_WEEKS}
            </p>
          </div>
          <div className="flex gap-4 text-sm">
            <div className="text-center">
              <p className="text-xs text-muted uppercase tracking-wider">Planned</p>
              <p className="text-lg font-semibold text-ink">35%</p>
            </div>
            <div className="w-px bg-gray-200" />
            <div className="text-center">
              <p className="text-xs text-muted uppercase tracking-wider">Actual</p>
              <p className="text-lg font-semibold" style={{ color: '#C85A3E' }}>50%</p>
            </div>
            <div className="w-px bg-gray-200" />
            <div className="text-center">
              <p className="text-xs text-muted uppercase tracking-wider">Health</p>
              <p className={`text-lg font-semibold ${healthScore >= 70 ? 'text-green-600' : healthScore >= 40 ? 'text-yellow-600' : 'text-red-600'}`}>
                {healthScore}%
              </p>
            </div>
          </div>
        </div>
        {/* View Toggle */}
        <div className="flex gap-1 mt-4 bg-white rounded-xl p-1 border border-gray-200 w-fit">
          <button
            onClick={() => setView('gantt')}
            className={`px-4 py-1.5 text-sm font-medium rounded-lg transition-colors ${
              view === 'gantt' ? 'bg-ink text-white shadow-sm' : 'text-muted hover:text-ink'
            }`}
          >
            Gantt View
          </button>
          <button
            onClick={() => setView('phase')}
            className={`px-4 py-1.5 text-sm font-medium rounded-lg transition-colors ${
              view === 'phase' ? 'bg-ink text-white shadow-sm' : 'text-muted hover:text-ink'
            }`}
          >
            Phase View
          </button>
        </div>
      </div>

      {/* Gantt View */}
      {view === 'gantt' && (
        <div className="p-4">
          {/* Gantt Chart */}
          <div ref={ganttRef} className="overflow-x-auto -mx-1">
            <div style={{ minWidth: `${TOTAL_WEEKS * 60 + 120}px`, width: '100%' }} className="min-w-[600px]">
              {/* Week markers */}
              <div className="flex border-b border-gray-200 ml-[120px]">
                {Array.from({ length: TOTAL_WEEKS }, (_, i) => i + 1).map((week) => (
                  <div key={week} className="flex-1 text-center text-xs text-muted py-1 border-l border-gray-100 min-w-[60px]">
                    W{week}
                  </div>
                ))}
              </div>
              {/* Gantt bars */}
              <div className="relative">
                {BOQ_ITEMS.map((item) => {
                  const plannedLeft = weekToPixel(item.plannedStart - 1, ganttWidth) + 120;
                  const plannedWidth = weekToPixel((item.plannedEnd - item.plannedStart) + 1, ganttWidth);
                  const config = STATUS_CONFIG[item.status];
                  const isActive = selectedItem?.id === item.id;

                  return (
                    <div
                      key={item.id}
                      onClick={() => setSelectedItem(isActive ? null : item)}
                      className={`flex items-center border-b border-gray-50 hover:bg-gray-50/50 cursor-pointer transition-colors ${
                        isActive ? 'bg-terracotta/5' : ''
                      }`}
                    >
                      {/* Label */}
                      <div className="w-[120px] pr-3 py-2.5 flex-shrink-0">
                        <p className="text-xs font-medium text-ink truncate">{item.name}</p>
                        <p className="text-xs text-muted">{item.category}</p>
                      </div>
                      {/* Bar area */}
                      <div className="relative flex-1 h-[36px]" style={{ width: `${ganttWidth - 120}px` }}>
                        {/* Grid lines */}
                        {Array.from({ length: TOTAL_WEEKS }, (_, i) => i + 1).map((week) => (
                          <div
                            key={week}
                            className="absolute top-0 bottom-0 border-l border-gray-100"
                            style={{ left: `${weekToPixel(week - 1, ganttWidth)}px` }}
                          />
                        ))}
                        {/* Today marker */}
                        <div
                          className="absolute top-0 bottom-0 w-0.5 bg-red-500 z-10"
                          style={{ left: `${weekToPixel(TODAY_WEEK - 1, ganttWidth)}px` }}
                        >
                          <span className="absolute -top-4 left-1/2 -translate-x-1/2 text-[10px] text-red-500 font-medium whitespace-nowrap bg-paper px-1">
                            Today
                          </span>
                        </div>
                        {/* Planned bar */}
                        <div
                          className="absolute top-[6px] h-[12px] rounded-full bg-gray-200"
                          style={{
                            left: `${weekToPixel(item.plannedStart - 1, ganttWidth)}px`,
                            width: `${weekToPixel((item.plannedEnd - item.plannedStart) + 1, ganttWidth)}px`,
                          }}
                        />
                        {/* Actual bar */}
                        {item.actualStart && (
                          <div
                            className={`absolute top-[18px] h-[10px] rounded-full ${config.barColor}`}
                            style={{
                              left: `${weekToPixel(item.actualStart - 1, ganttWidth)}px`,
                              width: item.actualEnd
                                ? `${weekToPixel((item.actualEnd - item.actualStart) + 1, ganttWidth)}px`
                                : `${(item.progress / 100) * weekToPixel((item.plannedEnd - item.actualStart) + 1, ganttWidth)}px`,
                            }}
                          />
                        )}
                        {/* Progress label */}
                        {item.progress !== undefined && item.progress > 0 && (
                          <span className="absolute top-[18px] text-[10px] font-medium text-ink bg-paper/80 px-1 rounded" style={{
                            left: `${weekToPixel(item.actualStart - 1, ganttWidth)}px`,
                          }}>
                            {item.progress}%
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
          {/* Legend */}
          <div className="flex flex-wrap gap-4 mt-4 pt-3 border-t border-gray-100 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-4 h-2.5 rounded-full bg-gray-200" />
              <span className="text-muted">Planned duration</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-2.5 rounded-full bg-green-500" />
              <span className="text-muted">Ahead of schedule</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-2.5 rounded-full bg-yellow-500" />
              <span className="text-muted">Slightly behind</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-2.5 rounded-full bg-red-500" />
              <span className="text-muted">Behind schedule</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-2.5 rounded-full bg-red-500" style={{ height: '2px' }} />
              <span className="text-muted">Today</span>
            </div>
          </div>
        </div>
      )}

      {/* Phase View */}
      {view === 'phase' && (
        <div className="p-4 space-y-4">
          {['Foundation', 'Superstructure', 'Finishing', 'Services'].map((phase) => {
            const phaseItems = BOQ_ITEMS.filter((i) => i.category === phase);
            const phaseHealth = phaseItems.every((i) => i.status === 'ahead')
              ? 'ahead'
              : phaseItems.some((i) => i.status === 'behind' || i.status === 'slight-behind')
                ? 'behind'
                : 'neutral';
            const phaseConfig = STATUS_CONFIG[phaseHealth] || STATUS_CONFIG['not-started'];
            return (
              <div key={phase} className="bg-white rounded-xl p-4 border border-gray-100">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-ink">{phase}</h3>
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-full border ${phaseConfig.color}`}>
                    {phaseConfig.label}
                  </span>
                </div>
                <div className="space-y-2">
                  {phaseItems.map((item) => (
                    <div key={item.id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-b-0">
                      <div>
                        <p className="text-sm font-medium text-ink">{item.name}</p>
                        <p className="text-xs text-muted">
                          Planned: Week {item.plannedStart}–{item.plannedEnd}
                          {item.actualStart && ` | Actual: Week ${item.actualStart}${item.actualEnd ? `–${item.actualEnd}` : ''}`}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        {item.progress !== undefined && item.progress > 0 && (
                          <span className="text-xs text-muted">{item.progress}%</span>
                        )}
                        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${STATUS_CONFIG[item.status].color}`}>
                          {STATUS_CONFIG[item.status].label}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Item Detail Card */}
      {selectedItem && (
        <div className="mx-4 mb-4 p-4 bg-white rounded-xl border border-gray-200 shadow-sm">
          <div className="flex items-start justify-between mb-3">
            <div>
              <h4 className="font-semibold text-ink">{selectedItem.name}</h4>
              <p className="text-xs text-muted">{selectedItem.trade} · {selectedItem.category}</p>
            </div>
            <span className={`text-xs font-medium px-2.5 py-1 rounded-full border ${STATUS_CONFIG[selectedItem.status].color}`}>
              {STATUS_CONFIG[selectedItem.status].label}
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
            <div>
              <p className="text-xs text-muted mb-0.5">Planned Start</p>
              <p className="text-ink font-medium">Week {selectedItem.plannedStart}</p>
            </div>
            <div>
              <p className="text-xs text-muted mb-0.5">Planned End</p>
              <p className="text-ink font-medium">Week {selectedItem.plannedEnd}</p>
            </div>
            <div>
              <p className="text-xs text-muted mb-0.5">Actual Progress</p>
              <p className="text-ink font-medium">
                {selectedItem.actualStart ? `Week ${selectedItem.actualStart}` : 'Not started'}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted mb-0.5">Variance</p>
              <p className={`font-medium ${getVarianceColor(getVariance(selectedItem))}`}>
                {formatVariance(getVariance(selectedItem))}
              </p>
            </div>
          </div>
          {selectedItem.progress !== undefined && (
            <div className="mt-3">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-muted">Completion</span>
                <span className="font-medium text-ink">{selectedItem.progress}%</span>
              </div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${STATUS_CONFIG[selectedItem.status].barColor}`}
                  style={{ width: `${selectedItem.progress}%` }}
                />
              </div>
            </div>
          )}
        </div>
      )}

      {/* Summary Stats */}
      <div className="px-4 pb-4">
        <div className="bg-white rounded-xl p-4 border border-gray-100">
          <h3 className="text-sm font-semibold text-ink mb-3">Schedule Summary</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="text-center p-3 bg-green-50 rounded-xl">
              <p className="text-2xl font-bold text-green-600">{counts.ahead}</p>
              <p className="text-xs text-green-700 font-medium">Ahead</p>
            </div>
            <div className="text-center p-3 bg-yellow-50 rounded-xl">
              <p className="text-2xl font-bold text-yellow-600">{counts['slight-behind']}</p>
              <p className="text-xs text-yellow-700 font-medium">Slightly Behind</p>
            </div>
            <div className="text-center p-3 bg-red-50 rounded-xl">
              <p className="text-2xl font-bold text-red-600">{counts.behind}</p>
              <p className="text-xs text-red-700 font-medium">Behind</p>
            </div>
            <div className="text-center p-3 bg-gray-50 rounded-xl">
              <p className="text-2xl font-bold text-gray-500">{counts['not-started']}</p>
              <p className="text-xs text-gray-600 font-medium">Not Started</p>
            </div>
          </div>
        </div>
      </div>

      {/* Alerts */}
      {ALERTS.length > 0 && (
        <div className="px-4 pb-5">
          <h3 className="text-sm font-semibold text-ink mb-3">⚠️ Delays & Alerts</h3>
          <div className="space-y-2">
            {ALERTS.map((alert) => {
              const sevConfig = SEVERITY_CONFIG[alert.severity];
              return (
                <div key={alert.id} className={`p-3 rounded-xl border ${sevConfig.color}`}>
                  <div className="flex items-start gap-2">
                    <span className="text-sm mt-0.5">{sevConfig.icon}</span>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{alert.title}</p>
                      <p className="text-xs mt-0.5 opacity-80">Impact: {alert.impact}</p>
                      <p className="text-xs mt-1 font-medium opacity-90">Suggested: {alert.action}</p>
                    </div>
                    <button
                      onClick={() => setSelectedItem(BOQ_ITEMS.find((i) => i.id === alert.itemId))}
                      className="text-xs underline opacity-70 hover:opacity-100 whitespace-nowrap"
                    >
                      View item
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
