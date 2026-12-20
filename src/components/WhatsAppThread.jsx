import { useState } from 'react'

const CARD_ICONS = {
  attendance: '📋',
  delivery: '🚚',
  material_request: '🧱',
  approval: '✅',
  report: '📷',
  bill: '🧾',
  payment: '💰',
  shortage: '⚠️',
  system: 'ℹ️',
  emergency: '🚨',
}

export default function WhatsAppThread({ messages, onApprove, onReject, onSend, t }) {
  const [replyText, setReplyText] = useState('')
  const [replyTo, setReplyTo] = useState(null)

  const handleReply = (msgId) => {
    if (!replyText.trim()) return
    onSend?.(msgId, replyText)
    setReplyText('')
    setReplyTo(null)
  }

  return (
    <div className="min-h-screen bg-cream flex flex-col">
      {/* Header like WhatsApp */}
      <div className="bg-paper px-4 pt-4 pb-3 rounded-b-[2rem] flex items-center gap-3 sticky top-0 z-10">
        <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm" style={{ backgroundColor: TERRACOTTA }}>
          🏗️
        </div>
        <div className="flex-1">
          <p className="text-sm font-semibold text-ink">Lakeview Heights</p>
          <p className="text-xs text-muted">Tower B · 60% complete</p>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-green-400" />
          <span className="text-xs text-green-600 font-medium">Live</span>
        </div>
      </div>

      {/* Thread messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {/* Date divider */}
        <div className="text-center">
          <span className="text-xs text-muted bg-white/80 px-3 py-1 rounded-full">Today</span>
        </div>

        {messages.map((msg) => {
          const isOwner = msg.sender === 'owner'
          const isSystem = msg.sender === 'system'
          const icon = CARD_ICONS[msg.type] || '📢'

          if (isSystem) {
            return (
              <div key={msg.id} className="flex justify-center">
                <div className="bg-gray-100 text-gray-500 text-xs px-3 py-1.5 rounded-full">
                  {msg.text}
                </div>
              </div>
            )
          }

          return (
            <div key={msg.id} className={`flex ${isOwner ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] rounded-2xl p-4 shadow-sm ${
                isOwner ? 'rounded-br-md' : 'rounded-bl-md'
              }`} style={{ backgroundColor: isOwner ? TERRACOTTA : '#fff' }}>
                {/* Sender name + time */}
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-xs">{icon}</span>
                  <span className={`text-xs font-medium ${isOwner ? 'text-white/80' : 'text-terracotta'}`}>
                    {msg.senderName}
                  </span>
                  <span className={`text-[10px] ${isOwner ? 'text-white/50' : 'text-muted'}`}>
                    {msg.time}
                  </span>
                </div>

                {/* Card content */}
                <div className={`rounded-xl p-3 ${isOwner ? 'bg-white/10' : 'bg-cream'}`}>
                  <p className={`text-sm font-medium ${isOwner ? 'text-white' : 'text-ink'}`}>
                    {msg.title}
                  </p>
                  {msg.body && (
                    <p className={`text-xs mt-1 ${isOwner ? 'text-white/80' : 'text-muted'}`}>
                      {msg.body}
                    </p>
                  )}
                  {msg.detail && (
                    <p className={`text-xs mt-1 ${isOwner ? 'text-white/70' : 'text-ink/70'}`}>
                      {msg.detail}
                    </p>
                  )}

                  {/* Progress bar for reports */}
                  {msg.progressPercent != null && (
                    <div className="mt-2">
                      <div className="flex justify-between text-xs mb-1">
                        <span className={isOwner ? 'text-white/70' : 'text-muted'}>Progress</span>
                        <span className={`font-medium ${isOwner ? 'text-white' : 'text-ink'}`}>{msg.progressPercent}%</span>
                      </div>
                      <div className="h-1.5 bg-black/10 rounded-full overflow-hidden">
                        <div className="h-full bg-white rounded-full" style={{ width: `${msg.progressPercent}%` }} />
                      </div>
                    </div>
                  )}

                  {/* Bill totals */}
                  {msg.billTotal && (
                    <div className={`mt-2 pt-2 border-t ${isOwner ? 'border-white/20' : 'border-gray-200'}`}>
                      <div className="flex justify-between text-xs">
                        <span className={isOwner ? 'text-white/70' : 'text-muted'}>Total</span>
                        <span className={`font-medium ${isOwner ? 'text-white' : 'text-ink'}`}>₹{msg.billTotal.toLocaleString()}</span>
                      </div>
                    </div>
                  )}

                  {/* Shortage warning */}
                  {msg.shortage > 0 && (
                    <div className="mt-2 bg-red-500/20 rounded-lg p-2">
                      <p className="text-xs text-red-100 font-medium">⚠️ {msg.shortage} bags short!</p>
                    </div>
                  )}

                  {/* Action buttons */}
                  {msg.actions && (
                    <div className="mt-3 flex gap-2">
                      {msg.actions.approve && (
                        <button onClick={() => onApprove?.(msg.id)}
                          className="flex-1 py-2 rounded-lg bg-white text-terracotta text-xs font-medium">
                          ✓ Approve
                        </button>
                      )}
                      {msg.actions.reject && (
                        <button onClick={() => onReject?.(msg.id)}
                          className="flex-1 py-2 rounded-lg bg-white/20 text-white text-xs font-medium">
                          ✗ Reject
                        </button>
                      )}
                      {msg.actions.viewPO && (
                        <button onClick={() => {}}
                          className="flex-1 py-2 rounded-lg bg-white/20 text-white text-xs font-medium">
                          View PO
                        </button>
                      )}
                      {msg.actions.pay && (
                        <button onClick={() => onApprove?.(msg.id)}
                          className="flex-1 py-2 rounded-lg bg-white text-terracotta text-xs font-medium">
                          Pay ₹{msg.payAmount}
                        </button>
                      )}
                    </div>
                  )}
                </div>

                {/* Reply thread */}
                {msg.replies?.length > 0 && (
                  <div className="mt-2 space-y-1.5 pl-3 border-l-2 border-white/20">
                    {msg.replies.map((reply, i) => (
                      <div key={i} className={`text-xs ${isOwner ? 'text-white/70' : 'text-muted'}`}>
                        <span className="font-medium">{reply.from}:</span> {reply.text}
                      </div>
                    ))}
                  </div>
                )}

                {/* Quick reply */}
                {msg.allowReply && !msg.replied && (
                  <div className="mt-2 pt-2 border-t border-white/10">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Quick reply..."
                        value={replyTo === msg.id ? replyText : ''}
                        onChange={e => { setReplyTo(msg.id); setReplyText(e.target.value) }}
                        onKeyDown={e => e.key === 'Enter' && handleReply(msg.id)}
                        className={`flex-1 text-xs px-3 py-2 rounded-lg border-0 ${isOwner ? 'bg-white/10 text-white placeholder:text-white/40' : 'bg-white text-ink placeholder:text-gray-400'}`}
                      />
                      <button onClick={() => handleReply(msg.id)}
                        className="px-3 py-1.5 rounded-lg bg-white text-terracotta text-xs font-medium">
                        Send
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* Input bar like WhatsApp */}
      <div className="bg-paper px-3 py-3 rounded-t-[2rem] border-t border-gray-100">
        <div className="flex items-center gap-2">
          <button className="w-10 h-10 rounded-full bg-cream flex items-center justify-center text-lg flex-shrink-0">➕</button>
          <input
            type="text"
            placeholder="Message Lakeview Heights..."
            value={replyText}
            onChange={e => setReplyText(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && replyTo && handleReply(replyTo)}
            className="flex-1 bg-white rounded-full px-4 py-2.5 text-sm text-ink placeholder:text-gray-400 border-0"
          />
          <button className="w-10 h-10 rounded-full bg-cream flex items-center justify-center text-lg flex-shrink-0">🎤</button>
          <button className="w-10 h-10 rounded-full flex items-center justify-center text-white text-lg flex-shrink-0" style={{ backgroundColor: TERRACOTTA }}>
            ➤
          </button>
        </div>
      </div>
    </div>
  )
}
