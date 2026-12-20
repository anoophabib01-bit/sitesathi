import { useState, useRef, useCallback } from 'react';

const SAMPLE_BILLS = [
  {
    id: 'sample-1',
    vendor: 'Lakshmi Cement Depot',
    date: '15-12-2026',
    category: 'Materials',
    items: [
      { name: 'OPC 53 Grade Cement', qty: 100, unit: 'bags', rate: 410, amount: 41000 },
    ],
    subtotal: 41000,
    gst: 7380,
    total: 48380,
    thumbnail: null,
    status: 'processed',
  },
  {
    id: 'sample-2',
    vendor: 'Durga Steel Traders',
    date: '16-12-2026',
    category: 'Materials',
    items: [
      { name: 'TMT Fe500 Steel Rods', qty: 500, unit: 'kg', rate: 62, amount: 31000 },
    ],
    subtotal: 31000,
    gst: 5580,
    total: 36580,
    thumbnail: null,
    status: 'processed',
  },
  {
    id: 'sample-3',
    vendor: 'Ramesh Contractor',
    date: '18-12-2026',
    category: 'Labour',
    items: [
      { name: 'RCC Work (columns/slabs)', qty: 14, unit: 'cum', rate: 9500, amount: 133000 },
    ],
    subtotal: 133000,
    gst: 23940,
    total: 156940,
    thumbnail: null,
    status: 'saved',
  },
];

const CATEGORIES = ['Materials', 'Labour', 'Expenses', 'Miscellaneous'];

const UNIT_KEYWORDS = ['bags', 'bag', 'kg', 'kgs', 'nos', 'no', 'pcs', 'pieces', 'cum', 'cubic meter', 'cubic metre', 'ton', 'tons', 'litre', 'liter', 'sqft', 'sq ft', 'sqm', 'sq m', 'ft', 'meter', 'metre', 'box', 'boxes', 'lump', 'ls'];

const MATERIAL_KEYWORDS = ['cement', 'sand', 'steel', 'bricks', 'block', 'aggregate', 'gravel', 'crushed', 'tmt', 'rod', 'bar', 'iron', 'plywood', 'timber', 'wood', 'paint', 'varnish', 'tile', 'marble', 'granite', 'steel', 'cement', 'aggregate', 'stone', 'dust'];
const LABOUR_KEYWORDS = ['mason', 'carpenter', 'electrician', 'plumber', 'helper', 'labour', 'labor', 'worker', 'contractor', 'fabrication', 'welder', 'painter', 'plaster'];
const EXPENSE_KEYWORDS = ['transport', 'diesel', 'petrol', 'fuel', 'equipment', 'rent', 'hire', 'machinery', 'truck', 'loader', 'crane'];
const MISC_KEYWORDS = ['food', 'tea', 'snacks', 'misc', 'miscellaneous', 'water', 'chai', 'lunch', 'dinner'];

function parseAmount(str) {
  const cleaned = str.replace(/[₹,\s]/g, '').replace(/\.\./g, '.');
  const match = cleaned.match(/(\d+\.?\d*)/);
  if (!match) return null;
  return parseFloat(match[1]);
}

function detectCategory(text) {
  const lower = text.toLowerCase();
  const matScore = MATERIAL_KEYWORDS.filter(k => lower.includes(k)).length;
  const labScore = LABOUR_KEYWORDS.filter(k => lower.includes(k)).length;
  const expScore = EXPENSE_KEYWORDS.filter(k => lower.includes(k)).length;
  const miscScore = MISC_KEYWORDS.filter(k => lower.includes(k)).length;
  const max = Math.max(matScore, labScore, expScore, miscScore);
  if (max === 0) return 'Miscellaneous';
  if (max === matScore) return 'Materials';
  if (max === labScore) return 'Labour';
  if (max === expScore) return 'Expenses';
  return 'Miscellaneous';
}

function extractDate(text) {
  const patterns = [
    /(\d{2}[\/\-\.]\d{2}[\/\-\.]\d{4})/,
    /(\d{2}[\/\-\.]\d{2}[\/\-\.]\d{2})/,
  ];
  for (const p of patterns) {
    const m = text.match(p);
    if (m) return m[1];
  }
  return new Date().toLocaleDateString('en-IN').split('/').join('-');
}

function parseItems(lines) {
  const items = [];
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.length < 3) continue;

    const amountMatch = trimmed.match(/(\d[\d,]*\.?\d*)\s*$/);
    const qtyMatch = trimmed.match(/(\d+\.?\d*)\s*(bags?|kgs?|nos?|pcs?|cum|cubic|tons?|litres?|liters?|boxes?|sq\s*ft|sq\s*m|meter|metre)/i);
    const rateMatch = trimmed.match(/[@=]\s*(?:₹\s*)?(\d+\.?\d*)|₹\s*(\d+\.?\d*)/);

    const amount = amountMatch ? parseAmount(amountMatch[0]) : null;
    const qty = qtyMatch ? parseFloat(qtyMatch[1]) : null;
    const unit = qtyMatch ? qtyMatch[2] : 'pcs';
    const rate = rateMatch ? (parseAmount(rateMatch[0]) || parseAmount(rateMatch[1] || '0')) : null;

    const name = trimmed
      .replace(amount ? amount.toLocaleString() : '', '')
      .replace(qty ? `${qty} ${unit}` : '', '')
      .replace(/[@=]\s*₹?\s*\d+\.?\d*/, '')
      .replace(/₹\s*\d+\.?\d*/, '')
      .replace(/\s+/g, ' ')
      .trim();

    if (name && name.length > 2 && amount && amount > 0) {
      items.push({
        name,
        qty: qty || 1,
        unit: unit || 'pcs',
        rate: rate || amount / (qty || 1),
        amount,
      });
    }
  }
  return items;
}

function parseBillText(text) {
  const lines = text.split('\n').filter(l => l.trim().length > 0);
  const vendor = lines[0]?.trim().slice(0, 60) || 'Unknown Vendor';
  const date = extractDate(text);
  const category = detectCategory(text);
  const items = parseItems(lines);

  const subtotal = items.reduce((s, i) => s + i.amount, 0);

  const totalMatch = text.match(/total[:\s]*(?:₹\s*)?(\d[\d,]*\.?\d*)/i);
  const total = totalMatch ? parseAmount(totalMatch[0]) : subtotal;
  const gst = Math.round(total * 0.028);

  return { vendor, date, category, items, subtotal, gst, total, rawText: text };
}

export default function BillScanner() {
  const [photos, setPhotos] = useState([]);
  const [processing, setProcessing] = useState(false);
  const [ocrResult, setOcrResult] = useState(null);
  const [rawText, setRawText] = useState('');
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [billHistory, setBillHistory] = useState([...SAMPLE_BILLS]);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('scan');

  const fileRef = useRef(null);

  const handleFiles = useCallback((e) => {
    const files = Array.from(e.target.files || []);
    const newPhotos = files.map(f => ({
      id: Date.now() + Math.random(),
      file: f,
      url: URL.createObjectURL(f),
      name: f.name,
    }));
    setPhotos(prev => [...prev, ...newPhotos]);
  }, []);

  const runOCR = useCallback(async () => {
    if (photos.length === 0) return;

    setProcessing(true);
    setError('');
    setOcrResult(null);
    setRawText('');

    try {
      const Tesseract = await import('tesseract.js');
      let combinedText = '';

      for (const photo of photos) {
        try {
          const result = await Tesseract.recognize(photo.url, 'eng', {
            logger: () => {},
          });
          combinedText += result.data.text + '\n';
        } catch {
          combinedText += `[Could not read: ${photo.name}]\n`;
        }
      }

      setRawText(combinedText);
      const parsed = parseBillText(combinedText);
      setOcrResult(parsed);
      setShowConfirmation(true);
    } catch (err) {
      setError('OCR failed. Please enter details manually.');
      console.error(err);
    } finally {
      setProcessing(false);
    }
  }, [photos]);

  const handleSampleLoad = useCallback((sample) => {
    setPhotos([]);
    setRawText(`Bill from ${sample.vendor}\nDate: ${sample.date}\n${sample.items.map(i => `${i.name} — ${i.qty} ${i.unit} @ ₹${i.rate} = ₹${i.amount}`).join('\n')}\nSubtotal: ₹${sample.subtotal}\nGST: ₹${sample.gst}\nTotal: ₹${sample.total}`);
    setOcrResult({ ...sample, items: sample.items.map(i => ({ ...i })) });
    setShowConfirmation(true);
  }, []);

  const updateOcrField = useCallback((field, value) => {
    setOcrResult(prev => ({ ...prev, [field]: value }));
  }, []);

  const updateItem = useCallback((index, field, value) => {
    setOcrResult(prev => {
      if (!prev) return prev;
      const items = [...prev.items];
      const item = { ...items[index] };
      if (field === 'name') item.name = value;
      else if (field === 'qty') item.qty = parseFloat(value) || 0;
      else if (field === 'rate') item.rate = parseFloat(value) || 0;
      else if (field === 'amount') item.amount = parseFloat(value) || 0;
      item.amount = Math.round(item.qty * item.rate);
      items[index] = item;
      const subtotal = items.reduce((s, i) => s + i.amount, 0);
      const total = Math.round(subtotal * 1.18);
      return { ...prev, items, subtotal, gst: total - subtotal, total };
    });
  }, []);

  const addItem = useCallback(() => {
    setOcrResult(prev => {
      if (!prev) return prev;
      const items = [...prev.items, { name: '', qty: 1, unit: 'pcs', rate: 0, amount: 0 }];
      return { ...prev, items };
    });
  }, []);

  const removeItem = useCallback((index) => {
    setOcrResult(prev => {
      if (!prev) return prev;
      const items = prev.items.filter((_, i) => i !== index);
      const subtotal = items.reduce((s, i) => s + i.amount, 0);
      const total = Math.round(subtotal * 1.18);
      return { ...prev, items, subtotal, gst: total - subtotal, total };
    });
  }, []);

  const handleSave = useCallback(() => {
    if (!ocrResult) return;
    const saved = {
      ...ocrResult,
      id: `bill-${Date.now()}`,
      status: 'saved',
      thumbnail: photos[0]?.url || null,
    };
    setBillHistory(prev => [saved, ...prev]);
    setShowConfirmation(false);
    setOcrResult(null);
    setPhotos([]);
    setRawText('');
    setActiveTab('history');
  }, [ocrResult, photos]);

  const handleDiscard = useCallback(() => {
    setShowConfirmation(false);
    setOcrResult(null);
    setPhotos([]);
    setRawText('');
  }, []);

  const shareOnWhatsApp = useCallback((bill) => {
    const text = `*Bill — ${bill.vendor}*\nDate: ${bill.date}\nTotal: ₹${bill.total?.toLocaleString('en-IN')}\nCategory: ${bill.category}`;
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  }, []);

  const formatCurrency = (n) => `₹${(n || 0).toLocaleString('en-IN')}`;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-ink">Bill Scanner</h2>
          <p className="text-sm text-muted mt-1">Scan receipts to auto-fill expenses</p>
        </div>
      </div>

      <div className="flex gap-2 bg-paper rounded-xl p-1">
        {['scan', 'history'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all ${
              activeTab === tab
                ? 'bg-cream text-ink shadow-sm'
                : 'text-muted hover:text-ink'
            }`}
          >
            {tab === 'scan' ? 'Scan Bill' : 'History'}
            {tab === 'history' && ` (${billHistory.length})`}
          </button>
        ))}
      </div>

      {activeTab === 'scan' && (
        <div className="space-y-4">
          <div
            onClick={() => fileRef.current?.click()}
            className="border-2 border-dashed border-green-400 rounded-2xl p-8 text-center cursor-pointer hover:bg-green-50/50 transition-colors"
          >
            <div className="text-4xl mb-3">📸</div>
            <p className="text-ink font-medium">Tap to scan a bill</p>
            <p className="text-sm text-muted mt-1">or select from gallery</p>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              capture="environment"
              multiple
              onChange={handleFiles}
              className="hidden"
            />
          </div>

          {photos.length > 0 && !processing && !showConfirmation && (
            <div className="space-y-3">
              <p className="text-sm text-muted">{photos.length} photo(s) captured</p>
              <div className="flex gap-3 overflow-x-auto pb-2">
                {photos.map(p => (
                  <div key={p.id} className="flex-shrink-0 w-24 h-24 rounded-xl overflow-hidden shadow-sm border border-paper">
                    <img src={p.url} alt={p.name} className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
              <button
                onClick={runOCR}
                className="w-full py-3 bg-green-500 text-white font-semibold rounded-xl hover:bg-green-600 transition-colors"
              >
                Scan Bill
              </button>
            </div>
          )}

          {!showConfirmation && (
            <div className="space-y-3">
              <p className="text-sm font-medium text-ink">Sample Bills</p>
              {SAMPLE_BILLS.map(bill => (
                <button
                  key={bill.id}
                  onClick={() => handleSampleLoad(bill)}
                  className="w-full bg-white border border-paper rounded-xl p-4 text-left hover:shadow-sm transition-all"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-ink text-sm">{bill.vendor}</p>
                      <p className="text-xs text-muted mt-1">{bill.date} • {bill.category}</p>
                    </div>
                    <p className="font-bold text-ink">{formatCurrency(bill.total)}</p>
                  </div>
                </button>
              ))}
            </div>
          )}

          {processing && (
            <div className="bg-white rounded-2xl p-8 text-center shadow-sm border border-paper">
              <div className="inline-block w-10 h-10 border-3 border-green-500 border-t-transparent rounded-full animate-spin mb-4" />
              <p className="text-ink font-medium">Reading bill...</p>
              <p className="text-sm text-muted mt-1">This may take a few seconds</p>
            </div>
          )}

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-4">
              <p className="text-red-700 text-sm">{error}</p>
              <button
                onClick={() => { setError(''); setRawText(''); }}
                className="text-sm text-red-600 underline mt-2"
              >
                Enter manually instead
              </button>
            </div>
          )}

          {showConfirmation && ocrResult && (
            <div className="bg-white rounded-2xl shadow-sm border border-paper overflow-hidden">
              <div className="bg-cream px-5 py-4 flex items-center justify-between">
                <h3 className="font-bold text-ink">Confirm Bill Details</h3>
                <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-medium">
                  {photos.length > 0 ? 'Scanned' : 'Sample'}
                </span>
              </div>

              <div className="p-5 space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-muted block mb-1">Vendor</label>
                    <input
                      value={ocrResult.vendor}
                      onChange={e => updateOcrField('vendor', e.target.value)}
                      className="w-full px-3 py-2 bg-cream rounded-lg text-sm text-ink border border-paper focus:outline-none focus:ring-1 focus:ring-terracotta"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-muted block mb-1">Date</label>
                    <input
                      value={ocrResult.date}
                      onChange={e => updateOcrField('date', e.target.value)}
                      className="w-full px-3 py-2 bg-cream rounded-lg text-sm text-ink border border-paper focus:outline-none focus:ring-1 focus:ring-terracotta"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs text-muted block mb-1">Category</label>
                  <select
                    value={ocrResult.category}
                    onChange={e => updateOcrField('category', e.target.value)}
                    className="w-full px-3 py-2 bg-cream rounded-lg text-sm text-ink border border-paper focus:outline-none focus:ring-1 focus:ring-terracotta"
                  >
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-xs text-muted">Items</label>
                    <button onClick={addItem} className="text-xs text-green-600 font-medium hover:underline">
                      + Add Item
                    </button>
                  </div>
                  <div className="space-y-2">
                    {ocrResult.items.map((item, idx) => (
                      <div key={idx} className="bg-cream rounded-lg p-3 space-y-2">
                        <input
                          value={item.name}
                          onChange={e => updateItem(idx, 'name', e.target.value)}
                          placeholder="Item name"
                          className="w-full px-2 py-1 bg-white rounded text-sm text-ink border border-paper focus:outline-none"
                        />
                        <div className="grid grid-cols-4 gap-2">
                          <input
                            type="number"
                            value={item.qty}
                            onChange={e => updateItem(idx, 'qty', e.target.value)}
                            placeholder="Qty"
                            className="px-2 py-1 bg-white rounded text-sm text-ink border border-paper focus:outline-none"
                          />
                          <input
                            value={item.unit}
                            onChange={e => updateItem(idx, 'unit', e.target.value)}
                            placeholder="Unit"
                            className="px-2 py-1 bg-white rounded text-sm text-ink border border-paper focus:outline-none"
                          />
                          <input
                            type="number"
                            value={item.rate}
                            onChange={e => updateItem(idx, 'rate', e.target.value)}
                            placeholder="Rate"
                            className="px-2 py-1 bg-white rounded text-sm text-ink border border-paper focus:outline-none"
                          />
                          <div className="px-2 py-1 bg-white rounded text-sm text-ink border border-paper flex items-center">
                            {formatCurrency(item.amount)}
                          </div>
                        </div>
                        {ocrResult.items.length > 1 && (
                          <button
                            onClick={() => removeItem(idx)}
                            className="text-xs text-red-500 hover:underline"
                          >
                            Remove
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-cream rounded-xl p-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted">Subtotal</span>
                    <span className="text-ink font-medium">{formatCurrency(ocrResult.subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted">GST</span>
                    <span className="text-ink font-medium">{formatCurrency(ocrResult.gst)}</span>
                  </div>
                  <div className="border-t border-paper pt-2 flex justify-between">
                    <span className="font-bold text-ink">Total</span>
                    <span className="font-bold text-ink text-lg">{formatCurrency(ocrResult.total)}</span>
                  </div>
                </div>

                {rawText && (
                  <details className="text-xs">
                    <summary className="text-muted cursor-pointer hover:text-ink">Raw OCR Text</summary>
                    <pre className="mt-2 bg-paper rounded-lg p-3 text-muted whitespace-pre-wrap max-h-40 overflow-auto">
                      {rawText}
                    </pre>
                  </details>
                )}

                <div className="flex gap-3 pt-2">
                  <button
                    onClick={handleSave}
                    className="flex-1 py-3 bg-green-500 text-white font-semibold rounded-xl hover:bg-green-600 transition-colors"
                  >
                    Save Bill
                  </button>
                  <button
                    onClick={handleDiscard}
                    className="px-6 py-3 bg-paper text-muted font-medium rounded-xl hover:text-ink transition-colors"
                  >
                    Discard
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === 'history' && (
        <div className="space-y-3">
          {billHistory.length === 0 ? (
            <div className="text-center py-12 text-muted">
              <p className="text-4xl mb-3">📋</p>
              <p>No bills scanned yet</p>
            </div>
          ) : (
            billHistory.map(bill => (
              <div key={bill.id} className="bg-white border border-paper rounded-xl p-4 shadow-sm">
                <div className="flex gap-3">
                  {bill.thumbnail ? (
                    <img src={bill.thumbnail} alt="" className="w-14 h-14 rounded-lg object-cover flex-shrink-0" />
                  ) : (
                    <div className="w-14 h-14 bg-cream rounded-lg flex items-center justify-center text-2xl flex-shrink-0">
                      📄
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-ink text-sm truncate">{bill.vendor}</p>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${
                        bill.status === 'saved' ? 'bg-green-100 text-green-700' :
                        bill.status === 'processed' ? 'bg-amber-100 text-amber-700' :
                        'bg-gray-100 text-gray-600'
                      }`}>
                        {bill.status}
                      </span>
                    </div>
                    <p className="text-xs text-muted mt-1">{bill.date} • {bill.category}</p>
                    <div className="flex items-center justify-between mt-2">
                      <p className="font-bold text-ink">{formatCurrency(bill.total)}</p>
                      <button
                        onClick={() => shareOnWhatsApp(bill)}
                        className="text-xs bg-green-500 text-white px-3 py-1 rounded-lg hover:bg-green-600 transition-colors"
                      >
                        WhatsApp
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
