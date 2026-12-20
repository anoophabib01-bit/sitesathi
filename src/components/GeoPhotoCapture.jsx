import { useState, useRef, useEffect, useCallback } from 'react';

const SAMPLE_PHOTOS = [
  {
    id: 'sample-1',
    photo: null,
    boqItem: 'RCC Footing & Columns',
    notes: 'GF brickwork progress',
    location: { lat: 13.04, lng: 77.59, accuracy: 12, label: 'Yelahanka, Bangalore' },
    timestamp: '2026-12-19T09:30:00',
    isSample: true,
  },
  {
    id: 'sample-2',
    photo: null,
    boqItem: 'RCC Footing & Columns',
    notes: 'RCC column shuttering in progress',
    location: { lat: 13.04, lng: 77.59, accuracy: 12, label: 'Yelahanka, Bangalore' },
    timestamp: '2026-12-18T14:15:00',
    isSample: true,
  },
  {
    id: 'sample-3',
    photo: null,
    boqItem: 'Earthwork Excavation',
    notes: 'Material delivery — cement bags',
    location: { lat: 13.04, lng: 77.59, accuracy: 15, label: 'Yelahanka, Bangalore' },
    timestamp: '2026-12-17T11:00:00',
    isSample: true,
  },
  {
    id: 'sample-4',
    photo: null,
    boqItem: 'Electrical',
    notes: 'Electrical conduit laying',
    location: { lat: 13.04, lng: 77.59, accuracy: 10, label: 'Yelahanka, Bangalore' },
    timestamp: '2026-12-16T08:45:00',
    isSample: true,
  },
];

const BOQ_ITEMS = [
  'Earthwork Excavation',
  'PCC',
  'RCC Footing & Columns',
  'RCC GF+1 Slab',
  'Brickwork',
  'Internal Plaster',
  'External Plaster',
  'Vitrified Flooring',
  'Bathroom Tiling',
  'Painting',
  'Plumbing',
  'Electrical',
];

const FILTER_TABS = [
  { key: 'all', label: 'All' },
  { key: 'today', label: 'Today' },
  { key: 'week', label: 'This Week' },
  { key: 'boq', label: 'Linked to BOQ' },
];

function formatDate(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

function formatTime(iso) {
  const d = new Date(iso);
  return d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
}

function isToday(iso) {
  const d = new Date(iso);
  const now = new Date();
  return d.toDateString() === now.toDateString();
}

function isThisWeek(iso) {
  const d = new Date(iso);
  const now = new Date();
  const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  return d >= weekAgo && d <= now;
}

function getMapUrl(lat, lng) {
  return `https://www.openstreetmap.org/export/embed.html?bbox=${lng - 0.005}%2C${lat - 0.005}%2C${lng + 0.005}%2C${lat + 0.005}&layer=mapnik&marker=${lat}%2C${lng}`;
}

export default function GeoPhotoCapture({ projectName = 'Krishna House' }) {
  const [photos, setPhotos] = useState([]);
  const [filter, setFilter] = useState('all');
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [showImportModal, setShowImportModal] = useState(false);
  const [importMeta, setImportMeta] = useState({ boqItem: '', notes: '', location: null });
  const [locationStatus, setLocationStatus] = useState('idle'); // idle | getting | success | denied
  const [cameraStream, setCameraStream] = useState(null);
  const [cameraError, setCameraError] = useState(false);

  const fileInputRef = useRef(null);
  const importFileRef = useRef(null);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  // Initialize sample photos
  useEffect(() => {
    setPhotos(SAMPLE_PHOTOS);
  }, []);

  // Camera setup on desktop
  useEffect(() => {
    const isMobile = /Android|iPhone|iPad|iPod|Opera Mini|IEMobile|WPDesktop/i.test(navigator.userAgent);
    if (!isMobile) {
      startCamera();
    }
    return () => stopCamera();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function startCamera() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } },
      });
      setCameraStream(stream);
      setCameraError(false);
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.warn('Camera not available:', err.message);
      setCameraError(true);
      stopCamera();
    }
  }

  function stopCamera() {
    if (cameraStream) {
      cameraStream.getTracks().forEach((t) => t.stop());
      setCameraStream(null);
    }
  }

  function getLocation() {
    setLocationStatus('getting');
    if (!navigator.geolocation) {
      setLocationStatus('denied');
      return null;
    }
    return new Promise((resolve) => {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const loc = {
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
            accuracy: Math.round(pos.coords.accuracy),
            label: `${pos.coords.latitude.toFixed(4)}°N, ${pos.coords.longitude.toFixed(4)}°E`,
          };
          setLocationStatus('success');
          resolve(loc);
        },
        () => {
          setLocationStatus('denied');
          resolve(null);
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
      );
    });
  }

  async function handleCapture(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    await processPhoto(file);
    e.target.value = '';
  }

  async function processPhoto(file) {
    const loc = await getLocation();
    const reader = new FileReader();
    reader.onload = () => {
      const newPhoto = {
        id: `capture-${Date.now()}`,
        photo: reader.result,
        boqItem: '',
        notes: '',
        location: loc,
        timestamp: new Date().toISOString(),
        isSample: false,
      };
      setPhotos((prev) => [newPhoto, ...prev]);
    };
    reader.readAsDataURL(file);
  }

  function handleImportFiles(e) {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    const toProcess = files.map((file) => {
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = () => {
          resolve({
            id: `import-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
            photo: reader.result,
            boqItem: importMeta.boqItem || '',
            notes: importMeta.notes || '',
            location: importMeta.location,
            timestamp: new Date().toISOString(),
            isSample: false,
          });
        };
        reader.readAsDataURL(file);
      });
    });
    Promise.all(toProcess).then((results) => {
      setPhotos((prev) => [...results, ...prev]);
      setShowImportModal(false);
      setImportMeta({ boqItem: '', notes: '', location: null });
    });
    e.target.value = '';
  }

  function updatePhoto(id, updates) {
    setPhotos((prev) => prev.map((p) => (p.id === id ? { ...p, ...updates } : p)));
  }

  function deletePhoto(id) {
    setPhotos((prev) => prev.filter((p) => p.id !== id));
    if (selectedPhoto?.id === id) setSelectedPhoto(null);
  }

  function shareOnWhatsApp(photo) {
    const boq = photo.boqItem || 'Site Progress';
    const date = formatDate(photo.timestamp);
    const caption = encodeURIComponent(`📸 ${projectName} — ${boq} — ${date}`);
    const url = `https://wa.me/?text=${caption}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  function getFilteredPhotos() {
    switch (filter) {
      case 'today':
        return photos.filter((p) => isToday(p.timestamp));
      case 'week':
        return photos.filter((p) => isThisWeek(p.timestamp));
      case 'boq':
        return photos.filter((p) => p.boqItem && p.boqItem.length > 0);
      default:
        return photos;
    }
  }

  const filtered = getFilteredPhotos();

  return (
    <div className="bg-paper rounded-2xl shadow-sm">
      {/* Camera Preview */}
      <div className="bg-cream p-4 rounded-t-2xl">
        <h2 className="text-lg font-semibold text-ink mb-3">📷 Site Photo Capture</h2>
        <div className="relative bg-black rounded-2xl overflow-hidden aspect-video max-h-[360px]">
          {/* Mobile: file input with capture */}
          <div className="md:hidden flex flex-col items-center justify-center h-full text-white p-4">
            <svg className="w-16 h-16 mb-3 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <p className="text-sm opacity-80 text-center">Tap below to open camera</p>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              onChange={handleCapture}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
          </div>
          {/* Desktop: webcam */}
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className={`w-full h-full object-cover ${cameraError ? 'hidden' : ''}`}
          />
          {cameraError && (
            <div className="hidden md:flex flex-col items-center justify-center h-full text-gray-400 p-6">
              <svg className="w-12 h-12 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
              </svg>
              <p className="text-sm text-center">Camera not available. Use the button below to upload a photo.</p>
            </div>
          )}
          <canvas ref={canvasRef} className="hidden" />
        </div>
        {/* Desktop capture button */}
        <div className="hidden md:flex items-center justify-center gap-3 mt-3">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            onChange={handleCapture}
            className="hidden"
            id="capture-btn"
          />
          <label
            htmlFor="capture-btn"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-green-500 hover:bg-green-600 text-white font-medium rounded-xl cursor-pointer transition-colors shadow-sm"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            Capture Photo
          </label>
          <button
            onClick={() => setShowImportModal(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-white hover:bg-gray-50 text-ink font-medium rounded-xl border border-gray-200 transition-colors shadow-sm"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            Import from Gallery
          </button>
        </div>
        {/* Mobile import button */}
        <div className="md:hidden mt-3">
          <button
            onClick={() => setShowImportModal(true)}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-white hover:bg-gray-50 text-ink font-medium rounded-xl border border-gray-200 transition-colors shadow-sm"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            Import from Gallery
          </button>
        </div>
        {/* Location status */}
        <div className="mt-2 flex items-center gap-2 text-xs text-muted">
          {locationStatus === 'getting' && (
            <span className="flex items-center gap-1">
              <svg className="w-3.5 h-3.5 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Getting location...
            </span>
          )}
          {locationStatus === 'success' && (
            <span className="text-green-600 flex items-center gap-1">
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
              Location captured
            </span>
          )}
          {locationStatus === 'denied' && (
            <span className="text-orange-600">Location denied — photos saved without GPS</span>
          )}
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-1 px-4 pt-3 pb-1 border-b border-gray-100">
        {FILTER_TABS.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setFilter(tab.key)}
            className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${
              filter === tab.key
                ? 'bg-ink text-white'
                : 'text-muted hover:text-ink hover:bg-gray-100'
            }`}
          >
            {tab.label}
            {tab.key === 'all' && <span className="ml-1 text-xs opacity-70">({photos.length})</span>}
            {tab.key === 'boq' && (
              <span className="ml-1 text-xs opacity-70">({photos.filter((p) => p.boqItem).length})</span>
            )}
          </button>
        ))}
      </div>

      {/* Photo Gallery */}
      <div className="p-4">
        {filtered.length === 0 ? (
          <div className="text-center py-12 text-muted">
            <svg className="w-12 h-12 mx-auto mb-2 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <p className="text-sm">No photos match this filter</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {filtered.map((photo) => (
              <div
                key={photo.id}
                onClick={() => setSelectedPhoto(photo)}
                className="bg-white rounded-xl shadow-sm overflow-hidden cursor-pointer hover:shadow-md transition-shadow border border-gray-100"
              >
                <div className="aspect-square bg-gray-100 flex items-center justify-center">
                  {photo.photo ? (
                    <img src={photo.photo} alt={photo.notes} className="w-full h-full object-cover" />
                  ) : (
                    <svg className="w-8 h-8 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  )}
                </div>
                <div className="p-2">
                  <p className="text-xs font-medium text-ink truncate">{photo.notes || 'Untitled'}</p>
                  <p className="text-xs text-muted mt-0.5">{formatDate(photo.timestamp)}</p>
                  {photo.location && (
                    <p className="text-xs text-muted flex items-center gap-1 mt-0.5">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                      </svg>
                      {photo.location.label?.split(',')[0]}
                    </p>
                  )}
                  {photo.boqItem && (
                    <span className="inline-block mt-1 text-xs bg-terracotta/10 text-terracotta px-2 py-0.5 rounded-full font-medium">
                      {photo.boqItem}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Full-screen Photo Viewer */}
      {selectedPhoto && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4" onClick={() => setSelectedPhoto(null)}>
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            {/* Image */}
            <div className="relative bg-black rounded-t-2xl">
              {selectedPhoto.photo ? (
                <img src={selectedPhoto.photo} alt={selectedPhoto.notes} className="w-full max-h-[400px] object-contain" />
              ) : (
                <div className="flex items-center justify-center h-64 text-gray-400">
                  <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              )}
              <button
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-3 right-3 bg-black/50 hover:bg-black/70 text-white w-8 h-8 rounded-full flex items-center justify-center transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            {/* Metadata */}
            <div className="p-4 space-y-4">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-muted text-xs uppercase tracking-wider mb-1">Notes</p>
                  <p className="text-ink font-medium">{selectedPhoto.notes || '—'}</p>
                </div>
                <div>
                  <p className="text-muted text-xs uppercase tracking-wider mb-1">BOQ Item</p>
                  <p className="text-ink font-medium">{selectedPhoto.boqItem || '—'}</p>
                </div>
                <div>
                  <p className="text-muted text-xs uppercase tracking-wider mb-1">Date & Time</p>
                  <p className="text-ink">{formatDate(selectedPhoto.timestamp)} at {formatTime(selectedPhoto.timestamp)}</p>
                </div>
                <div>
                  <p className="text-muted text-xs uppercase tracking-wider mb-1">GPS Accuracy</p>
                  <p className="text-ink">
                    {selectedPhoto.location
                      ? `±${selectedPhoto.location.accuracy}m`
                      : 'No location captured'}
                  </p>
                </div>
              </div>
              {/* Map */}
              {selectedPhoto.location && (
                <div>
                  <p className="text-muted text-xs uppercase tracking-wider mb-2">Location</p>
                  <div className="rounded-xl overflow-hidden border border-gray-200 h-[160px]">
                    <iframe
                      title="Location map"
                      width="100%"
                      height="160"
                      frameBorder="0"
                      scrolling="no"
                      marginHeight={0}
                      marginWidth={0}
                      src={getMapUrl(selectedPhoto.location.lat, selectedPhoto.location.lng)}
                      style={{ border: 0 }}
                    />
                  </div>
                  <p className="text-xs text-muted mt-1 flex items-center gap-1">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                    </svg>
                    {selectedPhoto.location.label}
                  </p>
                </div>
              )}
              {/* Actions */}
              <div className="flex gap-2 pt-2 border-t border-gray-100">
                <button
                  onClick={() => shareOnWhatsApp(selectedPhoto)}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-medium text-white transition-colors"
                  style={{ backgroundColor: '#25D366' }}
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.365.195 1.88.118.574-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Share via WhatsApp
                </button>
                <button
                  onClick={() => deletePhoto(selectedPhoto.id)}
                  className="px-4 py-2.5 rounded-xl font-medium text-red-600 bg-red-50 hover:bg-red-100 transition-colors"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Import Modal */}
      {showImportModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" onClick={() => setShowImportModal(false)}>
          <div className="bg-white rounded-2xl max-w-md w-full p-5" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-lg font-semibold text-ink mb-4">Import Photos</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-ink mb-1">Link BOQ Item</label>
                <select
                  value={importMeta.boqItem}
                  onChange={(e) => setImportMeta((m) => ({ ...m, boqItem: e.target.value }))}
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm bg-white"
                >
                  <option value="">None</option>
                  {BOQ_ITEMS.map((item) => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-ink mb-1">Notes</label>
                <input
                  type="text"
                  value={importMeta.notes}
                  onChange={(e) => setImportMeta((m) => ({ ...m, notes: e.target.value }))}
                  placeholder="e.g. Site visit on Dec 15"
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-ink mb-1">Photos</label>
                <input
                  ref={importFileRef}
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImportFiles}
                  className="w-full text-sm text-muted file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-medium file:bg-terracotta/10 file:text-terracotta hover:file:bg-terracotta/20"
                />
              </div>
            </div>
            <div className="flex gap-2 mt-4">
              <button onClick={() => setShowImportModal(false)} className="flex-1 py-2.5 rounded-xl border border-gray-200 text-ink font-medium hover:bg-gray-50 transition-colors">
                Cancel
              </button>
              <button
                onClick={() => importFileRef.current?.click()}
                className="flex-1 py-2.5 rounded-xl bg-terracotta text-white font-medium hover:bg-terracotta/90 transition-colors"
              >
                Select Photos
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
