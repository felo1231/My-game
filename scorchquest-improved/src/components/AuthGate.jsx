import { useEffect, useRef, useState } from 'react'
import { continueAsGuest, continueWithGoogle } from '../lib/session'

function parseJwt(token) {
  try {
    const payload = token.split('.')[1]
    const json = atob(payload.replace(/-/g, '+').replace(/_/g, '/'))
    return JSON.parse(json)
  } catch {
    return null
  }
}

export default function AuthGate({ onDone }) {
  const [guestName, setGuestName] = useState('Guest')
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const [online, setOnline] = useState(typeof navigator !== 'undefined' ? navigator.onLine : true)
  const [googleReady, setGoogleReady] = useState(false)
  const btnRef = useRef(null)
  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID || ''

  useEffect(() => {
    const up = () => setOnline(true)
    const down = () => setOnline(false)
    window.addEventListener('online', up)
    window.addEventListener('offline', down)
    return () => {
      window.removeEventListener('online', up)
      window.removeEventListener('offline', down)
    }
  }, [])

  useEffect(() => {
    if (!clientId || !online) return
    let cancelled = false

    const mount = () => {
      if (cancelled || !window.google?.accounts?.id || !btnRef.current) return
      try {
        window.google.accounts.id.initialize({
          client_id: clientId,
          callback: (res) => {
            const profile = parseJwt(res.credential)
            if (!profile) {
              setErr('Could not read Google profile.')
              return
            }
            const session = continueWithGoogle({
              name: profile.name || profile.given_name || profile.email,
              email: profile.email,
              picture: profile.picture,
              sub: profile.sub,
            })
            onDone(session)
          },
          auto_select: false,
          cancel_on_tap_outside: true,
        })
        btnRef.current.innerHTML = ''
        window.google.accounts.id.renderButton(btnRef.current, {
          theme: 'outline',
          size: 'large',
          shape: 'pill',
          text: 'continue_with',
          width: 280,
        })
        setGoogleReady(true)
      } catch (e) {
        setErr('Google sign-in failed to load.')
      }
    }

    if (window.google?.accounts?.id) {
      mount()
      return () => {
        cancelled = true
      }
    }

    const s = document.createElement('script')
    s.src = 'https://accounts.google.com/gsi/client'
    s.async = true
    s.onload = mount
    s.onerror = () => setErr('Could not reach Google. Play as guest offline.')
    document.head.appendChild(s)
    return () => {
      cancelled = true
    }
  }, [clientId, online, onDone])

  const guest = () => {
    setBusy(true)
    const session = continueAsGuest(guestName)
    onDone(session)
  }

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4" style={{ background: 'rgba(10,6,4,0.92)' }}>
      <div className="scorch-panel rise-in w-full max-w-md rounded-3xl p-6">
        <div className="text-center">
          <div className="text-[10px] uppercase tracking-[0.28em] text-primary/70">Scorchquest</div>
          <div className="mt-1 font-display text-4xl tracking-wider text-secondary">LAST DAYS OF HEAT</div>
          <div className="mt-2 text-[12px] leading-snug text-secondary/55">
            Sign in with Google or enter the wastes as a guest. After the first visit the game works offline.
          </div>
        </div>

        <div className="mt-5 space-y-3">
          {clientId && online ? (
            <div className="flex flex-col items-center gap-2">
              <div ref={btnRef} className="min-h-[44px]" />
              {!googleReady && (
                <div className="text-[10px] uppercase tracking-[0.16em] text-secondary/40">Loading Google…</div>
              )}
            </div>
          ) : (
            <div className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-center text-[11px] text-secondary/50">
              {online
                ? 'Google sign-in is optional. Add VITE_GOOGLE_CLIENT_ID to enable it, or continue as guest.'
                : 'You are offline — guest play still works with full game features.'}
            </div>
          )}

          <div className="relative flex items-center gap-3 py-1">
            <div className="h-px flex-1 bg-white/10" />
            <span className="text-[9px] uppercase tracking-[0.2em] text-secondary/35">or</span>
            <div className="h-px flex-1 bg-white/10" />
          </div>

          <div>
            <div className="mb-1.5 text-[9.5px] uppercase tracking-[0.18em] text-secondary/45">Play as guest</div>
            <input
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              maxLength={18}
              placeholder="Your name"
              className="mb-2 w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2.5 text-[13px] text-secondary placeholder:text-secondary/25 outline-none focus:border-primary/60"
            />
            <button
              onClick={guest}
              disabled={busy}
              className="w-full rounded-xl py-3 font-display text-lg tracking-wider text-black active:scale-[0.98] disabled:opacity-60"
              style={{ background: 'linear-gradient(160deg,#ffb15c,#ff7a1a)' }}
            >
              CONTINUE AS GUEST
            </button>
          </div>

          {err && <div className="text-center text-[11px] text-red-300/90">{err}</div>}

          <div className="text-center text-[10px] text-secondary/35">
            {online ? '● Online' : '○ Offline — local save only'} · Ledger stays on this device
          </div>
        </div>
      </div>
    </div>
  )
}
