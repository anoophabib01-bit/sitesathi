import { useState, useMemo, useRef } from 'react';

const TERRACOTTA = '#C85A3E';
const WHATSAPP_GREEN = '#25D366';
const GREEN = '#10B981';
const RED = '#EF4444';
const GRAY_BG = '#E5E7EB';
const TOTAL_WEEKS = 16;

const TODAY_WEEK = 8;

const PHASE_ORDER = ['Foundation', 'Structure', 'Masonry', 'Slab', 'Finishing', 'Services'];

const PHASE_ICON = {
  Foundation: '🏗️',
  Structure: '🏢',
  Masonry: '🧱',
  Slab: '💧',
  Finishing: '🎨',
  Services: '⚡',
};

const DRAWING_DEPENDENCIES = {
  'Foundation → Columns': 'Columns need foundation',
  'Brickwork → Slab casting': 'Slab can\'t start until brickwork done',
  'Columns → Slab': 'Slab needs columns',
  'Electrical → Painting': 'Painting after electrical',
  'Plumbing → Flooring': 'Flooring after plumbing',
};

const INITIAL_TASKS = [
  {
    id: 1,
    name: 'Earthwork Excavation',
    category: 'Foundation',
    plannedStart: 1,
    plannedEnd: 2,
    actualStart: 1,
    actualEnd: 2,
    status: 'ahead',
    progress: 100,
    delayDays: 0,
    dependencies: [],
    note: '',
  },
  {
    id: 2,
    name: 'PCC',
    category: 'Foundation',
    plannedStart: 1,
    plannedEnd: 2,
    actualStart: 1,
    actualEnd: 2,
    status: 'ahead',
    progress: 100,
    delayDays: 0,
    dependencies: [],
    note: '',
  },
  {
    id: 3,
    name: 'RCC Footing & Columns',
    category: 'Foundation',
    plannedStart: 3,
    plannedEnd: 5,
    actualStart: 4,
    actualEnd: null,
    progress: 78,
    status: 'slight-behind',
    delayDays: 7,
    dependencies: ['Foundation → Columns'],
    note: 'Rebar delivery delayed 3 days',
  },
  {
    id: 4,
    name: 'RCC Slab Casting',
    category: 'Slab',
    plannedStart: 8,
    plannedEnd: 10,
    actualStart: null,
    actualEnd: null,
    progress: 0,
    status: 'delayed',
    delayDays: 14,
    dependencies: ['Brickwork → Slab casting', 'Columns → Slab'],
    note: 'Delayed by brickwork slip',
  },
  {
    id: 5,
    name: 'Brickwork',
    category: 'Masonry',
    plannedStart: 6,
    plannedEnd: 7,
    actualStart: 8,
    actualEnd: null,
    progress: 58,
    status: 'behind',
    delayDays: 14,
    dependencies: [],
    note: 'Mason unavailable — started late',
  },
  {
    id: 6,
    name: 'Internal Plaster',
    category: 'Finishing',
    plannedStart: 11,
    plannedEnd: 12,
    actualStart: null,
    actualEnd: null,
    progress: 0,
    status: 'delayed',
    delayDays: 14,
    dependencies: ['Brickwork → Slab casting'],
    note: 'Delayed — waiting on slab',
  },
  {
    id: 7,
    name: 'External Plaster',
    category: 'Finishing',
    plannedStart: 13,
    plannedEnd: 14,
    actualStart: null,
    actualEnd: null,
    progress: 0,
    status: 'delayed',
    delayDays: 14,
    dependencies: ['Brickwork → Slab casting'],
    note: 'Delayed — waiting on brickwork',
  },
  {
    id: 8,
    name: 'Vitrified Flooring',
    category: 'Finishing',
    plannedStart: 13,
    plannedEnd: 14,
    actualStart: null,
    actualEnd: null,
    progress: 0,
    status: 'delayed',
    delayDays: 14,
    dependencies: ['Plumbing → Flooring'],
    note: 'Delayed — plumbing not done',
  },
  {
    id: 9,
    name: 'Bathroom Tiling',
    category: 'Finishing',
    plannedStart: 12,
    plannedEnd: 13,
    actualStart: null,
    actualEnd: null,
    progress: 0,
    status: 'delayed',
    delayDays: 14,
    dependencies: ['Plumbing → Flooring'],
    note: 'Delayed — waiting on plumbing',
  },
  {
    id: 10,
    name: 'Painting',
    category: 'Finishing',
    plannedStart: 15,
    plannedEnd: 17,
    actualStart: null,
    actualEnd: null,
    progress: 0,
    status: 'delayed',
    delayDays: 14,
    dependencies: ['Electrical → Painting'],
    note: 'Delayed — electrical behind',
  },
  {
    id: 11,
    name: 'Plumbing',
    category: 'Services',
    plannedStart: 11,
    plannedEnd: 12,
    actualStart: null,
    actualEnd: null,
    progress: 0,
    status: 'delayed',
    delayDays: 14,
    dependencies: ['Plumbing → Flooring'],
    note: 'Delayed — slab pushed',
  },
  {
    id: 12,
    name: 'Electrical',
    category: 'Services',
    plannedStart: 11,
    plannedEnd: 12,
    actualStart: null,
    actualEnd: null,
    progress: 0,
    status: 'delayed',
    delayDays: 14,
    dependencies: ['Electrical → Painting'],
    note: 'Delayed — slab pushed',
  },
];

const STATUS_CONFIG = {
  ahead: { label: 'Ahead', color: 'bg-green-50 text-green-700 border-green-200', barColor: '#10B981' },
  'slight-behind': { label: 'Slightly Behind', color: 'bg-yellow-50 text-yellow-700 border-yellow-200', barColor: '#F59E0B' },
  behind: { label: 'Behind', color: 'bg-red-50 text-red-700 border-red-200', barColor: '#EF4444' },
  delayed: { label: 'Delayed', color: 'bg-red-50 text-red-700 border-red-200', barColor: '#EF4444' },
  'not-started': { label: 'Not Started', color: 'bg-gray-100 text-gray-500 border-gray-200', barColor: '#9CA3AF' },
};

function weekToPixel(week) {
  return (week / TOTAL_WEEKS) * 100;
}

function getDelayLabel(delayDays) {
  if (delayDays <= 0) return 'On schedule';
  const weeks = Math.floor(delayDays / 7);
  const days = delayDays % 7;
  if (weeks === 0) return `${days} day delay`;
  if (days === 0) return `${weeks} week delay`;
  return `${weeks}w ${days}d delay`;
}

function buildCascadeMap(tasks) {
  const children = {};
  const byName = {};
  tasks.forEach((t) => {
    byName[t.id] = t;
    t.dependencies.forEach((depKey) => {
      if (!children[depKey]) children[depKey] = [];
      children[depKey].push(t.id);
    });
  });
  return { children, byName };
}

function collectCascade(triggerId, children, byName, depth = 0) {
  const result = [];
  const queue = [{ id: triggerId, depth }];
  const seen = new Set();
  while (queue.length > 0) {
    const { id, depth: d } = queue.shift();
    if (seen.has(id)) continue;
    seen.add(id);
    const t = byName[id];
    if (!t) continue;
    if (d > 0) result.push({ id: t.id, name: t.name, depth: d });
    const depKey = `${t.name} → ${t.dependencies}`;
    const kids = children[t.id] || [];
    kids.forEach((kidId) => queue.push({ id: kidId, depth: d + 1 }));
  }
  return result;
}

export default function LinkedGantt({ projectName = 'Krishna House' }) {
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [selectedTask, setSelectedTask] = useState(null);
  const [expandedPhases, setExpandedPhases] = useState(
    Object.fromEntries(PHASE_ORDER.map((p) => [p, true]))
  );
  const [timelineShift, setTimelineShift] = useState({});

  const { children, byName } = useMemo(() => buildCascadeMap(tasks), [tasks]);

  const delayedTasks = useMemo(
    () => tasks.filter((t) => t.status === 'behind' || t.status === 'delayed'),
    [tasks]
  );

  const cascadeTrigger = useMemo(() => {
    if (delayedTasks.length === 0) return [];
    return collectCascade(delayedTasks[0].id, children, byName);
  }, [delayedTasks, children, byName]);

  const overallProgress = useMemo(() => {
    const total = tasks.reduce((sum, t) => sum + (t.progress || 0), 0);
    return Math.round(total / tasks.length);
  }, [tasks]);

  const overallDelayDays = useMemo(() => {
    const delays = tasks.filter((t) => t.delayDays > 0);
    if (delays.length === 0) return 0;
    return Math.max(...delays.map((t) => t.delayDays));
  }, [tasks]);

  const togglePhase = (phase) => {
    setExpandedPhases((prev) => ({ ...prev, [phase]: !prev[phase] }));
  };

  const adjustTimeline = (taskId, newDelayDays) => {
    setTimelineShift((prev) => ({ ...prev, [taskId]: newDelayDays }));
    setTasks((prev) => {
      const updated = prev.map((t) => {
        if (t.id !== taskId) return t;
        const delay = newDelayDays;
        return {
          ...t,
          delayDays: delay,
          status: delay === 0 ? (t.progress >= 100 ? 'ahead' : 'not-started') : 'behind',
          note: delay === 0 ? '' : t.note || `Adjusted: ${delay} day delay`,
        };
      });
      return updated;
    });
    setSelectedTask(null);
  };

  const addNote = (taskId, note) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, note } : t))
    );
  };

  const groupedTasks = useMemo(() => {
    const groups = {};
    PHASE_ORDER.forEach((p) => {
      groups[p] = tasks.filter((t) => t.category === p);
    });
    return groups;
  }, [tasks]);

  const selectedFull = useMemo(
    () => tasks.find((t) => t.id === selectedTask),
    [tasks, selectedTask]
  );

  return (
    <div className="bg-paper rounded-2xl shadow-sm">
      {/* Header */}
      <div className="bg-cream p-5 rounded-t-2xl">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-ink">📅 Linked Gantt</h2>
            <p className="text-sm text-muted mt-0.5">
              {projectName} — Week {TODAY_WEEK} of {TOTAL_WEEKS}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 text-sm">
            <div className="text-center">
              <p className="text-xs text-muted uppercase tracking-wider">Progress</p>
              <p className="text-lg font-semibold text-ink">{overallProgress}%</p>
            </div>
            <div className="w-px bg-gray-200" />
            <div className="text-center">
              <p className="text-xs text-muted uppercase tracking-wider">Projected</p>
              <p className="text-lg font-semibold" style={{ color: TERRACOTTA }}>
                {overallDelayDays > 0 ? `+${overallDelayDays}d` : 'On time'}
              </p>
            </div>
            <div className="w-px bg-gray-200" />
            <div className="text-center">
              <p className="text-xs text-muted uppercase tracking-wider">Delays</p>
              <p className="text-lg font-semibold text-red-600">{delayedTasks.length}</p>
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="mt-4 flex flex-wrap gap-3 text-xs">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-gray-300" />
            Planned
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full" style={{ backgroundColor: TERRACOTTA }} />
            Actual / In progress
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full" style={{ backgroundColor: GREEN }} />
            Ahead
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-500" />
            Behind / Delayed
          </span>
        </div>
      </div>

      {/* Delay cascade banner */}
      {delayedTasks.length > 0 && (
        <div className="bg-red-50 border-b border-red-100 px-5 py-3">
          <p className="text-xs font-semibold text-red-700 uppercase tracking-wide">
            Delay Cascade Active
          </p>
          <p className="text-xs text-red-600 mt-1">
            {delayedTasks[0].name} delayed{' '}
            {delayedTasks[0].delayDays > 0
              ? `${Math.floor(delayedTasks[0].delayDays / 7)} weeks`
              : ''}
            {cascadeTrigger.length > 0 && (
              <>
                {' → '}
                {cascadeTrigger.map((c, i) => (
                  <span key={c.id}>
                    {i > 0 && ' → '}
                    <span className="font-medium">{c.name}</span>
                  </span>
                ))}
              </>
            )}
            {overallDelayDays > 0 && (
              <span className="block mt-1 text-red-700 font-medium">
                Overall project delayed {Math.floor(overallDelayDays / 7)} week
                {Math.floor(overallDelayDays / 7) > 1 ? 's' : ''} (from {TOTAL_WEEKS} to{' '}
                {TOTAL_WEEKS + Math.floor(overallDelayDays / 7)} weeks)
              </span>
            )}
          </p>
        </div>
      )}

      {/* Gantt body */}
      <div className="p-4">
        <div className="overflow-x-auto rounded-xl border border-gray-200">
          <div
            className="min-w-[900px]"
            style={{
              width: '100%',
              maxWidth: '1200px',
            }}
          >
            {/* Week grid */}
            <div
              className="flex border-b border-gray-200"
              style={{ marginLeft: '140px' }}
            >
              {Array.from({ length: TOTAL_WEEKS }, (_, i) => i + 1).map((week) => (
                <div
                  key={week}
                  className="flex-1 text-center text-[11px] text-muted py-1.5 border-l border-gray-100 font-medium"
                  style={{ minWidth: '58px' }}
                >
                  W{week}
                </div>
              ))}
            </div>

            {/* Task rows grouped by phase */}
            {PHASE_ORDER.map((phase) => {
              const phaseTasks = groupedTasks[phase] || [];
              if (phaseTasks.length === 0) return null;
              const isExpanded = expandedPhases[phase];
              const phaseDuration = Math.max(...phaseTasks.map((t) => t.plannedEnd)) - Math.min(...phaseTasks.map((t) => t.plannedStart));
              return (
                <div key={phase}>
                  {/* Phase header */}
                  <div className="flex items-center bg-gray-50 border-b border-gray-200 cursor-pointer select-none"
                       onClick={() => togglePhase(phase)}>
                    <div className="w-[140px] pr-3 py-2 flex-shrink-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs">{PHASE_ICON[phase] || '📦'}</span>
                        <span className="text-xs font-semibold text-ink">{phase}</span>
                        <span className="text-[10px] text-muted ml-auto">
                          {phaseDuration}w · {phaseTasks.length} task{phaseTasks.length > 1 ? 's' : ''}
                        </span>
                      </div>
                    </div>
                    <div className="flex-1 relative h-8">
                      {isExpanded && phaseTasks.map((t) => {
                        const left = weekToPixel(t.plannedStart - 1);
                        const width = weekToPixel(t.plannedEnd - t.plannedStart + 1);
                        const config = STATUS_CONFIG[t.status] || STATUS_CONFIG['not-started'];
                        return (
                          <div
                            key={t.id}
                            className="absolute top-1.5 h-5 rounded-full border border-white/80 shadow-sm"
                            style={{
                              left: `${left}%`,
                              width: `${Math.max(width, 2)}%`,
                              backgroundColor: GRAY_BG,
                            }}
                          >
                            <div
                              className="absolute top-0 left-0 h-full rounded-full"
                              style={{
                                width: `${t.progress}%`,
                                backgroundColor: config.barColor,
                              }}
                            />
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Task rows */}
                  {isExpanded && phaseTasks.map((task) => {
                    const config = STATUS_CONFIG[task.status] || STATUS_CONFIG['not-started'];
                    const plannedLeft = weekToPixel(task.plannedStart - 1);
                    const plannedWidth = weekToPixel(task.plannedEnd - task.plannedStart + 1);
                    const actualLeft = task.actualStart ? weekToPixel(task.actualStart - 1) : null;
                    const actualEnd = task.actualEnd ? weekToPixel(task.actualEnd) : null;
                    const actualWidth = actualLeft && actualEnd ? actualEnd - actualLeft : null;
                    const isSelected = selectedTask === task.id;

                    return (
                      <div
                        key={task.id}
                        onClick={() => setSelectedTask(isSelected ? null : task.id)}
                        className={`flex items-center border-b border-gray-50 cursor-pointer transition-colors ${
                          isSelected ? 'bg-terracotta/5' : 'hover:bg-gray-50/70'
                        }`}
                        style={{ height: '42px' }}
                      >
                        {/* Label */}
                        <div className="w-[140px] pr-3 py-2 flex-shrink-0">
                          <div className="flex items-start gap-1.5">
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-medium text-ink truncate">{task.name}</p>
                              <p className="text-[10px] text-muted">
                                {task.status === 'ahead' && '✅ On track'}
                                {task.status === 'slight-behind' && '⚠️ Slight delay'}
                                {task.status === 'behind' && '🔴 Behind'}
                                {task.status === 'delayed' && '🚫 Delayed'}
                                {task.status === 'not-started' && '⬜ Not started'}
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Bar area */}
                        <div className="flex-1 relative" style={{ height: '42px' }}>
                          {/* Week grid lines */}
                          {Array.from({ length: TOTAL_WEEKS }, (_, i) => i + 1).map((week) => (
                            <div
                              key={week}
                              className="absolute top-0 bottom-0 border-l border-gray-100"
                              style={{ left: `${weekToPixel(week - 1)}%` }}
                            />
                          ))}

                          {/* Today marker */}
                          <div
                            className="absolute top-0 bottom-0 w-0.5 bg-red-500 z-10"
                            style={{ left: `${weekToPixel(TODAY_WEEK - 1)}%` }}
                          >
                            <span className="absolute -top-4 left-1/2 -translate-x-1/2 text-[10px] text-red-500 font-medium whitespace-nowrap bg-paper px-1">
                              Today
                            </span>
                          </div>

                          {/* Dependency arrows (shown for tasks with dependencies) */}
                          {task.dependencies.length > 0 && (
                            <div
                              className="absolute bottom-1 h-3 border-t-2 border-dashed z-20"
                              style={{
                                left: `${plannedLeft}%`,
                                width: `${Math.max(plannedWidth, 3)}%`,
                                borderColor: TERRACOTTA,
                                opacity: 0.6,
                              }}
                            >
                              <span className="absolute -right-1 -top-3 text-[8px]" style={{ color: TERRACOTTA }}>
                                →
                              </span>
                            </div>
                          )}

                          {/* Planned bar */}
                          <div
                            className="absolute top-3 h-[22px] rounded-full bg-gray-200/80"
                            style={{
                              left: `${plannedLeft}%`,
                              width: `${Math.max(plannedWidth, 1.5)}%`,
                            }}
                          />

                          {/* Actual bar */}
                          {task.progress > 0 && (
                            <div
                              className="absolute top-3 h-[22px] rounded-full border-2 border-white shadow-sm"
                              style={{
                                left: actualLeft !== null ? `${actualLeft}%` : `${plannedLeft}%`,
                                width: actualWidth ? `${Math.max(actualWidth, 1.5)}%` : `${Math.max(plannedWidth * (task.progress / 100), 1.5)}%`,
                                backgroundColor: config.barColor,
                              }}
                            >
                              {task.status === 'ahead' && actualEnd !== null && actualEnd > weekToPixel(task.plannedEnd) && (
                                <span className="absolute -right-1 -top-3 text-[10px]" style={{ color: GREEN }}>
                                  ✓
                                </span>
                              )}
                              {task.status === 'behind' && actualEnd !== null && actualEnd > weekToPixel(task.plannedEnd) && (
                                <span className="absolute -right-1 -top-3 text-[10px] text-red-500">
                                  ⚠
                                </span>
                              )}
                            </div>
                          )}

                          {/* Delay badge */}
                          {task.delayDays > 0 && (
                            <span className="absolute -right-1 -top-3.5 text-[10px] font-semibold bg-red-500 text-white px-1.5 py-0.5 rounded-full shadow-sm">
                              DELAYED
                            </span>
                          )}

                          {/* Progress label inside bar */}
                          {task.progress > 0 && task.progress < 100 && (
                            <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-white mix-blend-difference">
                              {task.progress}%
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Task detail panel */}
      {selectedFull && (
        <div className="border-t border-gray-200 bg-white p-5">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-sm font-semibold text-ink">{selectedFull.name}</h3>
                <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${STATUS_CONFIG[selectedFull.status]?.color || ''}`}>
                  {STATUS_CONFIG[selectedFull.status]?.label || selectedFull.status}
                </span>
                {selectedFull.delayDays > 0 && (
                  <span className="text-[10px] font-semibold bg-red-500 text-white px-2 py-0.5 rounded-full">
                    {getDelayLabel(selectedFull.delayDays)}
                  </span>
                )}
              </div>
              <div className="mt-2 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs text-muted">
                <div>
                  <p className="text-[10px] uppercase tracking-wide">Planned</p>
                  <p className="text-ink font-medium mt-0.5">
                    W{selectedFull.plannedStart} – W{selectedFull.plannedEnd}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wide">Actual</p>
                  <p className="text-ink font-medium mt-0.5">
                    {selectedFull.actualStart
                      ? `W${selectedFull.actualStart} – ${selectedFull.actualEnd ? 'W' + selectedFull.actualEnd : 'ongoing'}`
                      : 'Not started'}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wide">Progress</p>
                  <p className="text-ink font-medium mt-0.5">{selectedFull.progress}%</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wide">Dependencies</p>
                  <p className="text-ink font-medium mt-0.5">
                    {selectedFull.dependencies.length > 0
                      ? selectedFull.dependencies.join(', ')
                      : 'None'}
                  </p>
                </div>
              </div>
              {selectedFull.note && (
                <p className="mt-2 text-xs text-muted italic">
                  Note: {selectedFull.note}
                </p>
              )}
            </div>
            <div className="flex flex-col gap-2">
              <button
                onClick={() => {
                  const shift = prompt('Enter delay shift in days (negative = move earlier):', '0');
                  const val = parseInt(shift || '0', 10);
                  if (!Number.isNaN(val)) {
                    adjustTimeline(selectedFull.id, Math.max(0, val));
                  }
                }}
                className="px-4 py-2 bg-cream border border-gray-200 rounded-xl text-xs font-medium text-ink hover:bg-cream-dark transition-colors"
              >
                Adjust Timeline
              </button>
              <button
                onClick={() => {
                  const note = prompt('Add a note:', selectedFull.note || '');
                  if (note !== null) addNote(selectedFull.id, note);
                }}
                className="px-4 py-2 bg-cream border border-gray-200 rounded-xl text-xs font-medium text-ink hover:bg-cream-dark transition-colors"
              >
                Add Note
              </button>
            </div>
          </div>

          {/* Cascade impact */}
          {cascadeTrigger.length > 0 && selectedFull.status !== 'ahead' && (
            <div className="mt-4 bg-red-50 rounded-xl p-3 border border-red-100">
              <p className="text-[11px] font-semibold text-red-700 uppercase tracking-wide mb-1">
                Downstream Impact
              </p>
              <div className="flex flex-wrap gap-2">
                {cascadeTrigger
                  .filter((c) => c.depth <= 2)
                  .map((c) => (
                    <span
                      key={c.id}
                      className="text-[11px] bg-white border border-red-200 text-red-700 px-2 py-1 rounded-lg"
                    >
                      <span className="font-medium">{c.name}</span>
                    </span>
                  ))}
              </div>
              {overallDelayDays > 0 && (
                <p className="mt-2 text-xs text-red-700 font-medium">
                  Overall project delayed {Math.floor(overallDelayDays / 7)} week
                  {Math.floor(overallDelayDays / 7) > 1 ? 's' : ''}
                </p>
              )}
            </div>
          )}
        </div>
      )}

      {/* Full dependency map footer */}
      <div className="border-t border-gray-200 bg-cream/50 px-5 py-3">
        <p className="text-[11px] font-semibold text-ink uppercase tracking-wide mb-2">
          Dependency Map
        </p>
        <div className="flex flex-wrap gap-2">
          {Object.entries(DRAWING_DEPENDENCIES).map(([key, desc]) => (
            <span
              key={key}
              className="text-[10px] bg-white border border-gray-200 text-muted px-2 py-1 rounded-lg flex items-center gap-1"
            >
              <span className="font-medium text-ink">{key}</span>
              <span className="text-gray-300">|</span>
              <span>{desc}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
