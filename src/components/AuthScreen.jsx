import { useState } from 'react'
import {
  signInEmail, signUpEmail, signInPhone, verifyPhoneOtp, signOut, loadLocalAuth,
} from '../lib/supabase'

const TERRACOTTA = '#C85A3E'
const WHATSAPP_GREEN = '#25D366'

export default function AuthScreen({ onSignedIn, onBack }) {
  const [mode, setMode] = useState('signin') // 'signin' | 'signup'
  const [tab, setTab] = useState('email')     // 'email' | 'phone'
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [otp, setOtp] = useState('')
  const [otpSent, setOtpSent] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  const localAuth = loadLocalAuth()

  const run = async (fn) => {
    setBusy(true)
    setError('')
    setNotice('')
    try {
      await fn()
    } catch (e) {
      setError(e.message || 'Something went wrong')
    } finally {
      setBusy(false)
    }
  }

  const handleEmailSubmit = () => {
    const payload = mode === 'signin'
      ? run(async () => {
          await signInEmail(email.trim(), password)
          onSignedIn()
        })
      : run(async () => {
          const res = await signUpEmail(email.trim(), password, name)
          if (res.needsConfirm) setNotice('Account created. Check your email to confirm, then sign in.')
          else onSignedIn()
        })
    void payload
  }

  const handleSendOtp = () => {
    const p = `+${phone}`
    run(async () => {
      await signInPhone(p)
      setOtpSent(true)
      setNotice('OTP sent to ' + p)
    })
  }

  const handleVerifyOtp = () => {
    const p = `+${phone}`
    run(async () => {
      await verifyPhoneOtp(p, otp.trim())
      onSignedIn()
    })
  }

  return (
    <div className="min-h-screen bg-cream flex flex-col">
      <div className="bg-paper px-5 pt-12 pb-8 rounded-b-[2.5rem] text-center relative">
        {onBack && (
          <button onClick={onBack} aria-label="Back"
            className="absolute left-4 top-4 w-9 h-9 flex items-center justify-center rounded-full bg-cream text-ink text-lg active:scale-95 transition-transform">
            ←
          </button>
        )}
        <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-3" style={{ backgroundColor: TERRACOTTA }}>
          <span className="text-white font-bold text-2xl">क</span>
        </div>
        <h1 className="text-xl font-bold text-ink">
          {mode === 'signin' ? 'Welcome back' : 'Create your account'}
        </h1>
        <p className="text-xs text-muted mt-1">Sign in to manage your construction sites</p>
      </div>

      <div className="px-5 pt-6 flex-1">
        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          {['email', 'phone'].map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`flex-1 py-2.5 rounded-xl text-xs font-medium transition-all ${tab === t ? 'bg-white shadow-sm text-ink border-2' : 'border-2 border-transparent text-muted'}`}
              style={tab === t ? { borderColor: TERRACOTTA } : {}}>
              {t === 'email' ? 'Email' : 'Phone (WhatsApp)'}
            </button>
          ))}
        </div>

        {tab === 'email' ? (
          <div className="space-y-4">
            {mode === 'signup' && (
              <input type="text" value={name} onChange={e => setName(e.target.value)}
                placeholder="Your name" className="w-full bg-white rounded-2xl px-4 py-3.5 text-sm text-ink shadow-sm" />
            )}
            <input type="email" value={email} onChange={e => setEmail(e.target.value)}
              placeholder="you@example.com" className="w-full bg-white rounded-2xl px-4 py-3.5 text-sm text-ink shadow-sm" />
            <input type="password" value={password} onChange={e => setPassword(e.target.value)}
              placeholder="Password" className="w-full bg-white rounded-2xl px-4 py-3.5 text-sm text-ink shadow-sm" />

            <button onClick={handleEmailSubmit} disabled={busy || !email || !password}
              className="w-full py-4 rounded-2xl text-white text-sm font-semibold active:scale-[0.98] transition-transform disabled:opacity-40"
              style={{ backgroundColor: TERRACOTTA }}>
              {busy ? 'Please wait…' : mode === 'signin' ? 'Sign in' : 'Create account'}
            </button>

            <button onClick={() => setMode(m => m === 'signin' ? 'signup' : 'signin')}
              className="w-full py-2 text-xs text-muted">
              {mode === 'signin' ? "No account? Create one" : "Already have one? Sign in"}
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex gap-2">
              <span className="flex-1 bg-white rounded-2xl px-4 py-3.5 text-sm text-ink shadow-sm">+91</span>
              <input type="tel" value={phone} onChange={e => setPhone(e.target.value.replace(/\D/g, ''))}
                placeholder="10-digit mobile" className="flex-1 bg-white rounded-2xl px-4 py-3.5 text-sm text-ink shadow-sm" />
            </div>

            {!otpSent ? (
              <button onClick={handleSendOtp} disabled={busy || phone.length < 10}
                className="w-full py-4 rounded-2xl text-white text-sm font-semibold active:scale-[0.98] transition-transform disabled:opacity-40"
                style={{ backgroundColor: WHATSAPP_GREEN }}>
                {busy ? 'Sending…' : 'Send OTP on WhatsApp'}
              </button>
            ) : (
              <>
                <input type="text" value={otp} onChange={e => setOtp(e.target.value)}
                  placeholder="Enter the 6-digit code" className="w-full bg-white rounded-2xl px-4 py-3.5 text-sm text-ink shadow-sm tracking-widest" />
                <button onClick={handleVerifyOtp} disabled={busy || otp.trim().length < 4}
                  className="w-full py-4 rounded-2xl text-white text-sm font-semibold active:scale-[0.98] transition-transform disabled:opacity-40"
                  style={{ backgroundColor: WHATSAPP_GREEN }}>
                  {busy ? 'Verifying…' : 'Verify & continue'}
                </button>
              </>
            )}
          </div>
        )}

        {notice && <p className="text-xs text-green-600 mt-4">{notice}</p>}
        {error && <p className="text-xs text-red-500 mt-4">{error}</p>}

        {/* Demo + sign-out footer */}
        <div className="mt-8 space-y-3">
          {localAuth && (
            <button onClick={async () => { await signOut(); onSignedIn() }}
              className="w-full py-3 rounded-2xl bg-white text-xs font-medium text-muted shadow-sm">
              Signed in as {localAuth.email || localAuth.phone} — tap to switch account
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
