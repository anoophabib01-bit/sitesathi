import { useState, useRef, useEffect } from 'react'

export default function EmergencyButton({ userRole, userName, siteName, location }) {
  const [active, setActive] = useState(false)
  const [sent, setSent] = useState(false)
  const [step, setStep] = useState(0) // 0=idle, 1=confirming, 2=sending, 3=sent
  const timerRef = useRef(null)

  const LABELS = {
    en: { title: 'Emergency', confirm: 'Are you sure?', sending: 'Sending...', sent: 'Alert sent!', tap: 'Tap for emergency' },
    hi: { title: 'आपातकाल', confirm: 'क्या आप सुनिश्चित हैं?', sending: 'भेज रहे हैं...', sent: 'सूचना भेज दी गई!', tap: 'आपातकाल के लिए टैप करें' },
    kn: { title: 'ಅತ್ಯಾಕ್ಷರಿಕೆ', confirm: 'ನಿಮ್ಮು ಖಚಿತವಾಗಿರುವಿರಾ?', sending: 'ಕಳುಹಿಸುತ್ತಿದೆ...', sent: 'ಎಚ್ಚರಿಕೆ ಕಳುಹಿಸಲಾಗಿದೆ!', tap: 'ಅತ್ಯಾಕ್ಷರಿಕೆಗಾಗಿ ಟ್ಯಾಪ್ ಮಾಡಿ' },
    ta: { title: 'அவசரநிலை', confirm: 'நீங்கள் உறுதி உள்ளீர்களா?', sending: 'அனுப்புகிறது...', sent: 'எச்சரிக்கை அனுப்பப்பட்டது!', tap: 'அவசரநிலைக்கு தட்டவும்' },
    te: { title: 'అత్యవసరం', confirm: 'మీరు నిర్ధారించుకున్నారా?', sending: 'పంపుతున్నాం...', sent: 'హెచ్చరిక పంపించబడింది!', tap: 'అత్యవసరానికి ట్యాప్ చేయండి' },
  }

  const [lang, setLang] = useState(() => localStorage.getItem('sitesathi-lang') || 'en')
  const L = LABELS[lang] || LABELS.en

  const handlePress = () => {
    if (step === 0) {
      setStep(1)
      timerRef.current = setTimeout(() => setStep(0), 3000)
    }
  }

  const handleRelease = () => {
    if (step === 1) {
      clearTimeout(timerRef.current)
      setStep(2)
      setTimeout(() => {
        setStep(3)
        setSent(true)
        setTimeout(() => { setStep(0); setSent(false) }, 3000)
      }, 1000)
    }
  }

  useEffect(() => () => clearTimeout(timerRef.current), [])

  const getButtonContent = () => {
    if (step === 1) return { text: L.confirm, subtext: 'Release to send', bg: 'bg-red-500', pulse: true }
    if (step === 2) return { text: L.sending, subtext: '', bg: 'bg-orange-500', pulse: true }
    if (step === 3) return { text: L.sent, subtext: '', bg: 'bg-green-500', pulse: false }
    return { text: L.tap, subtext: '', bg: 'bg-red-500 hover:bg-red-600', pulse: false }
  }
  const btn = getButtonContent()

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
      {step === 1 && (
        <div className="bg-ink text-white text-xs px-3 py-2 rounded-xl shadow-lg animate-pulse">
          {btn.text} <span className="text-red-300">{btn.subtext}</span>
        </div>
      )}
      {step === 3 && (
        <div className="bg-green-500 text-white text-xs px-3 py-2 rounded-xl shadow-lg">
          ✓ {btn.text}
        </div>
      )}
      <button
        onMouseDown={handlePress}
        onMouseUp={handleRelease}
        onTouchStart={handlePress}
        onTouchEnd={handleRelease}
        className={`w-16 h-16 rounded-full ${btn.bg} text-white shadow-2xl flex flex-col items-center justify-center transition-all active:scale-90 ${btn.pulse ? 'animate-pulse' : ''}`}>
        <span className="text-2xl">🚨</span>
        <span className="text-[10px] font-medium leading-tight mt-0.5">EMERGENCY</span>
      </button>
    </div>
  )
}
