import { useState, useMemo } from 'react';

const SITE_NAME = 'Lakeview Tower A';
const CURRENT_DATE = '2025-12-19';

const DEDUCTION_TYPES = [
  { value: 'tea', label: 'Tea / Coffee', defaultAmount: 10 },
  { value: 'advance_recovery', label: 'Advance Recovery', defaultAmount: 0 },
  { value: 'fine', label: 'Fine', defaultAmount: 0 },
  { value: 'material_issue', label: 'Material Issue', defaultAmount: 0 },
  { value: 'other', label: 'Other', defaultAmount: 0 },
];

const SKILL_GROUPS = [
  {
    key: 'masons',
    label: 'Masons',
    workers: [
      { id: 1, name: 'Rajesh Kumar', wage: 700 },
      { id: 2, name: 'Suresh Babu', wage: 700 },
      { id: 3, name: 'Prakash', wage: 650 },
      { id: 4, name: 'Ganesh', wage: 700 },
      { id: 5, name: 'Mahesh', wage: 680 },
    ],
  },
  {
    key: 'helpers',
    label: 'Helpers',
    workers: [
      { id: 10, name: 'Ravi Shetty', wage: 400 },
      { id: 11, name: 'Manjunath', wage: 400 },
      { id: 12, name: 'Kumarswamy', wage: 400 },
      { id: 13, name: 'Babu', wage: 400 },
      { id: 14, name: 'Reddy', wage: 400 },
      { id: 15, name: 'Naik', wage: 400 },
      { id: 16, name: 'Patil', wage: 400 },
      { id: 17, name: 'Singh', wage: 400 },
      { id: 18, name: 'Yadav', wage: 400 },
      { id: 19, name: 'Prasad', wage: 400 },
      { id: 20, name: 'Murthy', wage: 400 },
      { id: 21, name: 'Shetty', wage: 400 },
      { id: 22, name: 'Nair', wage: 400 },
    ],
  },
  {
    key: 'carpenters',
    label: 'Carpenters',
    workers: [
      { id: 30, name: 'Arun', wage: 600 },
      { id: 31, name: 'Karthik', wage: 600 },
      { id: 32, name: 'Mohan', wage: 650 },
    ],
  },
  {
    key: 'bar_benders',
    label: 'Bar Benders',
    workers: [
      { id: 40, name: 'Vijay', wage: 550 },
      { id: 41, name: 'Ramesh', wage: 550 },
    ],
  },
  {
    key: 'supervisors',
    label: 'Supervisors',
    workers: [
      { id: 50, name: 'Sathish', wage: 800 },
      { id: 51, name: 'Ravi Kumar', wage: 900 },
    ],
  },
];

const STATUS_OPTIONS = [
  { value: 'present', label: 'Present', color: 'bg-green-100 text-green-700' },
  { value: 'absent', label: 'Absent', color: 'bg-red-100 text-red-700' },
  { value: 'half_day', label: 'Half Day', color: 'bg-yellow-100 text-yellow-700' },
  { value: 'weekly_off', label: 'Weekly Off', color: 'bg-gray-100 text-gray-600' },
];

const STATUS_CYCLE = ['present', 'absent', 'half_day', 'weekly_off'];

// Simulate some pre-filled attendance for "today"
const DEFAULT_ATTENDANCE = {
  1: { status: 'present', ot: 2, advance: 0, deductions: [], remarks: '' },
  2: { status: 'present', ot: 1, advance: 500, deductions: [{ type: 'tea', amount: 10 }], remarks: '' },
  3: { status: 'absent', ot: 0, advance: 0, deductions: [], remarks: 'Not feeling well' },
  4: { status: 'present', ot: 3, advance: 0, deductions: [], remarks: '' },
  5: { status: 'half_day', ot: 0, advance: 200, deductions: [{ type: 'advance_recovery', amount: 200 }], remarks: 'Left early' },
  10: { status: 'present', ot: 1, advance: 0, deductions: [{ type: 'tea', amount: 15 }], remarks: '' },
  11: { status: 'present', ot: 0, advance: 100, deductions: [], remarks: '' },
  12: { status: 'weekly_off', ot: 0, advance: 0, deductions: [], remarks: '' },
  13: { status: 'present', ot: 2, advance: 0, deductions: [], remarks: '' },
  14: { status: 'absent', ot: 0, advance: 0, deductions: [], remarks: 'Family function' },
  15: { status: 'present', ot: 0, advance: 0, deductions: [{ type: 'fine', amount: 50, reason: 'Late arrival' }], remarks: '' },
  16: { status: 'present', ot: 1, advance: 300, deductions: [{ type: 'advance_recovery', amount: 300 }], remarks: '' },
  17: { status: 'present', ot: 0, advance: 0, deductions: [], remarks: '' },
  18: { status: 'present', ot: 2, advance: 0, deductions: [], remarks: '' },
  19: { status: 'half_day', ot: 0, advance: 0, deductions: [], remarks: '' },
  20: { status: 'present', ot: 0, advance: 0, deductions: [], remarks: '' },
  21: { status: 'present', ot: 1, advance: 0, deductions: [], remarks: '' },
  22: { status: 'present', ot: 0, advance: 0, deductions: [], remarks: '' },
  30: { status: 'present', ot: 2, advance: 0, deductions: [], remarks: '' },
  31: { status: 'present', ot: 1, advance: 200, deductions: [{ type: 'material_issue', amount: 200, reason: 'Borrowed tools' }], remarks: '' },
  32: { status: 'absent', ot: 0, advance: 0, deductions: [], remarks: '' },
  40: { status: 'present', ot: 3, advance: 0, deductions: [], remarks: '' },
  41: { status: 'present', ot: 2, advance: 0, deductions: [], remarks: '' },
  50: { status: 'present', ot: 0, advance: 0, deductions: [], remarks: '' },
  51: { status: 'present', ot: 0, advance: 500, deductions: [], remarks: '' },
};

// Simulated weekly stats per worker (for the summary card)
const WEEKLY_STATS = {
  1: { present: 5, absent: 0, halfDay: 1, otHours: 8 },
  2: { present: 6, absent: 0, halfDay: 0, otHours: 5 },
  3: { present: 4, absent: 1, halfDay: 1, otHours: 2 },
  4: { present: 6, absent: 0, halfDay: 0, otHours: 10 },
  5: { present: 3, absent: 1, halfDay: 2, otHours: 3 },
  10: { present: 5, absent: 1, halfDay: 0, otHours: 6 },
  11: { present: 6, absent: 0, halfDay: 0, otHours: 3 },
  12: { present: 4, absent: 2, halfDay: 0, otHours: 1 },
  13: { present: 5, absent: 1, halfDay: 0, otHours: 7 },
  14: { present: 3, absent: 3, halfDay: 0, otHours: 0 },
  15: { present: 6, absent: 0, halfDay: 0, otHours: 4 },
  16: { present: 5, absent: 1, halfDay: 0, otHours: 2 },
  17: { present: 6, absent: 0, halfDay: 0, otHours: 1 },
  18: { present: 5, absent: 0, halfDay: 1, otHours: 8 },
  19: { present: 4, absent: 1, halfDay: 1, otHours: 2 },
  20: { present: 5, absent: 1, halfDay: 0, otHours: 0 },
  21: { present: 6, absent: 0, halfDay: 0, otHours: 3 },
  22: { present: 5, absent: 0, halfDay: 1, otHours: 1 },
  30: { present: 5, absent: 1, halfDay: 0, otHours: 9 },
  31: { present: 4, absent: 2, halfDay: 0, otHours: 4 },
  32: { present: 3, absent: 3, halfDay: 0, otHours: 0 },
  40: { present: 6, absent: 0, halfDay: 0, otHours: 12 },
  41: { present: 5, absent: 1, halfDay: 0, otHours: 8 },
  50: { present: 6, absent: 0, halfDay: 0, otHours: 2 },
  51: { present: 5, absent: 0, halfDay: 1, otHours: 1 },
};

function getStatusMeta(status) {
  return STATUS_OPTIONS.find((s) => s.value === status) || STATUS_OPTIONS[0];
}

function getDeductionLabel(type) {
  return DEDUCTION_TYPES.find((d) => d.value === type)?.label || type;
}

function computeWorkerPay(worker, attendance) {
  if (!attendance) return { gross: 0, advances: 0, deductions: 0, net: 0, otHours: 0, days: 0 };
  const daysMap = { present: 1, absent: 0, half_day: 0.5, weekly_off: 0 };
  const days = daysMap[attendance.status] || 0;
  const otHours = attendance.ot || 0;
  const otRate = (worker.wage / 8) * 1.5;
  const gross = days * worker.wage + otHours * otRate;
  const advances = attendance.advance || 0;
  const deductions = (attendance.deductions || []).reduce((sum, d) => sum + d.amount, 0);
  return { gross, advances, deductions, net: gross - advances - deductions, otHours, days };
}

function formatINR(n) {
  return '₹' + Number(n).toLocaleString('en-IN', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
}

export default function WorkerAttendanceRegister() {
  const [selectedDate, setSelectedDate] = useState(CURRENT_DATE);
  const [monthOffset, setMonthOffset] = useState(0);
  const [attendance, setAttendance] = useState(DEFAULT_ATTENDANCE);
  const [collapsedGroups, setCollapsedGroups] = useState({});
  const [showWeeklySummary, setShowWeeklySummary] = useState(false);
  const [showMonthEnd, setShowMonthEnd] = useState(false);
  const [showNewTransfer, setShowNewTransfer] = useState(false);
  const [showChallan, setShowChallan] = useState(false);

  const displayDate = useMemo(() => {
    const d = new Date(selectedDate + 'T00:00:00');
    return d.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  }, [selectedDate]);

  const displayMonth = useMemo(() => {
    const d = new Date();
    d.setMonth(d.getMonth() + monthOffset);
    return d.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
  }, [monthOffset]);

  function updateWorker(id, field, value) {
    setAttendance((prev) => {
      const current = prev[id] || { status: 'present', ot: 0, advance: 0, deductions: [], remarks: '' };
      return { ...prev, [id]: { ...current, [field]: value } };
    });
  }

  function addDeduction(workerId) {
    setAttendance((prev) => {
      const current = prev[workerId] || { status: 'present', ot: 0, advance: 0, deductions: [], remarks: '' };
      return {
        ...prev,
        [workerId]: { ...current, deductions: [...current.deductions, { type: 'tea', amount: 10 }] },
      };
    });
  }

  function updateDeduction(workerId, index, field, value) {
    setAttendance((prev) => {
      const current = prev[workerId] || { status: 'present', ot: 0, advance: 0, deductions: [], remarks: '' };
      const deductions = current.deductions.map((d, i) => (i === index ? { ...d, [field]: value } : d));
      return { ...prev, [workerId]: { ...current, deductions } };
    });
  }

  function removeDeduction(workerId, index) {
    setAttendance((prev) => {
      const current = prev[workerId] || { status: 'present', ot: 0, advance: 0, deductions: [], remarks: '' };
      const deductions = current.deductions.filter((_, i) => i !== index);
      return { ...prev, [workerId]: { ...current, deductions } };
    });
  }

  function cycleStatus(workerId) {
    setAttendance((prev) => {
      const current = prev[workerId] || { status: 'present', ot: 0, advance: 0, deductions: [], remarks: '' };
      const idx = STATUS_CYCLE.indexOf(current.status);
      const next = STATUS_CYCLE[(idx + 1) % STATUS_CYCLE.length];
      return { ...prev, [workerId]: { ...current, status: next } };
    });
  }

  function markAllPresent() {
    const allPresent = {};
    SKILL_GROUPS.forEach((g) =>
      g.workers.forEach((w) => {
        const existing = attendance[w.id] || {};
        allPresent[w.id] = { ...existing, status: 'present' };
      })
    );
    setAttendance((prev) => ({ ...prev, ...allPresent }));
  }

  function toggleGroup(key) {
    setCollapsedGroups((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  // Summary calculations
  const allWorkers = SKILL_GROUPS.flatMap((g) => g.workers);
  const totalWorkers = allWorkers.length;
  const presentCount = allWorkers.filter((w) => (attendance[w.id]?.status || 'absent') === 'present').length;
  const absentCount = allWorkers.filter((w) => (attendance[w.id]?.status || 'absent') === 'absent').length;
  const otWorkers = allWorkers.filter((w) => (attendance[w.id]?.ot || 0) > 0).length;
  const advancesPending = allWorkers.reduce((sum, w) => sum + (attendance[w.id]?.advance || 0), 0);

  // Month-end totals
  const monthEndRows = useMemo(() => {
    return allWorkers.map((w) => {
      const a = attendance[w.id] || { status: 'absent', ot: 0, advance: 0, deductions: [] };
      const weekly = WEEKLY_STATS[w.id] || { present: 0, absent: 0, halfDay: 0, otHours: 0 };
      const gross = weekly.present * w.wage + weekly.otHours * (w.wage / 8) * 1.5;
      const advances = weekly.otHours * 50; // simulated monthly advances
      const deductions = weekly.present * 15 + weekly.halfDay * 8;
      const net = gross - advances - deductions;
      return { ...w, present: weekly.present, absent: weekly.absent, halfDay: weekly.halfDay, otHours: weekly.otHours, gross, advances, deductions, net };
    });
  }, [attendance]);

  const grandTotal = monthEndRows.reduce(
    (acc, r) => ({
      present: acc.present + r.present,
      absent: acc.absent + r.absent,
      halfDay: acc.halfDay + r.halfDay,
      otHours: acc.otHours + r.otHours,
      gross: acc.gross + r.gross,
      advances: acc.advances + r.advances,
      deductions: acc.deductions + r.deductions,
      net: acc.net + r.net,
    }),
    { present: 0, absent: 0, halfDay: 0, otHours: 0, gross: 0, advances: 0, deductions: 0, net: 0 }
  );

  function exportToCSV() {
    const headers = ['Name', 'Role', 'Status', 'OT Hours', 'Wage', 'Advance', 'Deductions', 'Remarks'];
    const rows = allWorkers.map((w) => {
      const a = attendance[w.id] || {};
      const role = SKILL_GROUPS.find((g) => g.workers.some((ww) => ww.id === w.id))?.label || '';
      const deductionStr = (a.deductions || [])
        .map((d) => `${getDeductionLabel(d.type)}: ₹${d.amount}`)
        .join('; ');
      return [w.name, role, a.status || 'Absent', a.ot || 0, w.wage, a.advance || 0, deductionStr, a.remarks || ''];
    });
    const csvContent = [headers, ...rows].map((r) => r.map((c) => `"${c}"`).join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `attendance_${selectedDate}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }

  function sendToWhatsApp() {
    const presentList = allWorkers.filter((w) => (attendance[w.id]?.status || 'absent') === 'present');
    const absentList = allWorkers.filter((w) => (attendance[w.id]?.status || 'absent') === 'absent');
    const msg = encodeURIComponent(
      `*Attendance Report — ${SITE_NAME}*\nDate: ${displayDate}\n\n` +
        `✅ Present: ${presentCount} | ❌ Absent: ${absentCount} | ⏰ OT: ${otWorkers}\n\n` +
        `Present:\n${presentList.map((w) => `• ${w.name}`).join('\n') || 'None'}\n\n` +
        `Absent:\n${absentList.map((w) => `• ${w.name}${attendance[w.id]?.remarks ? ' (' + attendance[w.id].remarks + ')' : ''}`).join('\n') || 'None'}\n\n` +
        `Total Advances: ${formatINR(advancesPending)}`
    );
    window.open(`https://wa.me/?text=${msg}`, '_blank');
  }

  function generateWeeklyBills() {
    alert('Labour bills generated! In production, this would create PDF bills for each worker with the weekly summary data.');
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 space-y-6">
      {/* ─── Header ─── */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-ink tracking-tight">Worker Register</h1>
          <p className="text-muted text-sm mt-0.5">
            {SITE_NAME} · {displayDate}
          </p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="bg-white border border-gray-200 rounded-xl px-3 py-2 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-terracotta/30"
          />
          <button
            onClick={markAllPresent}
            className="px-4 py-2 bg-terracotta text-white text-sm font-medium rounded-xl hover:bg-terracotta-dark transition-colors shadow-sm"
          >
            Mark All Present
          </button>
          <button
            onClick={sendToWhatsApp}
            className="px-4 py-2 bg-whatsapp text-white text-sm font-medium rounded-xl hover:bg-whatsapp-dark transition-colors shadow-sm flex items-center gap-1.5"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            Send
          </button>
          <button
            onClick={exportToCSV}
            className="px-4 py-2 bg-white border border-gray-200 text-ink text-sm font-medium rounded-xl hover:bg-cream-dark transition-colors shadow-sm"
          >
            Export Excel
          </button>
        </div>
      </div>

      {/* ─── Month Selector ─── */}
      <div className="flex items-center justify-center gap-4">
        <button onClick={() => setMonthOffset((p) => p - 1)} className="p-2 rounded-xl hover:bg-white transition-colors">
          <svg className="w-5 h-5 text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
        </button>
        <span className="text-ink font-semibold min-w-[160px] text-center">{displayMonth}</span>
        <button onClick={() => setMonthOffset((p) => p + 1)} className="p-2 rounded-xl hover:bg-white transition-colors">
          <svg className="w-5 h-5 text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
        </button>
      </div>

      {/* ─── Summary Bar ─── */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {[
          { label: 'Total Workers', value: totalWorkers, icon: '👷', bg: 'bg-white' },
          { label: 'Present Today', value: presentCount, icon: '✅', bg: 'bg-green-50' },
          { label: 'Absent Today', value: absentCount, icon: '❌', bg: 'bg-red-50' },
          { label: 'OT Workers', value: otWorkers, icon: '⏰', bg: 'bg-yellow-50' },
          { label: 'Advances Pending', value: formatINR(advancesPending), icon: '💰', bg: 'bg-orange-50' },
        ].map((item, i) => (
          <div key={i} className={`${item.bg} rounded-2xl p-4 shadow-sm border border-gray-100`}>
            <p className="text-xs text-muted font-medium uppercase tracking-wider">{item.label}</p>
            <p className="text-xl font-bold text-ink mt-1">{item.icon} {item.value}</p>
          </div>
        ))}
      </div>

      {/* ─── Toggle Buttons ─── */}
      <div className="flex gap-3">
        <button
          onClick={() => { setShowWeeklySummary((p) => !p); setShowMonthEnd(false); }}
          className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors shadow-sm ${showWeeklySummary ? 'bg-terracotta text-white' : 'bg-white text-ink border border-gray-200'}`}
        >
          Weekly Summary
        </button>
        <button
          onClick={() => { setShowMonthEnd((p) => !p); setShowWeeklySummary(false); }}
          className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors shadow-sm ${showMonthEnd ? 'bg-terracotta text-white' : 'bg-white text-ink border border-gray-200'}`}
        >
          Month End Summary
        </button>
      </div>

      {/* ─── Weekly Summary ─── */}
      {showWeeklySummary && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-4">
          <h2 className="text-lg font-bold text-ink">Weekly Summary — Per Worker</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {allWorkers.map((w) => {
              const a = attendance[w.id] || {};
              const stats = WEEKLY_STATS[w.id] || { present: 0, absent: 0, halfDay: 0, otHours: 0 };
              const gross = stats.present * w.wage + stats.otHours * (w.wage / 8) * 1.5;
              const advances = (a.advance || 0);
              const deductions = (a.deductions || []).reduce((sum, d) => sum + d.amount, 0);
              const net = gross - advances - deductions;
              return (
                <div key={w.id} className="bg-paper rounded-xl p-4 border border-gray-100">
                  <p className="font-semibold text-ink">{w.name}</p>
                  <p className="text-xs text-muted">{SKILL_GROUPS.find((g) => g.workers.some((ww) => ww.id === w.id))?.label}</p>
                  <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                    <div><span className="text-muted">Days Present:</span> <span className="font-medium text-ink">{stats.present}</span></div>
                    <div><span className="text-muted">Days Absent:</span> <span className="font-medium text-ink">{stats.absent}</span></div>
                    <div><span className="text-muted">OT Hours:</span> <span className="font-medium text-ink">{stats.otHours}</span></div>
                    <div><span className="text-muted">Gross:</span> <span className="font-medium text-ink">{formatINR(gross)}</span></div>
                    <div><span className="text-muted">Advances:</span> <span className="font-medium text-red-600">{formatINR(advances)}</span></div>
                    <div><span className="text-muted">Deductions:</span> <span className="font-medium text-red-600">{formatINR(deductions)}</span></div>
                    <div className="col-span-2"><span className="text-muted">Net Payable:</span> <span className="font-bold text-green-700">{formatINR(net)}</span></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ─── Month End Summary ─── */}
      {showMonthEnd && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex items-center justify-between">
            <h2 className="text-lg font-bold text-ink">Month End Summary — {displayMonth}</h2>
            <button
              onClick={generateWeeklyBills}
              className="px-4 py-2 bg-terracotta text-white text-sm font-medium rounded-xl hover:bg-terracotta-dark transition-colors shadow-sm"
            >
              Generate Bills
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-cream-dark">
                <tr>
                  <th className="text-left px-4 py-3 text-muted font-medium">Name</th>
                  <th className="text-center px-4 py-3 text-muted font-medium">Role</th>
                  <th className="text-center px-4 py-3 text-muted font-medium">Days</th>
                  <th className="text-center px-4 py-3 text-muted font-medium">OT</th>
                  <th className="text-right px-4 py-3 text-muted font-medium">Gross</th>
                  <th className="text-right px-4 py-3 text-muted font-medium">Advances</th>
                  <th className="text-right px-4 py-3 text-muted font-medium">Deductions</th>
                  <th className="text-right px-4 py-3 text-muted font-medium">Net</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {monthEndRows.map((row) => (
                  <tr key={row.id} className="hover:bg-cream/50">
                    <td className="px-4 py-3 font-medium text-ink">{row.name}</td>
                    <td className="px-4 py-3 text-center text-muted">{SKILL_GROUPS.find((g) => g.workers.some((w) => w.id === row.id))?.label}</td>
                    <td className="px-4 py-3 text-center text-ink">{row.present} / {row.absent} / {row.halfDay}</td>
                    <td className="px-4 py-3 text-center text-ink">{row.otHours}h</td>
                    <td className="px-4 py-3 text-right font-medium text-ink">{formatINR(row.gross)}</td>
                    <td className="px-4 py-3 text-right text-red-600">{formatINR(row.advances)}</td>
                    <td className="px-4 py-3 text-right text-red-600">{formatINR(row.deductions)}</td>
                    <td className="px-4 py-3 text-right font-bold text-green-700">{formatINR(row.net)}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="bg-cream-dark font-bold">
                <tr>
                  <td colSpan={3} className="px-4 py-3 text-ink">Grand Total</td>
                  <td className="px-4 py-3 text-center text-ink">{grandTotal.otHours}h</td>
                  <td className="px-4 py-3 text-right text-ink">{formatINR(grandTotal.gross)}</td>
                  <td className="px-4 py-3 text-right text-red-600">{formatINR(grandTotal.advances)}</td>
                  <td className="px-4 py-3 text-right text-red-600">{formatINR(grandTotal.deductions)}</td>
                  <td className="px-4 py-3 text-right text-green-700">{formatINR(grandTotal.net)}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      )}

      {/* ─── Worker Groups ─── */}
      <div className="space-y-4">
        {SKILL_GROUPS.map((group) => {
          const isCollapsed = collapsedGroups[group.key];
          return (
            <div key={group.key} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              {/* Group Header */}
              <button
                onClick={() => toggleGroup(group.key)}
                className="w-full flex items-center justify-between px-5 py-4 hover:bg-cream/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="text-lg font-bold text-ink">{group.label}</span>
                  <span className="text-xs bg-cream text-muted px-2.5 py-0.5 rounded-full font-medium">
                    {group.workers.length} workers
                  </span>
                </div>
                <svg
                  className={`w-5 h-5 text-muted transition-transform duration-200 ${isCollapsed ? '-rotate-90' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Worker Rows */}
              {!isCollapsed && (
                <div className="divide-y divide-gray-50">
                  {group.workers.map((worker) => {
                    const a = attendance[worker.id] || { status: 'absent', ot: 0, advance: 0, deductions: [], remarks: '' };
                    const statusMeta = getStatusMeta(a.status);
                    const pay = computeWorkerPay(worker, a);

                    return (
                      <div key={worker.id} className="px-5 py-4 hover:bg-cream/30 transition-colors">
                        <div className="flex flex-col lg:flex-row lg:items-center gap-3">
                          {/* Worker Name + Status */}
                          <div className="flex items-center gap-3 min-w-[180px]">
                            <div className="w-9 h-9 rounded-full bg-cream flex items-center justify-center text-sm font-bold text-terracotta shrink-0">
                              {worker.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                            </div>
                            <div>
                              <p className="font-medium text-ink text-sm">{worker.name}</p>
                              <p className="text-xs text-muted">{formatINR(worker.wage)}/day</p>
                            </div>
                          </div>

                          {/* Status Toggle */}
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => cycleStatus(worker.id)}
                              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${statusMeta.color}`}
                            >
                              <span className="w-2 h-2 rounded-full bg-current opacity-70" />
                              {statusMeta.label}
                            </button>
                          </div>

                          {/* OT Hours */}
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs text-muted">OT:</span>
                            <input
                              type="number"
                              min="0"
                              max="8"
                              value={a.ot || 0}
                              onChange={(e) => updateWorker(worker.id, 'ot', parseInt(e.target.value) || 0)}
                              className="w-14 bg-cream border border-gray-200 rounded-lg px-2 py-1.5 text-xs text-ink text-center focus:outline-none focus:ring-2 focus:ring-terracotta/30"
                            />
                            <span className="text-xs text-muted">h</span>
                          </div>

                          {/* Daily Wage */}
                          <div className="hidden xl:block">
                            <span className="text-xs text-muted">Wage: </span>
                            <span className="text-xs font-medium text-ink">{formatINR(worker.wage)}</span>
                          </div>

                          {/* Advance */}
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs text-muted">Adv:</span>
                            <input
                              type="number"
                              min="0"
                              value={a.advance || 0}
                              onChange={(e) => updateWorker(worker.id, 'advance', parseInt(e.target.value) || 0)}
                              className="w-20 bg-cream border border-gray-200 rounded-lg px-2 py-1.5 text-xs text-ink text-center focus:outline-none focus:ring-2 focus:ring-terracotta/30"
                              placeholder="0"
                            />
                          </div>

                          {/* Deductions */}
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs text-muted">Ded:</span>
                            {(a.deductions || []).map((ded, idx) => (
                              <div key={idx} className="flex items-center gap-1">
                                <select
                                  value={ded.type}
                                  onChange={(e) => updateDeduction(worker.id, idx, 'type', e.target.value)}
                                  className="bg-cream border border-gray-200 rounded-lg px-1.5 py-1.5 text-xs text-ink focus:outline-none focus:ring-2 focus:ring-terracotta/30"
                                >
                                  {DEDUCTION_TYPES.map((dt) => (
                                    <option key={dt.value} value={dt.value}>{dt.label}</option>
                                  ))}
                                </select>
                                <input
                                  type="number"
                                  min="0"
                                  value={ded.amount}
                                  onChange={(e) => updateDeduction(worker.id, idx, 'amount', parseInt(e.target.value) || 0)}
                                  className="w-16 bg-cream border border-gray-200 rounded-lg px-2 py-1.5 text-xs text-ink text-center focus:outline-none focus:ring-2 focus:ring-terracotta/30"
                                  placeholder="0"
                                />
                                {ded.reason && <span className="text-xs text-muted italic truncate max-w-[80px]">{ded.reason}</span>}
                                <button
                                  onClick={() => removeDeduction(worker.id, idx)}
                                  className="text-red-400 hover:text-red-600 text-xs"
                                >
                                  ✕
                                </button>
                              </div>
                            ))}
                            <button
                              onClick={() => addDeduction(worker.id)}
                              className="w-6 h-6 rounded-full border border-dashed border-gray-300 text-muted hover:border-terracotta hover:text-terracotta flex items-center justify-center text-xs transition-colors"
                            >
                              +
                            </button>
                          </div>

                          {/* Remarks */}
                          <div className="flex items-center gap-1.5 flex-1 min-w-[120px]">
                            <input
                              type="text"
                              value={a.remarks || ''}
                              onChange={(e) => updateWorker(worker.id, 'remarks', e.target.value)}
                              placeholder="Remarks..."
                              className="w-full bg-cream border border-gray-200 rounded-lg px-2.5 py-1.5 text-xs text-ink placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-terracotta/30"
                            />
                          </div>

                          {/* Net Payable */}
                          <div className="hidden sm:block text-right min-w-[80px]">
                            <p className="text-xs text-muted">Net</p>
                            <p className="text-sm font-bold text-green-700">{formatINR(pay.net)}</p>
                          </div>
                        </div>

                        {/* Daily Breakdown */}
                        <div className="mt-2 flex items-center gap-4 text-xs text-muted pl-12">
                          <span>Gross: <span className="font-medium text-ink">{formatINR(pay.gross)}</span></span>
                          <span>Adv: <span className="font-medium text-red-600">{formatINR(pay.advances)}</span></span>
                          <span>Ded: <span className="font-medium text-red-600">{formatINR(pay.deductions)}</span></span>
                          <span className="sm:hidden">Net: <span className="font-bold text-green-700">{formatINR(pay.net)}</span></span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
