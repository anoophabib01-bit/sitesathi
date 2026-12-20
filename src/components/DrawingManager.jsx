import { useState, useMemo } from 'react';

const TERRACOTTA = '#C85A3E';
const WHATSAPP_GREEN = '#25D366';
const GREEN = '#10B981';
const RED = '#EF4444';
const AMBER = '#F59E0B';
const GRAY = '#6B7280';

const DRAWING_TYPES = [
  { key: 'architectural', label: 'Architectural Plans', icon: '📐' },
  { key: 'structural', label: 'Structural Drawings', icon: '🏗️' },
  { key: 'electrical', label: 'Electrical Drawings', icon: '⚡' },
  { key: 'plumbing', label: 'Plumbing Drawings', icon: '🚿' },
  { key: 'specifications', label: 'Specifications', icon: '📋' },
  { key: 'approvals', label: 'Approvals', icon: '✅' },
];

const APPROVAL_STATUS = {
  Draft: { label: 'Draft', color: 'bg-gray-100 text-gray-600 border-gray-200' },
  'Under Review': { label: 'Under Review', color: 'bg-yellow-50 text-yellow-700 border-yellow-200' },
  Approved: { label: 'Approved', color: 'bg-green-50 text-green-700 border-green-200' },
  Rejected: { label: 'Rejected', color: 'bg-red-50 text-red-700 border-red-200' },
};

const INITIAL_DRAWINGS = [
  {
    id: 1,
    drawingNumber: 'AR-001',
    name: 'Floor Plan GF',
    type: 'architectural',
    currentVersion: 'v2.0',
    versions: [
      { version: 'v1.0', uploadedBy: 'Architect Kumar', date: '2026-10-05', notes: 'Initial floor plan GF', status: 'Approved', file: 'AR-001-v1.0.pdf' },
      { version: 'v1.1', uploadedBy: 'Architect Kumar', date: '2026-10-12', notes: 'Updated living room dimensions per owner feedback', status: 'Approved', file: 'AR-001-v1.1.pdf' },
      { version: 'v2.0', uploadedBy: 'Architect Kumar', date: '2026-11-20', notes: 'Final approved floor plan with bathroom layout', status: 'Approved', file: 'AR-001-v2.0.pdf' },
    ],
  },
  {
    id: 2,
    drawingNumber: 'AR-002',
    name: 'Floor Plan GF+1',
    type: 'architectural',
    currentVersion: 'v1.0',
    versions: [
      { version: 'v1.0', uploadedBy: 'Architect Kumar', date: '2026-11-20', notes: 'First floor plan with master bedroom', status: 'Approved', file: 'AR-002-v1.0.pdf' },
    ],
  },
  {
    id: 3,
    drawingNumber: 'STR-001',
    name: 'Structural Footing',
    type: 'structural',
    currentVersion: 'v1.0',
    versions: [
      { version: 'v1.0', uploadedBy: 'Structural Engineer Rajesh', date: '2026-10-08', notes: 'Footing layout with reinforcement details', status: 'Approved', file: 'STR-001-v1.0.pdf' },
    ],
  },
  {
    id: 4,
    drawingNumber: 'STR-002',
    name: 'Structural Columns & Beams',
    type: 'structural',
    currentVersion: 'v1.0',
    versions: [
      { version: 'v1.0', uploadedBy: 'Structural Engineer Rajesh', date: '2026-10-15', notes: 'Column schedule and beam layout', status: 'Under Review', file: 'STR-002-v1.0.pdf' },
    ],
  },
  {
    id: 5,
    drawingNumber: 'ELE-001',
    name: 'Electrical Layout',
    type: 'electrical',
    currentVersion: 'v1.0',
    versions: [
      { version: 'v1.0', uploadedBy: 'Electrical Contractor Suresh', date: '2026-11-02', notes: 'Wiring layout with panel schedule', status: 'Draft', file: 'ELE-001-v1.0.pdf' },
    ],
  },
  {
    id: 6,
    drawingNumber: 'PLB-001',
    name: 'Plumbing Layout',
    type: 'plumbing',
    currentVersion: 'v1.0',
    versions: [
      { version: 'v1.0', uploadedBy: 'Plumbing Contractor Manoj', date: '2026-11-05', notes: 'Water supply and drainage layout', status: 'Draft', file: 'PLB-001-v1.0.pdf' },
    ],
  },
  {
    id: 7,
    drawingNumber: 'AR-003',
    name: 'Elevation',
    type: 'architectural',
    currentVersion: 'v1.0',
    versions: [
      { version: 'v1.0', uploadedBy: 'Architect Kumar', date: '2026-10-20', notes: 'Front elevation with terracotta tiles', status: 'Approved', file: 'AR-003-v1.0.pdf' },
    ],
  },
  {
    id: 8,
    drawingNumber: 'SIT-001',
    name: 'Site Plan',
    type: 'approvals',
    currentVersion: 'v2.0',
    versions: [
      { version: 'v1.0', uploadedBy: 'Architect Kumar', date: '2026-09-15', notes: 'Initial site plan with setbacks', status: 'Rejected', file: 'SIT-001-v1.0.pdf' },
      { version: 'v2.0', uploadedBy: 'Architect Kumar', date: '2026-09-28', notes: 'Revised with updated parking layout (BMPTC format)', status: 'Approved', file: 'SIT-001-v2.0.pdf' },
    ],
  },
];

export default function DrawingManager({ projectName = 'Krishna House' }) {
  const [drawings, setDrawings] = useState(INITIAL_DRAWINGS);
  const [selectedDrawing, setSelectedDrawing] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [compareMode, setCompareMode] = useState(false);
  const [compareVersionA, setCompareVersionA] = useState(null);
  const [compareVersionB, setCompareVersionB] = useState(null);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [uploadFile, setUploadFile] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadNotes, setUploadNotes] = useState('');
  const [activeTab, setActiveTab] = useState('library');

  const filteredDrawings = useMemo(() => {
    let result = [...drawings];
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          d.drawingNumber.toLowerCase().includes(q)
      );
    }
    if (filterType !== 'all') {
      result = result.filter((d) => d.type === filterType);
    }
    if (filterStatus !== 'all') {
      result = result.filter((d) => d.versions.some((v) => v.status === filterStatus));
    }
    if (sortBy === 'newest') {
      result.sort((a, b) => new Date(b.versions[0]?.date || 0) - new Date(a.versions[0]?.date || 0));
    } else if (sortBy === 'oldest') {
      result.sort((a, b) => new Date(a.versions[0]?.date || 0) - new Date(b.versions[0]?.date || 0));
    } else if (sortBy === 'name') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }
    return result;
  }, [drawings, searchQuery, filterType, filterStatus, sortBy]);

  const selected = useMemo(
    () => drawings.find((d) => d.id === selectedDrawing),
    [drawings, selectedDrawing]
  );

  const simulateUpload = () => {
    if (!uploadFile) return;
    setUploadOpen(true);
    setUploadProgress(0);
    setUploadNotes('');
    let progress = 0;
    const interval = setInterval(() => {
      progress += 10;
      setUploadProgress(progress);
      if (progress >= 100) {
        clearInterval(interval);
        if (selected) {
          const currentVersion = selected.versions[0];
          const parts = currentVersion.version.split('.');
          const major = parseInt(parts[0].replace('v', ''), 10);
          const minor = parseInt(parts[1] || '0', 10) + 1;
          const newVersion = `v${major}.${minor}`;
          const newVersionObj = {
            version: newVersion,
            uploadedBy: 'Current User',
            date: new Date().toISOString().split('T')[0],
            notes: uploadNotes || 'Updated drawing',
            status: 'Draft',
            file: uploadFile.name,
          };
          setDrawings((prev) =>
            prev.map((d) =>
              d.id === selected.id
                ? {
                    ...d,
                    currentVersion: newVersion,
                    versions: [newVersionObj, ...d.versions],
                  }
                : d
            )
          );
        }
        setTimeout(() => {
          setUploadOpen(false);
          setUploadProgress(0);
          setUploadFile(null);
          setUploadNotes('');
        }, 600);
      }
    }, 150);
  };

  const shareWhatsApp = (drawing) => {
    const latestVersion = drawing.versions[0];
    const message = encodeURIComponent(
      `${projectName} — ${drawing.drawingNumber} ${drawing.name} (${latestVersion.version})\nFile: ${latestVersion.file}\nUploaded: ${latestVersion.date}\nStatus: ${latestVersion.status}`
    );
    const url = `https://wa.me/?text=${message}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleDownload = (drawing) => {
    const latestVersion = drawing.versions[0];
    const blob = new Blob(
      [`Mock PDF content for ${drawing.drawingNumber} ${drawing.name} (${latestVersion.version})`],
      { type: 'application/pdf' }
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = latestVersion.file;
    a.click();
    URL.revokeObjectURL(url);
  };

  const changeDrawingStatus = (drawingId, newStatus) => {
    setDrawings((prev) =>
      prev.map((d) =>
        d.id === drawingId
          ? {
              ...d,
              versions: d.versions.map((v, idx) =>
                idx === 0 ? { ...v, status: newStatus } : v
              ),
            }
          : d
      )
    );
  };

  return (
    <div className="bg-paper rounded-2xl shadow-sm">
      {/* Header */}
      <div className="bg-cream p-5 rounded-t-2xl">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-ink">📁 Drawing Manager</h2>
            <p className="text-sm text-muted mt-0.5">
              {projectName} — Version control for architectural & engineering drawings
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setActiveTab('library')}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                activeTab === 'library'
                  ? 'bg-ink text-white shadow-sm'
                  : 'text-muted hover:text-ink bg-white'
              }`}
            >
              Library
            </button>
            <button
              onClick={() => setActiveTab('compare')}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                activeTab === 'compare'
                  ? 'bg-ink text-white shadow-sm'
                  : 'text-muted hover:text-ink bg-white'
              }`}
            >
              Compare
            </button>
          </div>
        </div>

        {/* Search & filters */}
        <div className="mt-4 flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search drawing number or name..."
            className="flex-1 px-3 py-2 bg-white border border-gray-200 rounded-xl text-xs text-ink placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-terracotta/30"
          />
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="px-3 py-2 bg-white border border-gray-200 rounded-xl text-xs text-ink focus:outline-none"
          >
            <option value="all">All Types</option>
            {DRAWING_TYPES.map((t) => (
              <option key={t.key} value={t.key}>
                {t.icon} {t.label}
              </option>
            ))}
          </select>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-3 py-2 bg-white border border-gray-200 rounded-xl text-xs text-ink focus:outline-none"
          >
            <option value="all">All Statuses</option>
            {Object.keys(APPROVAL_STATUS).map((s) => (
              <option key={s} value={s}>
                {APPROVAL_STATUS[s].label}
              </option>
            ))}
          </select>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-2 bg-white border border-gray-200 rounded-xl text-xs text-ink focus:outline-none"
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="name">Name A-Z</option>
          </select>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {activeTab === 'library' && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {filteredDrawings.map((drawing) => {
                const current = drawing.versions[0];
                const statusConfig = APPROVAL_STATUS[current.status];
                return (
                  <div
                    key={drawing.id}
                    className="bg-white rounded-2xl border border-gray-200 p-4 hover:shadow-md transition-shadow"
                  >
                    {/* Thumbnail placeholder */}
                    <div className="bg-gray-100 rounded-xl h-32 flex items-center justify-center mb-3">
                      <div className="text-center">
                        <span className="text-4xl">
                          {DRAWING_TYPES.find((t) => t.key === drawing.type)?.icon || '📄'}
                        </span>
                        <p className="text-[10px] text-muted mt-1">
                          {DRAWING_TYPES.find((t) => t.key === drawing.type)?.label || drawing.type}
                        </p>
                      </div>
                    </div>

                    {/* Drawing info */}
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-xs font-mono text-muted">{drawing.drawingNumber}</p>
                          <p className="text-sm font-semibold text-ink">{drawing.name}</p>
                        </div>
                        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${statusConfig.color}`}>
                          {statusConfig.label}
                        </span>
                      </div>

                      {/* Version selector */}
                      <div className="flex items-center gap-2">
                        <select
                          value={drawing.currentVersion}
                          onChange={(e) => {
                            setDrawings((prev) =>
                              prev.map((d) =>
                                d.id === drawing.id
                                  ? { ...d, currentVersion: e.target.value }
                                  : d
                              )
                            );
                          }}
                          className="flex-1 px-2 py-1.5 bg-cream border border-gray-200 rounded-lg text-xs text-ink focus:outline-none"
                        >
                          {drawing.versions.map((v) => (
                            <option key={v.version} value={v.version}>
                              {v.version} — {v.date}
                            </option>
                          ))}
                        </select>
                        <span className="text-[10px] text-muted">{drawing.versions.length} version{drawing.versions.length > 1 ? 's' : ''}</span>
                      </div>

                      {/* Current version info */}
                      <div className="bg-cream rounded-lg p-2 text-[11px] text-muted space-y-0.5">
                        <p>
                          <span className="text-ink font-medium">By:</span> {current.uploadedBy}
                        </p>
                        <p>
                          <span className="text-ink font-medium">Notes:</span> {current.notes}
                        </p>
                        <p>
                          <span className="text-ink font-medium">File:</span> {current.file}
                        </p>
                      </div>

                      {/* Action buttons */}
                      <div className="flex gap-1.5 pt-1">
                        <button
                          onClick={() => handleDownload(drawing)}
                          className="flex-1 px-2 py-1.5 bg-cream border border-gray-200 rounded-lg text-[10px] font-medium text-ink hover:bg-cream-dark transition-colors"
                        >
                          Download
                        </button>
                        <button
                          onClick={() => shareWhatsApp(drawing)}
                          className="flex-1 px-2 py-1.5 rounded-lg text-[10px] font-medium text-white hover:opacity-90 transition-opacity"
                          style={{ backgroundColor: WHATSAPP_GREEN }}
                        >
                          Share
                        </button>
                        <button
                          onClick={() => {
                            setSelectedDrawing(drawing.id);
                            setUploadOpen(true);
                          }}
                          className="flex-1 px-2 py-1.5 border border-gray-200 rounded-lg text-[10px] font-medium text-ink hover:bg-cream transition-colors"
                        >
                          New Version
                        </button>
                      </div>

                      {/* Approval workflow */}
                      <div className="flex gap-1">
                        {Object.entries(APPROVAL_STATUS).map(([key, cfg]) => (
                          <button
                            key={key}
                            onClick={() => changeDrawingStatus(drawing.id, key)}
                            disabled={current.status === key}
                            className={`flex-1 px-1.5 py-1 rounded-md text-[9px] font-semibold border transition-colors ${
                              current.status === key
                                ? `${cfg.color} ring-2 ring-offset-1 ring-terracotta`
                                : 'bg-white text-gray-400 border-gray-200 opacity-60'
                            }`}
                          >
                            {cfg.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {filteredDrawings.length === 0 && (
              <div className="text-center py-10">
                <p className="text-sm text-muted">No drawings match your filters.</p>
              </div>
            )}
          </>
        )}

        {activeTab === 'compare' && (
          <div className="bg-white rounded-2xl border border-gray-200 p-5">
            <p className="text-sm font-semibold text-ink mb-3">Revision Comparison</p>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-muted block mb-1">Select drawing</label>
                <select
                  value={selectedDrawing || ''}
                  onChange={(e) => setSelectedDrawing(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-cream border border-gray-200 rounded-xl text-xs text-ink focus:outline-none"
                >
                  <option value="">-- Select a drawing --</option>
                  {drawings.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.drawingNumber} — {d.name}
                    </option>
                  ))}
                </select>
              </div>

              {selected && selected.versions.length >= 2 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                  {['v1.0', 'v2.0'].map((versionKey, idx) => {
                    const version = selected.versions.find((v) => v.version === versionKey);
                    if (!version) return null;
                    return (
                      <div
                        key={versionKey}
                        className={`rounded-2xl border p-4 ${idx === 0 ? 'border-gray-200 bg-gray-50/50' : 'border-terracotta/30 bg-terracotta/5'}`}
                      >
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-xs font-semibold text-ink">{selected.drawingNumber} {versionKey}</span>
                          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${(APPROVAL_STATUS[version.status] || APPROVAL_STATUS.Draft).color}`}>
                            {version.status}
                          </span>
                        </div>
                        <div className="space-y-2 text-xs text-muted">
                          <p>
                            <span className="text-ink font-medium">File:</span> {version.file}
                          </p>
                          <p>
                            <span className="text-ink font-medium">Uploaded:</span> {version.uploadedBy} on {version.date}
                          </p>
                          <p>
                            <span className="text-ink font-medium">Notes:</span> {version.notes}
                          </p>
                        </div>
                        {idx === 1 && (
                          <div className="mt-3 bg-yellow-50 border border-yellow-200 rounded-xl p-3">
                            <p className="text-[11px] font-semibold text-yellow-700 mb-1">
                              Changes from v1.0 to {versionKey}
                            </p>
                            <p className="text-[11px] text-yellow-700">
                              {selected.versions[0].notes}
                            </p>
                            <p className="text-[11px] text-yellow-700 mt-1">
                              Updated by {selected.versions[0].uploadedBy} on {selected.versions[0].date}
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {selected && selected.versions.length < 2 && (
                <div className="text-center py-6">
                  <p className="text-sm text-muted">
                    This drawing has only one version. Add more versions to enable comparison.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Upload modal */}
      {uploadOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-ink">
                Upload New Version
                {selected && (
                  <span className="text-muted font-normal ml-1">
                    — {selected.drawingNumber} {selected.name}
                  </span>
                )}
              </h3>
              <button
                onClick={() => {
                  setUploadOpen(false);
                  setUploadProgress(0);
                  setUploadFile(null);
                  setUploadNotes('');
                }}
                className="text-muted hover:text-ink text-xs"
              >
                Close
              </button>
            </div>

            <div>
              <label className="text-xs text-muted block mb-1">Select file</label>
              <input
                type="file"
                onChange={(e) => setUploadFile(e.target.files[0] || null)}
                className="w-full text-xs text-ink"
              />
              {uploadFile && (
                <p className="text-[11px] text-muted mt-1">{uploadFile.name}</p>
              )}
            </div>

            <div>
              <label className="text-xs text-muted block mb-1">Revision notes</label>
              <textarea
                value={uploadNotes}
                onChange={(e) => setUploadNotes(e.target.value)}
                placeholder="Describe what changed in this revision..."
                className="w-full px-3 py-2 bg-cream border border-gray-200 rounded-xl text-xs text-ink placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-terracotta/30 min-h-[80px]"
              />
            </div>

            {uploadProgress > 0 && uploadProgress < 100 && (
              <div>
                <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-200"
                    style={{
                      width: `${uploadProgress}%`,
                      backgroundColor: TERRACOTTA,
                    }}
                  />
                </div>
                <p className="text-[10px] text-muted mt-1">Uploading… {uploadProgress}%</p>
              </div>
            )}

            <button
              onClick={simulateUpload}
              disabled={!uploadFile || uploadProgress > 0}
              className="w-full px-4 py-2 rounded-xl text-xs font-semibold text-white disabled:opacity-50 hover:opacity-90 transition-opacity"
              style={{ backgroundColor: TERRACOTTA }}
            >
              Upload New Version
            </button>
          </div>
        </div>
      )}

      {/* Drawing detail panel */}
      {selected && !uploadOpen && activeTab === 'library' && (
        <div className="border-t border-gray-200 bg-white p-5">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-mono text-muted">{selected.drawingNumber}</span>
                <h3 className="text-sm font-semibold text-ink">{selected.name}</h3>
                <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
                  (APPROVAL_STATUS[selected.versions[0]?.status] || APPROVAL_STATUS.Draft).color
                }`}>
                  {(APPROVAL_STATUS[selected.versions[0]?.status] || APPROVAL_STATUS.Draft).label}
                </span>
              </div>
              <p className="text-xs text-muted mt-1">
                Current: {selected.currentVersion} · {selected.versions.length} version{selected.versions.length > 1 ? 's' : ''}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => handleDownload(selected)}
                className="px-4 py-2 bg-cream border border-gray-200 rounded-xl text-xs font-medium text-ink hover:bg-cream-dark transition-colors"
              >
                Download
              </button>
              <button
                onClick={() => shareWhatsApp(selected)}
                className="px-4 py-2 rounded-xl text-xs font-medium text-white hover:opacity-90 transition-opacity"
                style={{ backgroundColor: WHATSAPP_GREEN }}
              >
                Share on WhatsApp
              </button>
              <button
                onClick={() => setUploadOpen(true)}
                className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-xs font-medium text-ink hover:bg-cream transition-colors"
              >
                Upload New Version
              </button>
            </div>
          </div>

          {/* Version history */}
          <div className="mt-4">
            <p className="text-xs font-semibold text-ink mb-2">Version History</p>
            <div className="space-y-2">
              {selected.versions.map((v, idx) => {
                const statusConfig = APPROVAL_STATUS[v.status] || APPROVAL_STATUS.Draft;
                return (
                  <div
                    key={v.version}
                    className="flex items-center gap-3 bg-cream rounded-xl p-3"
                  >
                    <div className="w-10 h-10 bg-white rounded-lg border border-gray-200 flex items-center justify-center">
                      <span className="text-lg">📄</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-xs font-semibold text-ink">{v.version}</p>
                        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${statusConfig.color}`}>
                          {statusConfig.label}
                        </span>
                        {idx === 0 && (
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-green-50 text-green-700 border border-green-200">
                            Current
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-muted mt-0.5">
                        {v.uploadedBy} · {v.date}
                      </p>
                      <p className="text-[11px] text-muted italic">{v.notes}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Drawing type stats footer */}
      <div className="border-t border-gray-200 bg-cream/50 px-5 py-3">
        <div className="flex flex-wrap gap-2">
          {DRAWING_TYPES.map((t) => {
            const count = drawings.filter((d) => d.type === t.key).length;
            return (
              <span
                key={t.key}
                className="text-[10px] bg-white border border-gray-200 text-muted px-2 py-1 rounded-lg"
              >
                {t.icon} {t.label}: {count}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}
