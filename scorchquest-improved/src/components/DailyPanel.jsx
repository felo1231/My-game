import { useState } from 'react'
import { createPortal } from 'react-dom'
import {
  getDailyStatus,
  claimDaily,
  getDailyChallenge,
  getChallengeProgress,
  claimChallengeReward,
} from '../lib/daily'
import { addCoins, addEP, addGifts } from '../lib/economy'

/**
 * Daily streak + challenge panel.
 * Call from menu: setPanel('daily')
 */
export default function DailyPanel({ onClose, onClaimed }) {
  const [status, setStatus] = useState(() => getDailyStatus())
  const [challenge, setChallenge] = useState(() => getDailyChallenge())
  const [chProg, setChProg] = useState(() => getChallengeProgress())
  const [toast, setToast] = useState('')
  const [busy, setBusy] = useState(false)

  const host = typeof document !== 'undefined' ? document.getElementById('app-shell') || document.body : null
  if (!host) return null

  const reward = status.reward

  const doClaim = () => {
    if (busy || !status.canClaim) return
    setBusy(true)
    const res = claimDaily()
    if (!res.ok) {
      setToast('تم الاستلام بالفعل اليوم')
      setBusy(false)
      return
    }
    addCoins(res.reward.coins)
    addEP(res.reward.ep)
    if (res.reward.gift) addGifts(1)
    setStatus(getDailyStatus())
    setToast(`+${res.reward.coins} 🪙  +${res.reward.ep} 🎟️  · سلسلة ${res.streak} يوم`)
    onClaimed?.(res)
    setBusy(false)
  }

  const doChallengeClaim = () => {
    if (busy) return
    setBusy(true)
    const res = claimChallengeReward()
    if (!res.ok) {
      setToast('التحدي لسه مش مكتمل أو تم أخذه')
      setBusy(false)
      return
    }
    addCoins(res.reward.coins)
    addEP(res.reward.ep)
    setChProg(getChallengeProgress())
    setToast(`تحدي اليوم ✓  +${res.reward.coins} 🪙  +${res.reward.ep} 🎟️`)
    onClaimed?.(res)
    setBusy(false)
  }


  return createPortal(
    <div
      className="fixed inset-0 z-40 flex items-end justify-center md:items-center"
      style={{ height: 'var(--visual-height, 100dvh)' }}
    >
      <div className="absolute inset-0 bg-black/75 backdrop-blur-sm" onClick={onClose} />
      <div
        className="relative w-full overflow-y-auto rounded-t-3xl scorch-panel p-5 pb-[calc(env(safe-area-inset-bottom,0px)+1.2rem)] rise-in md:max-w-md md:rounded-3xl"
        style={{ maxHeight: 'calc(var(--visual-height, 100dvh) - 2rem)' }}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-[10px] uppercase tracking-[0.28em] text-primary/70">Daily Ritual</div>
            <div className="mt-0.5 font-display text-3xl tracking-wider text-secondary">مكافأة اليوم</div>
          </div>
          <button
            onClick={onClose}
            className="scorch-chip h-9 w-9 rounded-full text-secondary/70 active:scale-95"
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        {/* Streak bar */}
        <div className="mt-4 rounded-2xl border border-white/10 bg-white/[0.03] p-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] uppercase tracking-[0.16em] text-secondary/55">سلسلة الأيام</span>
            <span className="font-display text-xl text-primary">{status.streak} 🔥</span>
          </div>
          <div className="mt-2 flex gap-1.5">
            {Array.from({ length: 7 }).map((_, i) => {
              const filled = status.claimedToday
                ? i < ((status.streak - 1) % 7) + 1
                : i < (status.streak - 1) % 7
              return (
                <div
                  key={i}
                  className="h-2 flex-1 rounded-full"
                  style={{
                    background: filled
                      ? 'linear-gradient(90deg,#ffb15c,#ff7a1a)'
                      : 'rgba(255,255,255,0.08)',
                  }}
                />
              )
            })}
          </div>
          <div className="mt-1.5 text-[10px] text-secondary/40">كل 7 أيام متتالية = صندوق هدية 🎁</div>
        </div>

        {/* Claim card */}
        <div className="mt-3 rounded-2xl border border-primary/30 bg-primary/10 p-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="font-display text-lg tracking-wide text-secondary">
                {status.canClaim ? 'جاهز للاستلام' : 'تم الاستلام اليوم ✓'}
              </div>
              <div className="mt-1 flex flex-wrap gap-2 text-[12px]">
                <span className="text-[#FFC94D]">🪙 {reward.coins}</span>
                <span className="text-[#8FF0D8]">🎟️ {reward.ep}</span>
                {reward.water > 0 && <span>💧 +{reward.water} (الجولة الجاية)</span>}
                {reward.food > 0 && <span>🍖 +{reward.food}</span>}
                {reward.gift && <span>🎁 صندوق هدية</span>}
              </div>
            </div>
            <button
              disabled={!status.canClaim || busy}
              onClick={doClaim}
              className="shrink-0 rounded-xl px-4 py-2.5 font-display tracking-wider text-black disabled:opacity-40 active:scale-95"
              style={{ background: 'linear-gradient(160deg,#ffd479,#ff7a1a)' }}
            >
              {status.canClaim ? 'استلم' : 'غداً'}
            </button>
          </div>
        </div>

        {/* Daily challenge */}
        <div className="mt-4">
          <div className="text-[10px] uppercase tracking-[0.22em] text-secondary/45">تحدي اليوم</div>
          <div className="mt-1.5 rounded-2xl border border-white/10 bg-white/[0.03] p-3">
            <div className="flex items-start gap-2">
              <span className="text-2xl leading-none">{challenge.icon}</span>
              <div className="min-w-0 flex-1">
                <div className="font-display text-[15px] tracking-wide text-secondary">{challenge.label}</div>
                <div className="mt-1 flex items-center gap-2 text-[11px] text-secondary/50">
                  <span>
                    {Math.min(chProg.progress || 0, challenge.target)}/{challenge.target}
                  </span>
                  <span className="text-[#FFC94D]">🪙 {challenge.reward.coins}</span>
                  <span className="text-[#8FF0D8]">🎟️ {challenge.reward.ep}</span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-black/40">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${Math.min(100, ((chProg.progress || 0) / challenge.target) * 100)}%`,
                      background: 'linear-gradient(90deg,#8ff0d8,#ffd479)',
                    }}
                  />
                </div>
              </div>
            </div>
            {chProg.completed && !chProg.claimed && (
              <button
                onClick={doChallengeClaim}
                disabled={busy}
                className="mt-3 w-full rounded-xl py-2.5 font-display tracking-wider text-black active:scale-[0.99]"
                style={{ background: 'linear-gradient(160deg,#8ff0d8,#3fb6b0)' }}
              >
                استلم مكافأة التحدي
              </button>
            )}
            {chProg.claimed && (
              <div className="mt-2 text-center text-[11px] text-emerald-300/80">تم استلام مكافأة التحدي ✓</div>
            )}
            {!chProg.completed && (
              <div className="mt-2 text-[10px] text-secondary/40">
                العب جولة بقاء وسجّل التقدم تلقائيًا عند انتهاء الجولة.
              </div>
            )}
          </div>
        </div>

        {toast && (
          <div className="mt-3 rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-3 py-2 text-center text-[12px] text-emerald-200">
            {toast}
          </div>
        )}

        <button
          onClick={onClose}
          className="mt-4 w-full rounded-xl border border-white/15 py-3 font-display tracking-wider text-secondary/80 active:scale-[0.98]"
        >
          إغلاق
        </button>
      </div>
    </div>,
    host,
  )
}
