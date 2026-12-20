import { useState, useMemo } from 'react'

const FLOORS = ['Foundation', '3rd Floor', '4th Floor', '5th Floor']

const MATERIALS = {
  Cement: {
    emoji: '🏗️',
    unit: 'bags',
    baseAvg: 12,
    generate: () =>
      FLOORS.map(floor =>
        Array.from({ length: 7 }, () => {
          const base = 10 + Math.floor(Math.random() * 8)
          return Math.max(2, base + Math.floor(Math.random() * 6 - 3))
        })
      ),
  },
  Sand: {
    emoji: '🏖️',
    unit: 'cubic ft',
    baseAvg: 35,
    generate: () =>
      FLOORS.map(floor =>
        Array.from({ length: 7 }, () => {
          const base = 30 + Math.floor(Math.random() * 15)
          return Math.max(10, base + Math.floor(Math.random() * 10 - 5))
        })
      ),
  },
  Aggregate: {
    emoji: '🪨',
    unit: 'cubic ft',
    baseAvg: 28,
    generate: () =>
      FLOORS.map(floor =>
        Array.from({ length: 7 }, () => {
          const base = 25 + Math.floor(Math.random() * 10)
          return Math.max(10, base + Math.floor(Math.random() * 8 - 4))
        })
      ),
  },
  'TMT Steel': {
    emoji: '⚙️',
    unit: 'rods',
    baseAvg: 8,
    generate: () =>
      FLOORS.map(floor =>
        Array.from({ length: 7 }, () => {
          const base = 6 + Math.floor(Math.random() * 5)
          return Math.max(2, base + Math.floor(Math.random() * 4 - 2))
        })
      ),
  },
  Bricks: {
    emoji: '🧱',
    unit: 'units',
    baseAvg: 200,
    generate: () =>
      FLOORS.map(floor =>
        Array.from({ length: 7 }, () => {
          const base = 180 + Math.floor(Math.random() * 60)
          return Math.max(100, base + Math.floor(Math.random() * 40 - 20))
        })
      ),
  },
}

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

function getCellColor(value, avg) {
  if (avg === 0) return 'bg-white border-gray-200'
  const ratio = value / avg
  if (ratio >= 2.0) return 'bg-red-100 border-red-300 text-red-800'
  if (ratio >= 1.3) return 'bg-yellow-100 border-yellow-300 text-yellow-800'
  return 'bg-green-50 border-green-200 text-green-800'
}

function getCellBadge(value, avg) {
  if (avg === 0) return null
  const ratio = value / avg
  if (ratio >= 2.0) return '⚠️'
  if (ratio >= 1.3) return '📈'
  return null
}

export default function MaterialHeatmap() {
  const [material, setMaterial] = useState('Cement')
  const data = useMemo(() => MATERIALS[material].generate(), [material])
  const matInfo = MATERIALS[material]

  const allValues = data.flat()
  const totalConsumption = allValues.reduce((s, v) => s + v, 0)
  const avgPerCell = totalValues.length > 0 ? totalValues.reduce((s, v) => s + v, 0) / totalValues.length : 0

  const anomalies = []
  let elevatedCount = 0
  data.forEach((row, fi) =>
    row.forEach((val, di) => {
      const ratio = avgPerCell > 0 ? val / avgPerCell : 0
      if (ratio >= 2.0) anomalies.push({ floor: FLOORS[fi], day: DAYS[di], value: val, ratio })
      else if (ratio >= 1.3) elevatedCount++
    })
  )

  const theftRisk = anomalies.length >= 3 ? 'High' : anomalies.length >= 1 ? 'Medium' : 'Low'
  const theftColor = theftRisk === 'High' ? 'text-red-600' : theftRisk === 'Medium' ? 'text-yellow-600' : 'text-green-600'

  return (
    <div className="min-h-screen bg-cream pb-8">
      {/* Header */}
      <div className="bg-paper px-5 pt-6 pb-4 rounded-b-[2rem]">
        <h1 className="text-xl font-bold text-ink">🔥 Material Heatmap</h1>
        <p className="text-xs text-muted mt-0.5">Consumption Patterns</p>

        {/* Material selector */}
        <div className="mt-4">
          <label className="text-xs font-medium text-muted mb-1.5 block">Select Material</label>
          <div className="relative">
            <select
              value={material}
              onChange={e => setMaterial(e.target.value)}
              className="w-full bg-white rounded-xl px-4 py-2.5 text-sm text-ink border-0 appearance-none pr-10"
            >
              {Object.keys(MATERIALS).map(m => (
                <option key={m} value={m}>
                  {MATERIALS[m].emoji} {m}
                </option>
              ))}
            </select>
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted text-sm pointer-events-none">▼</span>
          </div>
        </div>
      </div>

      <div className="px-4 mt-4 space-y-4">
        {/* Legend */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <p className="text-xs font-semibold text-ink mb-2">Legend</p>
          <div className="flex flex-wrap gap-3">
            <div className="flex items-center gap-1.5">
              <span className="w-4 h-4 rounded bg-green-50 border border-green-200" />
              <span className="text-xs text-ink">Normal</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-4 h-4 rounded bg-yellow-100 border border-yellow-300" />
              <span className="text-xs text-ink">Elevated (&gt;1.3x)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-4 h-4 rounded bg-red-100 border border-red-300" />
              <span className="text-xs text-ink">Anomaly (&gt;2x)</span>
            </div>
          </div>
        </div>

        {/* Heatmap grid */}
        <div className="bg-white rounded-2xl p-4 shadow-sm overflow-x-auto">
          {/* Column headers */}
          <div className="grid gap-1.5" style={{ gridTemplateColumns: `100px repeat(7, 1fr)` }}>
            <div /> {/* corner */}
            {DAYS.map(d => (
              <div key={d} className="text-center text-xs font-medium text-muted py-1">{d}</div>
            ))}

            {/* Floor rows */}
            {FLOORS.map((floor, fi) => (
              <>
                <div key={`label-${fi}`} className="text-xs font-medium text-ink py-2 pr-2 truncate flex items-center">
                  {floor}
                </div>
                {data[fi].map((val, di) => {
                  const avg = matInfo.baseAvg
                  const ratio = avg > 0 ? val / avg : 0
                  return (
                    <div
                      key={`${fi}-${di}`}
                      className={`rounded-lg border p-1.5 text-center min-h-[52px] flex flex-col items-center justify-center ${getCellColor(val, avg)}`}
                    >
                      {getCellBadge(val, avg) && (
                        <span className="text-[10px] leading-none mb-0.5">{getCellBadge(val, avg)}</span>
                      )}
                      <span className="text-sm font-bold leading-tight">{val}</span>
                      <span className="text-[10px] opacity-60 leading-tight">{matInfo.unit}</span>
                    </div>
                  )
                })}
              </>
            ))}
          </div>
        </div>

        {/* Summary bar */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <p className="text-xs font-semibold text-ink mb-3">Summary — {material} {matInfo.emoji}</p>
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-cream rounded-xl p-3 text-center">
              <p className="text-lg font-bold text-ink">{totalConsumption}</p>
              <p className="text-[10px] text-muted mt-0.5">{matInfo.unit}</p>
              <p className="text-[10px] text-muted mt-1">Total this week</p>
            </div>
            <div className="bg-cream rounded-xl p-3 text-center">
              <p className="text-lg font-bold text-red-600">{anomalies.length}</p>
              <p className="text-[10px] text-muted mt-0.5">{anomalies.length === 1 ? 'anomaly' : 'anomalies'}</p>
              <p className="text-[10px] text-muted mt-1">Detected</p>
            </div>
            <div className="bg-cream rounded-xl p-3 text-center">
              <p className={`text-lg font-bold ${theftColor}`}>{theftRisk}</p>
              <p className="text-[10px] text-muted mt-0.5">risk</p>
              <p className="text-[10px] text-muted mt-1">Theft</p>
            </div>
          </div>
        </div>

        {/* Anomaly list */}
        {anomalies.length > 0 && (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-4">
            <p className="text-xs font-semibold text-red-800 mb-2">⚠️ Anomaly Details</p>
            <div className="space-y-1.5">
              {anomalies.map((a, i) => (
                <div key={i} className="flex items-center justify-between bg-white rounded-lg px-3 py-2">
                  <div>
                    <span className="text-xs font-medium text-ink">{a.floor}</span>
                    <span className="text-xs text-muted ml-1">· {a.day}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-bold text-red-700">{a.value} {matInfo.unit}</span>
                    <span className="text-[10px] text-red-500 ml-1">({a.ratio.toFixed(1)}x avg)</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {anomalies.length === 0 && (
          <div className="bg-green-50 border border-green-200 rounded-2xl p-4 text-center">
            <span className="text-2xl">✅</span>
            <p className="text-xs text-green-800 font-medium mt-1">No anomalies detected — consumption looks normal</p>
          </div>
        )}
      </div>
    </div>
  )
}
