import { useState, useEffect, useRef } from 'react';

const PROJECT_PHASES = {
  foundation: {
    label: 'Foundation',
    questions: [
      'How much excavation was done today?',
      'Was any concrete poured today?',
      'How many workers were on site?',
      'Any formwork or shuttering work completed?',
      'Any issues with labor or materials?',
    ],
  },
  structure: {
    label: 'Structure',
    questions: [
      'How many columns were completed today?',
      'Was any steel placed for today\'s work?',
      'How many workers were on site?',
      'Was any slab work done?',
      'Any materials needed for tomorrow?',
    ],
  },
  masonry: {
    label: 'Masonry',
    questions: [
      'How many sqm of brickwork was done today?',
      'How many workers were on site?',
      'Was any plastering started?',
      'Any materials needed for tomorrow?',
      'Any issues with brick quality or supply?',
    ],
  },
  finishing: {
    label: 'Finishing',
    questions: [
      'Which rooms were plastered today?',
      'Was any flooring started?',
      'How many workers were on site?',
      'Any plumbing or electrical work done?',
      'Any pending items for tomorrow?',
    ],
  },
};

const MOCK_CHECKIN_HISTORY = [
  {
    id: 'c1',
    date: '2026-12-14',
    day: 'Day 5',
    phase: 'masonry',
    status: 'responded',
    questions: ['How many workers were on site?', 'What work was completed?', 'Any materials needed?'],
    response: '3 masons, 80 sqm brickwork done, need 50 cement bags tomorrow, no issues',
    actions: [
      '80 sqm brickwork logged (total: 280/480 sqm)',
      '3 workers confirmed',
      'Material request created: 50 bags cement',
    ],
  },
  {
    id: 'c2',
    date: '2026-12-15',
    day: 'Day 6',
    phase: 'masonry',
    status: 'responded',
    questions: ['How much brickwork today?', 'Workers count?', 'Any issues?'],
    response: '4 workers today, 120 sqm brickwork, on track, no issues',
    actions: [
      '120 sqm brickwork logged (total: 400/480 sqm)',
      '4 workers confirmed',
      'No issues — excellent progress!',
    ],
  },
  {
    id: 'c3',
    date: '2026-12-16',
    day: 'Day 7',
    phase: 'masonry',
    status: 'responded',
    questions: ['Work done today?', 'Workers on site?', 'Materials needed?'],
    response: '80 sqm completed, 3 workers, need 25 sand bags',
    actions: [
      '80 sqm brickwork logged (total: 480/480 sqm — masonry complete!)',
      '3 workers confirmed',
      'Material request: 25 sand bags',
    ],
  },
  {
    id: 'c4',
    date: '2026-12-17',
    day: 'Day 8',
    phase: 'finishing',
    status: 'escalated',
    questions: ['How much work today?', 'Any finishing started?', 'Any issues?'],
    response: null,
    actions: [
      'Reminder sent to Ramesh',
      'Escalated to Suresh (owner) — no check-in today',
    ],
  },
  {
    id: 'c5',
    date: '2026-12-18',
    day: 'Day 9',
    phase: 'finishing',
    status: 'partial',
    questions: ['Which rooms plastered?', 'Flooring status?', 'Workers count?'],
    response: 'partially done — some plastering, no details',
    actions: [
      'Partial update logged — details unclear',
      'Follow-up sent for full update',
    ],
  },
];

function parseCheckinResponse(text, phase) {
  const result = {
    workers: null,
    workDone: null,
    workUnit: null,
    materialsNeeded: [],
    issues: [],
    progressUpdate: null,
  };

  const workerMatch = text.match(/(\d+)\s*(?:masons?|workers?|helpers?|labour|labor|majdoor|people)/i);
  if (workerMatch) result.workers = parseInt(workerMatch[1]);

  const sqmMatch = text.match(/(\d+)\s*(?:sq\.?\s*m|sqm|sq\s*m)\s*(?:brickwork|brick|wall|plaster)/i);
  if (sqmMatch) {
    result.workDone = parseInt(sqmMatch[1]);
    result.workUnit = 'sqm';
  }

  const slabMatch = text.match(/(\d+)\s*(?:cum|cubic|m3)\s*(?:rcc|slab|concrete)/i);
  if (slabMatch) {
    result.workDone = parseInt(slabMatch[1]);
    result.workUnit = 'cum';
  }

  const cementMatch = text.match(/(?:need|require|need\s+\d+)\s+(?:(\d+)\s+)?(?:bags?\s+)?(?:cement|sand|steel|aggregate|bricks?|tmt)/i);
  if (cementMatch) {
    const qty = cementMatch[1] ? parseInt(cementMatch[1]) : 50;
    const matMatch = text.match(/(?:cement|sand|steel|aggregate|bricks?|tmt)/i);
    if (matMatch) result.materialsNeeded.push({ material: matMatch[0], qty });
  }

  const absMatch = text.match(/(\d+)\s*(?:absent|not\s+come|not\s+there|leave)/i);
  if (absMatch) result.absentWorkers = parseInt(absMatch[1]);

  if (text.toLowerCase().includes('no issue') || text.toLowerCase().includes('no issues') || text.toLowerCase().includes('all good')) {
    result.issues.push('none');
  }
  if (text.toLowerCase().includes('issue') || text.toLowerCase().includes('problem')) {
    result.issues.push(text);
  }

  return result;
}

function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

function getStatusColor(status) {
  switch (status) {
    case 'responded': return 'bg-green-100 text-green-700 border-green-200';
    case 'partial': return 'bg-amber-100 text-amber-700 border-amber-200';
    case 'escalated': return 'bg-red-100 text-red-700 border-red-200';
    default: return 'bg-gray-100 text-gray-600 border-gray-200';
  }
}

function getPhaseQuestions(phase) {
  return PROJECT_PHASES[phase]?.questions || PROJECT_PHASES.masonry.questions;
}

export default function AICheckin() {
  const [view, setView] = useState('owner');
  const [history, setHistory] = useState(MOCK_CHECKIN_HISTORY);
  const [selectedCheckin, setSelectedCheckin] = useState(null);
  const [currentPhase, setCurrentPhase] = useState('masonry');
  const [supervisorTime, setSupervisorTime] = useState('19:00');
  const [showSchedule, setShowSchedule] = useState(false);

  const ownerCheckins = history.slice(0, 3);
  const allStatuses = history.map(c => c.status);

  const respondedCount = allStatuses.filter(s => s === 'responded').length;
  const responseRate = Math.round((respondedCount / allStatuses.length) * 100);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-ink">AI Check-in</h2>
          <p className="text-sm text-muted mt-1">Daily progress updates via WhatsApp</p>
        </div>
      </div>

      <div className="flex gap-2 bg-paper rounded-xl p-1">
        {[
          { key: 'owner', label: 'Owner View' },
          { key: 'supervisor', label: 'Supervisor' },
          { key: 'history', label: 'History' },
        ].map(tab => (
          <button
            key={tab.key}
            onClick={() => setView(tab.key)}
            className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all ${
              view === tab.key
                ? 'bg-cream text-ink shadow-sm'
                : 'text-muted hover:text-ink'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {view === 'owner' && (
        <div className="space-y-4">
          <div className="bg-white border border-paper rounded-xl p-4 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-ink">Response Rate</h3>
              <span className="text-2xl font-bold text-ink">{responseRate}%</span>
            </div>
            <div className="w-full bg-paper rounded-full h-2">
              <div
                className="bg-green-500 h-2 rounded-full transition-all"
                style={{ width: `${responseRate}%` }}
              />
            </div>
            <p className="text-xs text-muted mt-2">{respondedCount} of {history.length} check-ins responded</p>
          </div>

          <div className="space-y-3">
            {history.slice(0, 5).map(checkin => (
              <div
                key={checkin.id}
                className={`bg-white rounded-xl p-4 shadow-sm border ${
                  checkin.status === 'responded' ? 'border-green-200' :
                  checkin.status === 'partial' ? 'border-amber-200' :
                  'border-red-200'
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-medium text-ink text-sm">{formatDate(checkin.date)}</p>
                    <p className="text-xs text-muted">{checkin.day} • {PROJECT_PHASES[checkin.phase]?.label}</p>
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded-full border ${getStatusColor(checkin.status)}`}>
                    {checkin.status === 'responded' ? 'Responded' :
                     checkin.status === 'partial' ? 'Partial' :
                     'Escalated'}
                  </span>
                </div>

                {checkin.response && (
                  <div className="bg-green-50 rounded-lg p-3 mt-2">
                    <p className="text-xs text-green-800">"{checkin.response}"</p>
                  </div>
                )}

                {checkin.actions && checkin.actions.length > 0 && (
                  <div className="mt-2 space-y-1">
                    {checkin.actions.map((action, i) => (
                      <p key={i} className="text-xs text-muted">• {action}</p>
                    ))}
                  </div>
                )}

                {!checkin.response && (
                  <div className="mt-2 space-y-1">
                    {checkin.actions?.map((action, i) => (
                      <p key={i} className="text-xs text-muted">• {action}</p>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {view === 'supervisor' && (
        <div className="space-y-4">
          <div className="bg-white border border-paper rounded-xl p-4 shadow-sm">
            <h3 className="font-semibold text-ink mb-3">Check-in Schedule</h3>
            <p className="text-sm text-muted mb-3">Ramesh receives daily check-in messages at:</p>
            <div className="flex items-center gap-3">
              <input
                type="time"
                value={supervisorTime}
                onChange={e => setSupervisorTime(e.target.value)}
                className="px-3 py-2 bg-cream rounded-lg text-sm text-ink border border-paper focus:outline-none focus:ring-1 focus:ring-terracotta"
              />
              <span className="text-sm text-muted">IST</span>
            </div>
            <button
              onClick={() => setShowSchedule(!showSchedule)}
              className="mt-3 text-sm text-green-600 font-medium hover:underline"
            >
              {showSchedule ? 'Hide' : 'Show'} next check-in
            </button>
          </div>

          {showSchedule && (
            <div className="bg-cream rounded-xl p-4 border border-paper">
              <p className="text-sm text-ink font-medium">Next check-in</p>
              <p className="text-2xl font-bold text-ink mt-1">
                Today at {supervisorTime} IST
              </p>
              <p className="text-sm text-muted mt-1">
                Project: Krishna House • Phase: {PROJECT_PHASES[currentPhase]?.label}
              </p>
              <p className="text-xs text-muted mt-2">
                Questions will cover: {getPhaseQuestions(currentPhase).slice(0, 2).join(', ')}...
              </p>
            </div>
          )}

          <div className="bg-white border border-paper rounded-xl p-4 shadow-sm">
            <h3 className="font-semibold text-ink mb-3">Your Responses</h3>
            <div className="space-y-3">
              {history.filter(c => c.status === 'responded').map(checkin => (
                <div key={checkin.id} className="bg-green-50 rounded-lg p-3">
                  <p className="text-xs text-green-600 font-medium mb-1">{formatDate(checkin.date)}</p>
                  <p className="text-sm text-green-800">"{checkin.response}"</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-paper rounded-xl p-4 shadow-sm">
            <h3 className="font-semibold text-ink mb-3">Sample Questions ({PROJECT_PHASES[currentPhase]?.label})</h3>
            <div className="space-y-2">
              {getPhaseQuestions(currentPhase).map((q, i) => (
                <div key={i} className="flex items-start gap-2">
                  <span className="text-xs bg-terracotta text-white rounded-full w-5 h-5 flex items-center justify-center flex-shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <p className="text-sm text-ink">{q}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {view === 'history' && (
        <div className="space-y-3">
          {history.map(checkin => (
            <div
              key={checkin.id}
              onClick={() => setSelectedCheckin(checkin === selectedCheckin ? null : checkin)}
              className={`bg-white rounded-xl shadow-sm border cursor-pointer transition-all ${
                selectedCheckin?.id === checkin.id ? 'border-terracotta shadow-md' : 'border-paper'
              }`}
            >
              <div className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-ink text-sm">{formatDate(checkin.date)}</p>
                    <p className="text-xs text-muted">{checkin.day} • {PROJECT_PHASES[checkin.phase]?.label}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs px-2 py-0.5 rounded-full border ${getStatusColor(checkin.status)}`}>
                      {checkin.status === 'responded' ? 'Responded' :
                       checkin.status === 'partial' ? 'Partial' :
                       'Escalated'}
                    </span>
                    <span className="text-muted text-xs">
                      {selectedCheckin?.id === checkin.id ? '▲' : '▼'}
                    </span>
                  </div>
                </div>
              </div>

              {selectedCheckin?.id === checkin.id && (
                <div className="px-4 pb-4 space-y-3 border-t border-paper pt-3">
                  <div>
                    <p className="text-xs text-muted mb-2 font-medium">Questions Asked</p>
                    <div className="space-y-1">
                      {checkin.questions.map((q, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <span className="text-xs bg-paper text-muted rounded-full w-4 h-4 flex items-center justify-center flex-shrink-0 mt-0.5 text-[10px]">
                            {i + 1}
                          </span>
                          <p className="text-sm text-ink">{q}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {checkin.response && (
                    <div className="bg-green-50 rounded-lg p-3">
                      <p className="text-xs text-green-600 font-medium mb-1">Response</p>
                      <p className="text-sm text-green-800">"{checkin.response}"</p>
                    </div>
                  )}

                  {checkin.actions && checkin.actions.length > 0 && (
                    <div>
                      <p className="text-xs text-muted mb-2 font-medium">Actions Taken</p>
                      <div className="space-y-1">
                        {checkin.actions.map((action, i) => (
                          <div key={i} className="flex items-start gap-2">
                            <span className="text-green-500 mt-0.5">✓</span>
                            <p className="text-sm text-ink">{action}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
