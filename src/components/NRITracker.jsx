import { useState, useEffect } from "react";

const NRI_TIMEZONES = [
  { label: "Pacific (US)", value: "America/Los_Angeles", offset: "-8:00", flag: "🇺🇸" },
  { label: "Eastern (US)", value: "America/New_York", offset: "-5:00", flag: "🇺🇸" },
  { label: "Central Europe", value: "Europe/Berlin", offset: "+1:00", flag: "🇩🇪" },
  { label: "London (UK)", value: "Europe/London", offset: "+0:00", flag: "🇬🇧" },
  { label: "Dubai (UAE)", value: "Asia/Dubai", offset: "+4:00", flag: "🇦🇪" },
  { label: "Singapore", value: "Asia/Singapore", offset: "+8:00", flag: "🇸🇬" },
  { label: "Sydney (AUS)", value: "Australia/Sydney", offset: "+11:00", flag: "🇦🇺" },
  { label: "Toronto (CAN)", value: "America/Toronto", offset: "-5:00", flag: "🇨🇦" },
];

const IST_OFFSET = "+5:30";

function convertTimeToIST(localTime, localOffset) {
  const [hours, minutes] = localTime.split(":").map(Number);
  const localMinutes = hours * 60 + minutes;
  const [offH, offM] = localOffset.replace("+", "").split(":").map(Number);
  const offsetMinutes = offH * 60 + offM;
  const istMinutes = localMinutes + offsetMinutes;
  const normalized = ((istMinutes % 1440) + 1440) % 1440;
  const h = Math.floor(normalized / 60);
  const m = normalized % 60;
  return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}`;
}

function convertTimeToLocal(istTime, targetOffset) {
  const [hours, minutes] = istTime.split(":").map(Number);
  const istMinutes = hours * 60 + minutes;
  const [offH, offM] = targetOffset.replace("+", "").split(":").map(Number);
  const offsetMinutes = offH * 60 + offM;
  const localMinutes = istMinutes - offsetMinutes;
  const normalized = ((localMinutes % 1440) + 1440) % 1440;
  const h = Math.floor(normalized / 60);
  const m = normalized % 60;
  const ampm = h >= 12 ? "PM" : "AM";
  const displayH = h % 12 || 12;
  return `${displayH}:${m.toString().padStart(2, "0")} ${ampm}`;
}

function getTimezoneLabel(timezone) {
  const match = NRI_TIMEZONES.find((tz) => tz.value === timezone);
  return match ? match.label : timezone;
}

function getTimezoneFlag(timezone) {
  const match = NRI_TIMEZONES.find((tz) => tz.value === timezone);
  return match ? match.flag : "🌍";
}

const timelinePhotos = [
  {
    id: 1,
    date: "2026-01-10",
    istTime: "09:30",
    caption: "Foundation excavation completed",
    uploadedBy: "Ramesh (Supervisor)",
    url: null,
  },
  {
    id: 2,
    date: "2026-01-15",
    istTime: "11:00",
    caption: "PCC layer laid — 4 inch thickness verified",
    uploadedBy: "Ramesh (Supervisor)",
    url: null,
  },
  {
    id: 3,
    date: "2026-01-20",
    istTime: "08:45",
    caption: "Reinforcement cage in place for footing",
    uploadedBy: "Ramesh (Supervisor)",
    url: null,
  },
  {
    id: 4,
    date: "2026-01-25",
    istTime: "16:00",
    caption: "Footing concrete pour completed",
    uploadedBy: "Ramesh (Supervisor)",
    url: null,
  },
  {
    id: 5,
    date: "2026-02-01",
    istTime: "10:15",
    caption: "Column shuttering in progress",
    uploadedBy: "Ramesh (Supervisor)",
    url: null,
  },
  {
    id: 6,
    date: "2026-02-08",
    istTime: "14:30",
    caption: "Ground floor columns cast — 8 columns done",
    uploadedBy: "Ramesh (Supervisor)",
    url: null,
  },
  {
    id: 7,
    date: "2026-02-15",
    istTime: "11:00",
    caption: "Slab shuttering started on ground floor",
    uploadedBy: "Ramesh (Supervisor)",
    url: null,
  },
  {
    id: 8,
    date: "2026-02-20",
    istTime: "15:45",
    caption: "Block masonry on ground floor walls — 60% complete",
    uploadedBy: "Ramesh (Supervisor)",
    url: null,
  },
];

const milestones = [
  { name: "Foundation complete", date: "2026-01-25", amount: 250000, paid: true },
  { name: "Slab casting", date: "2026-03-01", amount: 350000, paid: false, dueSoon: true },
  { name: "First fix plumbing & electrical", date: "2026-03-20", amount: 200000, paid: false },
  { name: "Wall plastering", date: "2026-04-05", amount: 150000, paid: false },
  { name: "Final finishing", date: "2026-04-30", amount: 180000, paid: false },
  { name: "Handover", date: "2026-05-15", amount: 200000, paid: false },
];

const messages = [
  {
    id: 1,
    from: "Ramesh (Supervisor)",
    role: "Site Supervisor",
    time: "2026-02-20T15:45:00",
    text: "Block masonry is 60% complete. We will finish the ground floor by end of this week. Sand and cement shortage is slowing us down slightly — requesting additional material.",
    unread: true,
  },
  {
    id: 2,
    from: "Ramesh (Supervisor)",
    role: "Site Supervisor",
    time: "2026-02-19T09:00:00",
    text: "Slab shuttering started this morning. The labour team is on schedule. We should complete by tomorrow evening if weather holds.",
    unread: true,
  },
  {
    id: 3,
    from: "Arun (Architect)",
    role: "Architect",
    time: "2026-02-18T14:00:00",
    text: "I reviewed the latest drawings and everything looks good. The changes you requested for the bathroom layout have been incorporated. I will visit the site next Monday.",
    unread: false,
  },
];

const formatINR = (amount) => {
  if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(amount % 100000 === 0 ? 0 : 1)}L`;
  }
  return `₹${amount.toLocaleString("en-IN")}`;
};

const formatFullINR = (amount) => `₹${amount.toLocaleString("en-IN")}`;

export default function NRITracker() {
  const [selectedTimezone, setSelectedTimezone] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");
  const [payNowModal, setPayNowModal] = useState(null);
  const [reportFrequency, setReportFrequency] = useState("weekly");

  useEffect(() => {
    const detected = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const known = NRI_TIMEZONES.find((tz) => tz.value === detected);
    setSelectedTimezone(known ? known.value : "America/New_York");
  }, []);

  if (!selectedTimezone) return null;

  const tzInfo = NRI_TIMEZONES.find((tz) => tz.value === selectedTimezone) || NRI_TIMEZONES[1];
  const flag = tzInfo.flag;
  const localOffset = tzInfo.offset;
  const tzLabel = tzInfo.label;

  const totalBudget = 1300000;
  const spent = 1125000;
  const progress = Math.round((spent / totalBudget) * 100);
  const physicalProgress = 50;

  const totalMilestones = milestones.length;
  const paidMilestones = milestones.filter((m) => m.paid).length;
  const nextMilestone = milestones.find((m) => !m.paid);

  const unreadMessages = messages.filter((m) => m.unread).length;

  const timeSinceUpdate = (dateStr, timeStr) => {
    const istDate = new Date(`${dateStr}T${timeStr}:00+05:30`);
    const now = new Date();
    const diffMs = now - istDate;
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    if (diffHours < 1) return "Just now";
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? "s" : ""} ago`;
    const diffDays = Math.floor(diffHours / 24);
    return `${diffDays} day${diffDays > 1 ? "s" : ""} ago`;
  };

  const lastUpdate = timelinePhotos[timelinePhotos.length - 1];
  const indiaTimeAgo = timeSinceUpdate(lastUpdate.date, lastUpdate.istTime);
  const localTime = convertTimeToLocal(lastUpdate.istTime, localOffset);

  return (
    <div className="min-h-screen bg-cream">
      {/* Header with timezone */}
      <div className="bg-paper border-b border-stone-200">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <h1 className="text-xl font-bold text-ink">Krishna House — Bangalore</h1>
              <p className="text-sm text-muted">
                {flag} Viewing from {tzLabel} · Last update in India: {indiaTimeAgo} (your time: {localTime})
              </p>
            </div>
            <div className="flex items-center gap-2">
              <label htmlFor="tz-select" className="text-sm text-muted">
                Your timezone:
              </label>
              <select
                id="tz-select"
                value={selectedTimezone}
                onChange={(e) => setSelectedTimezone(e.target.value)}
                className="bg-white border border-stone-300 rounded-lg px-3 py-2 text-sm text-ink focus:outline-none focus:border-terracotta"
              >
                {NRI_TIMEZONES.map((tz) => (
                  <option key={tz.value} value={tz.value}>
                    {tz.flag} {tz.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Progress banner */}
      <div className="bg-white border-b border-stone-200">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row md:items-center gap-6">
            <div className="flex-1">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-ink">Current Phase</span>
                <span className="text-sm font-medium text-terracotta">Foundation & Masonry</span>
              </div>
              <div className="w-full bg-stone-100 rounded-full h-3">
                <div
                  className="bg-terracotta h-3 rounded-full transition-all duration-500"
                  style={{ width: `${physicalProgress}%` }}
                />
              </div>
              <p className="text-xs text-muted mt-1">
                {physicalProgress}% complete · Started Jan 2026
              </p>
            </div>
            <div className="flex gap-6 text-center">
              <div>
                <p className="text-2xl font-bold text-ink">{formatINR(spent)}</p>
                <p className="text-xs text-muted">of {formatINR(totalBudget)} spent</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-ink">{timelinePhotos.length}</p>
                <p className="text-xs text-muted">site photos</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-ink">{nextMilestone?.name.split(" ")[0]}</p>
                <p className="text-xs text-muted">next milestone</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="max-w-6xl mx-auto px-4 pt-6">
        <div className="flex gap-1 border-b border-stone-200 overflow-x-auto">
          {[
            { id: "overview", label: "Overview", icon: "📊" },
            { id: "timeline", label: "Photo Timeline", icon: "📸" },
            { id: "payments", label: "Payments", icon: "💳" },
            { id: "messages", label: `Messages${unreadMessages > 0 ? ` (${unreadMessages})` : ""}`, icon: "💬" },
            { id: "reports", label: "Reports", icon: "📧" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                activeTab === tab.id
                  ? "border-terracotta text-terracotta"
                  : "border-transparent text-muted hover:text-ink"
              }`}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 py-6">
        {activeTab === "overview" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Quick stats */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h3 className="font-semibold text-ink mb-4">Project Status</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-stone-100">
                  <span className="text-sm text-muted">Progress</span>
                  <span className="text-sm font-semibold text-ink">{physicalProgress}%</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-stone-100">
                  <span className="text-sm text-muted">Budget used</span>
                  <span className="text-sm font-semibold text-ink">
                    {formatINR(spent)} / {formatINR(totalBudget)}
                  </span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-stone-100">
                  <span className="text-sm text-muted">Remaining budget</span>
                  <span className="text-sm font-semibold text-green-600">
                    {formatINR(totalBudget - spent)}
                  </span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-stone-100">
                  <span className="text-sm text-muted">Milestones completed</span>
                  <span className="text-sm font-semibold text-ink">
                    {paidMilestones} / {totalMilestones}
                  </span>
                </div>
                <div className="flex justify-between items-center py-3">
                  <span className="text-sm text-muted">Payment status</span>
                  <span className="text-sm font-semibold text-orange-600">
                    {nextMilestone ? `${nextMilestone.name} — due soon` : "All paid"}
                  </span>
                </div>
              </div>
            </div>

            {/* Next milestone */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h3 className="font-semibold text-ink mb-4">Next Milestone</h3>
              {nextMilestone && (
                <div className="border border-terracotta/20 bg-terracotta/5 rounded-xl p-5">
                  <p className="font-semibold text-ink text-lg">{nextMilestone.name}</p>
                  <p className="text-sm text-muted mt-1">
                    Due: {new Date(nextMilestone.date).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                    {" · "}
                    Amount: <span className="font-semibold text-ink">{formatFullINR(nextMilestone.amount)}</span>
                  </p>
                  {nextMilestone.dueSoon && (
                    <p className="text-sm text-orange-600 mt-2 font-medium">
                      ⚠️ Payment due soon — please arrange funds
                    </p>
                  )}
                  <button
                    onClick={() => setPayNowModal(nextMilestone)}
                    className="mt-4 w-full bg-[#25D366] text-white py-3 rounded-xl font-semibold hover:bg-[#25D366]/90 transition-colors flex items-center justify-center gap-2"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                    Pay Now via WhatsApp
                  </button>
                </div>
              )}
              {!nextMilestone && (
                <p className="text-muted text-sm">All milestones paid! 🎉</p>
              )}
            </div>

            {/* Recent messages */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h3 className="font-semibold text-ink mb-4">Recent Messages</h3>
              <div className="space-y-3">
                {messages.slice(0, 2).map((msg) => (
                  <div
                    key={msg.id}
                    className={`p-3 rounded-xl ${msg.unread ? "bg-terracotta/5 border border-terracotta/20" : "bg-cream"}`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-semibold text-ink">{msg.from}</span>
                      <span className="text-xs text-muted">{msg.role}</span>
                    </div>
                    <p className="text-sm text-muted line-clamp-2">{msg.text}</p>
                  </div>
                ))}
              </div>
              <button
                onClick={() => setActiveTab("messages")}
                className="mt-3 text-sm text-terracotta font-medium hover:underline"
              >
                View all messages →
              </button>
            </div>

            {/* Report schedule */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h3 className="font-semibold text-ink mb-4">Report Schedule</h3>
              <div className="space-y-3">
                <p className="text-sm text-muted">
                  You currently receive <span className="font-semibold text-ink">{reportFrequency}</span> reports.
                </p>
                <div className="flex gap-2">
                  {["daily", "weekly", "monthly"].map((freq) => (
                    <button
                      key={freq}
                      onClick={() => setReportFrequency(freq)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                        reportFrequency === freq
                          ? "bg-terracotta text-white"
                          : "bg-cream text-ink hover:bg-stone-200"
                      }`}
                    >
                      {freq.charAt(0).toUpperCase() + freq.slice(1)}
                    </button>
                  ))}
                </div>
                <p className="text-xs text-muted">
                  Reports are emailed with photos, expenses, and progress updates.
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === "timeline" && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-semibold text-ink">Photo Timeline</h3>
              <p className="text-sm text-muted">
                {timelinePhotos.length} photos · Sorted by date
              </p>
            </div>
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-6 md:left-8 top-0 bottom-0 w-0.5 bg-stone-200" />

              <div className="space-y-6">
                {timelinePhotos.map((photo) => {
                  const localPhotoTime = convertTimeToLocal(photo.istTime, localOffset);
                  return (
                    <div key={photo.id} className="relative flex gap-4 md:gap-6">
                      {/* Timeline dot */}
                      <div className="shrink-0 w-12 md:w-16 flex justify-center">
                        <div className="w-4 h-4 rounded-full bg-terracotta border-4 border-cream relative z-10 mt-6" />
                      </div>

                      {/* Photo card */}
                      <div className="flex-1 bg-white rounded-2xl shadow-sm overflow-hidden mb-4">
                        {/* Photo placeholder */}
                        <div className="bg-gradient-to-br from-stone-100 to-stone-200 h-48 md:h-56 flex items-center justify-center">
                          <div className="text-center">
                            <svg
                              className="w-12 h-12 text-stone-400 mx-auto mb-2"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                              strokeWidth={1.5}
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M18.75 21H5.25A2.25 2.25 0 013 18.75V5.25A2.25 2.25 0 015.25 3h13.5A2.25 2.25 0 0121 5.25v13.5A2.25 2.25 0 0118.75 21zM6 16.5l3-3 3 3 3-3 3 3"
                              />
                            </svg>
                            <p className="text-sm text-stone-500">Site photo</p>
                            <p className="text-xs text-stone-400">Photo {photo.id} of {timelinePhotos.length}</p>
                          </div>
                        </div>

                        {/* Photo details */}
                        <div className="p-4">
                          <p className="text-sm font-medium text-ink">{photo.caption}</p>
                          <div className="flex items-center justify-between mt-2">
                            <div className="flex items-center gap-2 text-xs text-muted">
                              <span>
                                {new Date(photo.date).toLocaleDateString("en-IN", {
                                  day: "numeric",
                                  month: "short",
                                  year: "numeric",
                                })}
                              </span>
                              <span>·</span>
                              <span>IST {photo.istTime}</span>
                              <span>·</span>
                              <span>Your time: {localPhotoTime}</span>
                            </div>
                          </div>
                          <p className="text-xs text-muted mt-1">
                            Uploaded by {photo.uploadedBy}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {activeTab === "payments" && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-semibold text-ink">Payment Tracker</h3>
              <p className="text-sm text-muted">
                {formatFullINR(spent)} paid · {formatFullINR(totalBudget - spent)} remaining
              </p>
            </div>

            {/* Budget overview */}
            <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-ink">Total Budget</span>
                <span className="text-sm font-semibold text-ink">{formatFullINR(totalBudget)}</span>
              </div>
              <div className="w-full bg-stone-100 rounded-full h-4">
                <div
                  className="bg-terracotta h-4 rounded-full transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex justify-between mt-2">
                <span className="text-xs text-muted">{progress}% used</span>
                <span className="text-xs text-green-600 font-medium">
                  {formatFullINR(totalBudget - spent)} remaining
                </span>
              </div>
            </div>

            {/* Milestones */}
            <div className="space-y-3">
              {milestones.map((milestone, i) => {
                const dueDate = new Date(milestone.date);
                const isOverdue = !milestone.paid && dueDate < new Date();
                const isDueSoon = milestone.dueSoon && !milestone.paid;

                return (
                  <div
                    key={i}
                    className={`bg-white rounded-2xl shadow-sm p-5 ${
                      milestone.paid
                        ? "border-l-4 border-green-500"
                        : isOverdue
                        ? "border-l-4 border-red-400"
                        : isDueSoon
                        ? "border-l-4 border-orange-400"
                        : "border-l-4 border-stone-300"
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h4 className="font-semibold text-ink">{milestone.name}</h4>
                          {milestone.paid && (
                            <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">
                              Paid
                            </span>
                          )}
                          {isDueSoon && (
                            <span className="text-xs bg-orange-100 text-orange-700 px-2 py-0.5 rounded-full font-medium">
                              Due Soon
                            </span>
                          )}
                          {isOverdue && (
                            <span className="text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded-full font-medium">
                              Overdue
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-muted mt-1">
                          Due: {dueDate.toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                          })}
                          {" · "}
                          Amount: <span className="font-semibold text-ink">{formatFullINR(milestone.amount)}</span>
                        </p>
                        {milestone.paid && (
                          <p className="text-xs text-green-600 mt-1">✓ Payment received</p>
                        )}
                      </div>
                      {!milestone.paid && (
                        <button
                          onClick={() => setPayNowModal(milestone)}
                          className="bg-[#25D366] text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-[#25D366]/90 transition-colors flex items-center gap-1.5 shrink-0"
                        >
                          Pay Now
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === "messages" && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-semibold text-ink">Messages</h3>
              <a
                href="https://wa.me/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-[#25D366] font-medium hover:underline flex items-center gap-1"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Message on WhatsApp
              </a>
            </div>

            <div className="space-y-3">
              {messages.map((msg) => {
                const istTime = new Date(msg.time).toLocaleTimeString("en-IN", {
                  hour: "2-digit",
                  minute: "2-digit",
                });
                const localTimeStr = convertTimeToLocal(istTime, localOffset);

                return (
                  <div
                    key={msg.id}
                    className={`bg-white rounded-2xl shadow-sm p-5 ${
                      msg.unread ? "border-l-4 border-terracotta" : ""
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-ink">{msg.from}</span>
                          {msg.unread && (
                            <span className="w-2 h-2 bg-terracotta rounded-full" />
                          )}
                        </div>
                        <p className="text-xs text-muted">{msg.role}</p>
                      </div>
                      <div className="text-right text-xs text-muted">
                        <p>IST {istTime}</p>
                        <p>Your time: {localTimeStr}</p>
                      </div>
                    </div>
                    <p className="text-sm text-ink leading-relaxed mt-2">{msg.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === "reports" && (
          <div>
            <h3 className="font-semibold text-ink mb-6">Report Settings</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl shadow-sm p-6">
                <h4 className="font-medium text-ink mb-4">Frequency</h4>
                <div className="flex gap-2 mb-4">
                  {["daily", "weekly", "monthly"].map((freq) => (
                    <button
                      key={freq}
                      onClick={() => setReportFrequency(freq)}
                      className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                        reportFrequency === freq
                          ? "bg-terracotta text-white"
                          : "bg-cream text-ink hover:bg-stone-200"
                      }`}
                    >
                      {freq.charAt(0).toUpperCase() + freq.slice(1)}
                    </button>
                  ))}
                </div>
                <p className="text-sm text-muted">
                  You'll receive a {reportFrequency} email with a PDF summary of progress, expenses, and site photos.
                </p>
              </div>

              <div className="bg-white rounded-2xl shadow-sm p-6">
                <h4 className="font-medium text-ink mb-4">What's included</h4>
                <ul className="space-y-2">
                  {[
                    "Progress photos with captions",
                    "Expense breakdown by category",
                    "Milestone completion status",
                    "Upcoming payment reminders",
                    "Budget vs actual comparison",
                    "Quality check results",
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-ink">
                      <svg className="w-4 h-4 text-green-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm p-6 mt-6">
              <h4 className="font-medium text-ink mb-4">Recent Reports</h4>
              <div className="space-y-3">
                {[
                  { date: "Feb 15, 2026", size: "2.4 MB", pages: 6 },
                  { date: "Feb 8, 2026", size: "2.1 MB", pages: 5 },
                  { date: "Feb 1, 2026", size: "2.8 MB", pages: 7 },
                  { date: "Jan 25, 2026", size: "1.9 MB", pages: 4 },
                ].map((report, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between py-3 border-b border-stone-100 last:border-b-0"
                  >
                    <div>
                      <p className="text-sm font-medium text-ink">{report.date}</p>
                      <p className="text-xs text-muted">
                        {report.pages} pages · {report.size}
                      </p>
                    </div>
                    <button className="text-sm text-terracotta font-medium hover:underline">
                      Download
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Pay Now modal */}
      {payNowModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-ink">Pay Now</h3>
              <button
                onClick={() => setPayNowModal(null)}
                className="text-muted hover:text-ink"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="bg-cream rounded-xl p-4 mb-4">
              <p className="text-sm text-muted mb-1">Payment for</p>
              <p className="font-semibold text-ink">{payNowModal.name}</p>
              <p className="text-2xl font-bold text-ink mt-2">{formatFullINR(payNowModal.amount)}</p>
            </div>

            <div className="space-y-3 mb-6">
              <p className="text-sm font-medium text-ink">Payment methods</p>
              {["UPI / GPay / PhonePe", "International Card", "Net Banking"].map((method, i) => (
                <button
                  key={i}
                  className="w-full flex items-center gap-3 p-3 border border-stone-200 rounded-xl hover:border-terracotta transition-colors"
                >
                  <div className="w-10 h-10 bg-cream rounded-lg flex items-center justify-center text-lg">
                    {i === 0 ? "📱" : i === 1 ? "💳" : "🏦"}
                  </div>
                  <span className="text-sm font-medium text-ink">{method}</span>
                </button>
              ))}
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setPayNowModal(null)}
                className="flex-1 py-3 border border-stone-300 rounded-xl text-sm font-medium text-ink hover:bg-cream transition-colors"
              >
                Cancel
              </button>
              <a
                href="https://wa.me/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-[#25D366] text-white py-3 rounded-xl text-sm font-semibold text-center hover:bg-[#25D366]/90 transition-colors flex items-center justify-center gap-2"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Pay via WhatsApp
              </a>
            </div>

            <p className="text-xs text-muted text-center mt-4">
              All payments are secure. Prices include GST.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
