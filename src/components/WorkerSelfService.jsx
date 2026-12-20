import { useState, useRef, useEffect } from 'react'

const COMMANDS = {
  balance: {
    keywords: ['balance', 'बैलेंस', 'ಬ್ಯಾಲೆನ್ಸ್', 'பாலன்ஸ்', 'బ్యాలెన్స్', 'पैसा', 'कितना', 'ಹಣ', 'பணம்', 'డబ్బు'],
    response: (worker) => `💰 *Your Balance*\n\nName: ${worker.name}\nTotal earned: ₹${worker.total.toLocaleString()}\nPaid: ₹${worker.paid.toLocaleString()}\nPending: ₹${worker.pending.toLocaleString()}\n\n${worker.pending > 0 ? 'Reply PAY to request payment' : 'You are fully paid!'}`,
  },
  payment: {
    keywords: ['pay', 'पेमेंट', 'ಪೇಮೆಂಟ್', 'பேமெண்ட்', 'పేమెంట్', 'मांगता', 'ಬೇಕು', 'வேண்டும்', 'కోరుకుంటున్నాను'],
    response: (worker) => `✅ *Payment Requested*\n\nAmount: ₹${worker.pending.toLocaleString()}\n\nYour request has been sent to the owner. You will receive payment within 2-3 working days.\n\nWorker ID: ${worker.id}`,
  },
  attendance: {
    keywords: ['attendance', 'उपस्थिति', 'ಹಾಜರಿ', 'வருகை', 'హాజరీ', 'आज', 'इन्चे'],
    response: (worker) => `📋 *Attendance*\n\nWorker: ${worker.name}\nType: ${worker.type}\n\nYour attendance is tracked by the site supervisor. If you have any issues, please contact your supervisor directly.`,
  },
  help: {
    keywords: ['help', 'मदद', 'ಸಹಾಯ', 'உதவி', 'సహాయం', 'how', 'कैसे'],
    response: () => `🤖 *SiteSathi Worker Commands*\n\n• BALANCE — Check your payment balance\n• PAY — Request payment\n• ATTENDANCE — Check attendance status\n• HELP — Show this message\n\nYou can also send voice notes with these commands.`,
  },
}

export default function WorkerSelfService({ worker, onCommand }) {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'system',
      text: `Welcome to SiteSathi! Text BALANCE to check your payment status.`,
      time: 'Now',
    },
  ])
  const [input, setInput] = useState('')
  const [processing, setProcessing] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const processCommand = (text) => {
    const lower = text.toLowerCase().trim()
    setProcessing(true)

    // Simulate processing delay
    setTimeout(() => {
      let matched = null
      let responseText = null

      // Check each command
      for (const [cmdKey, cmd] of Object.entries(COMMANDS)) {
        if (cmd.keywords.some(kw => lower.includes(kw))) {
          matched = cmdKey
          responseText = cmd.response(worker)
          break
        }
      }

      // Default response
      if (!matched) {
        responseText = `I didn't understand that. Type HELP to see available commands.\n\nYou can say:\n• "मेरा बैलेंस कितना है?"\n• "पेमेंट मांगता हूं"\n• "help"`
      }

      const newMsg = {
        id: Date.now(),
        type: 'worker',
        text: text,
        time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
      }

      const botMsg = {
        id: Date.now() + 1,
        type: 'bot',
        text: responseText,
        time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
      }

      setMessages(m => [...m, newMsg, botMsg])
      setProcessing(false)

      // Trigger callback
      if (matched && onCommand) {
        onCommand(matched, worker)
      }
    }, 500)
  }

  const handleSend = () => {
    if (!input.trim()) return
    processCommand(input.trim())
    setInput('')
  }

  return (
    <div className="min-h-screen bg-cream flex flex-col">
      {/* Header */}
      <div className="bg-paper px-5 pt-6 pb-4 rounded-b-[2rem] flex items-center gap-3">
        <button onClick={() => {}} className="w-8 h-8 flex items-center justify-center rounded-full bg-cream"><span>←</span></button>
        <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center text-white font-bold text-sm">
          {worker.name[0]}
        </div>
        <div className="flex-1">
          <p className="text-sm font-semibold text-ink">SiteSathi Bot</p>
          <p className="text-xs text-muted">Worker self-service</p>
        </div>
        <span className="w-2 h-2 rounded-full bg-green-400" />
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {messages.map(msg => (
          <div key={msg.id} className={`flex ${msg.type === 'worker' ? 'justify-end' : msg.type === 'system' ? 'justify-center' : 'justify-start'}`}>
            {msg.type === 'system' ? (
              <div className="bg-gray-100 text-gray-500 text-xs px-3 py-1.5 rounded-full max-w-[90%] text-center">
                {msg.text}
              </div>
            ) : (
              <div className={`max-w-[80%] rounded-2xl p-3 shadow-sm ${
                msg.type === 'worker'
                  ? 'bg-terracotta text-white rounded-br-md'
                  : 'bg-white rounded-bl-md'
              }`}>
                <p className={`text-sm ${msg.type === 'worker' ? 'text-white' : 'text-ink'}`}>
                  {msg.text.split('\n').map((line, i) => (
                    <span key={i}>
                      {line.startsWith('•') || line.startsWith('✅') || line.startsWith('💰') || line.startsWith('📋') || line.startsWith('🤖')
                        ? <span className="block mt-1 first:mt-0">{line}</span>
                        : line}
                      {i < msg.text.split('\n').length - 1 && <br />}
                    </span>
                  ))}
                </p>
                <p className={`text-[10px] mt-1 ${msg.type === 'worker' ? 'text-white/50' : 'text-muted'}`}>
                  {msg.time}
                </p>
              </div>
            )}
          </div>
        ))}
        {processing && (
          <div className="flex justify-start">
            <div className="bg-white rounded-2xl rounded-bl-md p-3 shadow-sm">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick commands */}
      <div className="px-4 pb-2">
        <div className="flex gap-2 overflow-x-auto">
          {[
            { label: '💰 Balance', cmd: 'balance' },
            { label: '💳 Pay', cmd: 'pay' },
            { label: '📋 Attendance', cmd: 'attendance' },
            { label: '❓ Help', cmd: 'help' },
          ].map(qc => (
            <button key={qc.cmd} onClick={() => processCommand(qc.cmd)}
              className="flex-shrink-0 px-3 py-1.5 bg-white border border-gray-200 rounded-full text-xs font-medium text-ink hover:bg-cream transition-colors">
              {qc.label}
            </button>
          ))}
        </div>
      </div>

      {/* Input */}
      <div className="bg-paper px-3 py-3 rounded-t-[2rem] border-t border-gray-100">
        <div className="flex items-center gap-2">
          <input
            type="text"
            placeholder="Type a command or ask in any language..."
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSend()}
            className="flex-1 bg-white rounded-full px-4 py-2.5 text-sm text-ink placeholder:text-gray-400 border-0"
            disabled={processing}
          />
          <button onClick={handleSend} disabled={processing || !input.trim()}
            className="w-10 h-10 rounded-full flex items-center justify-center text-white text-lg flex-shrink-0 disabled:opacity-50"
            style={{ backgroundColor: TERRACOTTA }}>
            ➤
          </button>
        </div>
      </div>
    </div>
  )
}
