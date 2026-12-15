import { useState } from 'react'
import { createPortal } from 'react-dom'
import { leaveCache, readName, saveName, saveRun } from '../lib/ledger'

export default function DeathPanel({ final, onRestart, onBoard, revivesUsed = 0, onRevive }) {
  const [name, setName] = useState(() => readName())
  const [sent, setSent] = useState(false)
  const [cacheState, setCacheState] = useState('idle')

  if (!final) return null
  const host = typeof document !== 'undefined' ? document.getElementById('app-shell') || document.body : null
  if (!host) return null

  const submit = () => {
    if (sent) return
    const nm = name.trim().slice(0, 18) || 'Nameless'
    saveName(nm)
    saveRun({
      name: nm,
      score: final.score,
      hero: final.hero,
      day: final.day,
      seconds: final.seconds,
      zones: final.zones,
      gathered: final.gathered || 0,
      resources: final.resourceTotal || 0,
      resourceTotal: final.resourceTotal || 0,
      resGained: final.resGained || {},
      objectives: final.objectives || 0,
    })
    setSent(true)
  }

  const dropCache = () => {
    if (cacheState !== 'idle') return
    const loot = {}
    for (const [k, v] of Object.entries(final.leftover || {})) {
      const n = Math.min(3, Math.max(0, Math.round(Number(v) || 0)))
      if (n > 0) loot[k] = n
    }
    if (!Object.keys(loot).length) loot.water = 1
    leaveCache({
      hero: final.hero,
      name: name.trim().slice(0, 18) || 'A survivor',
      x: final.x,
      y: final.y,
      day: final.day,
      loot,
    })
    setCacheState('done')
  }

  const stats = [
    ['Survived', `${Math.floor(final.seconds / 60)}m ${final.seconds % 60}s`],
    ['Days', final.day],
    ['Zones', `${final.zones}/6`],
    ['Scavenged', final.gathered],
    ['Resources', final.resourceTotal ?? 0],
    ['Crates', final.drops ?? 0],
  ]

  const shareRun = async () => {
    const text = `Last Days of Heat — ${final.score} pts · Day ${final.day} · ${final.cause}\nPlay: https://gaming-felo.vercel.app/`
    try {
      if (navigator.share) {
        await navigator.share({ title: 'ScorchQuest', text })
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(text)
        alert('Copied run to clipboard')
      }
    } catch (_) {}
  }

  const freeLeft = revivesUsed < 1

  return createPortal(
    <div
      className="fixed inset-0 z-40 flex items-end justify-center md:items-center"
      style={{ height: 'var(--visual-height, 100dvh)' }}
    >
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
      <div
        className="relative w-full overflow-y-auto rounded-t-3xl scorch-panel p-5 pb-[calc(env(safe-area-inset-bottom,0px)+1.2rem)] rise-in md:max-w-lg md:rounded-3xl md:pb-5"
        style={{ maxHeight: 'calc(var(--visual-height, 100dvh) - 2rem)' }}
      >
        <div className="text-center">
          <div className="text-[10px] uppercase tracking-[0.3em] text-primary/70">Run ended</div>
          <div className="mt-0.5 font-display text-4xl tracking-wider text-secondary">{final.cause}</div>
          <div className="mt-1 text-[11px] text-secondary/50">
            {final.hero} · {final.heroRole} · {final.zone}
          </div>
        </div>

        <div className="my-4 flex items-center justify-center gap-2">
          <span className="font-display text-5xl leading-none text-primary">{final.score}</span>
          <span className="mt-3 text-[9px] uppercase tracking-[0.2em] text-secondary/40">pts</span>
        </div>

        <div className="mb-3 flex flex-wrap items-center justify-center gap-2 text-[9px] uppercase tracking-[0.16em]">
          <span className="rounded-full px-2.5 py-1" style={{ color: final.rank?.color, background: 'rgba(255,255,255,0.06)' }}>
            {final.rank?.name || 'Greenhorn'}
          </span>
          <span className="rounded-full bg-white/5 px-2.5 py-1 text-secondary/55">
            Objectives {final.objectives ?? 0}/{final.objTotal ?? 10}
          </span>
          {final.newBest ? (
            <span className="rounded-full bg-primary/20 px-2.5 py-1 text-primary">New best</span>
          ) : (
            <span className="rounded-full bg-white/5 px-2.5 py-1 text-secondary/55">Best {final.best ?? 0}</span>
          )}
        </div>

        {freeLeft ? (
          <button
            onClick={onRevive}
            className="mb-4 w-full rounded-2xl border border-primary/40 bg-primary/10 px-3 py-3 text-left active:scale-[0.99]"
          >
            <div className="flex items-center justify-between">
              <span className="font-display tracking-wider text-primary">HEAT MIRAGE</span>
              <span>☀️</span>
            </div>
            <div className="mt-0.5 text-[11px] leading-snug text-secondary/55">
              One free second wind. The heat gives you back a little life — then it is gone.
            </div>
          </button>
        ) : (
          <div className="mb-4 rounded-2xl border border-white/10 px-3 py-2 text-[11px] text-secondary/40">
            The mirage already spent itself this run.
          </div>
        )}

        <div className="mb-4 grid grid-cols-5 gap-1.5">
          {stats.map(([k, v]) => (
            <div key={k} className="rounded-lg border border-white/10 bg-white/[0.03] px-1 py-1.5 text-center">
              <div className="font-display text-base leading-tight text-secondary">{v}</div>
              <div className="mt-0.5 text-[7.5px] uppercase tracking-[0.1em] text-secondary/40">{k}</div>
            </div>
          ))}
        </div>

        <div className="mb-3">
          <button
            onClick={dropCache}
            disabled={cacheState !== 'idle'}
            className={`w-full rounded-xl border px-3 py-2.5 text-left transition active:scale-[0.99] ${
              cacheState === 'done'
                ? 'border-emerald-400/35 bg-emerald-400/10'
                : 'border-primary/25 bg-white/[0.03] hover:bg-white/[0.07]'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-display text-[13px] tracking-wide text-secondary">
                {cacheState === 'done' ? 'CACHE LEFT ✓' : 'LEAVE A CACHE HERE'}
              </span>
              <span className="text-base">📦</span>
            </div>
            <div className="mt-0.5 text-[10px] leading-snug text-secondary/45">
              {cacheState === 'done'
                ? 'Your next run can stumble on what you left behind.'
                : 'Drop leftover supplies where you fell. They wait for the next survivor — even you.'}
            </div>
          </button>
        </div>

        {!sent ? (
          <div className="mb-3">
            <div className="mb-1.5 text-[9.5px] uppercase tracking-[0.18em] text-secondary/45">
              Record this run on the survivor ledger
            </div>
            <div className="flex gap-2">
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                maxLength={18}
                className="min-w-0 flex-1 rounded-xl border border-white/15 bg-black/40 px-3 py-2.5 text-[13px] text-secondary placeholder:text-secondary/25 outline-none focus:border-primary/60"
              />
              <button
                onClick={submit}
                className="rounded-xl px-4 font-display tracking-wider text-black"
                style={{ background: 'linear-gradient(160deg,#ffb15c,#ff7a1a)' }}
              >
                SUBMIT
              </button>
            </div>
          </div>
        ) : (
          <div className="mb-3 rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-3 py-2 text-center text-[11px] text-emerald-200">
            Logged. Your run is on the ledger.
          </div>
        )}

        <div className="mb-2 flex gap-2">
          <button
            onClick={shareRun}
            className="flex-1 rounded-xl border border-white/15 py-2.5 font-display tracking-wider text-secondary/80 active:scale-[0.98]"
          >
            📤 SHARE
          </button>
        </div>
        <div className="flex gap-2">
          <button
            onClick={onBoard}
            className="flex-1 rounded-xl border border-white/15 py-3 font-display tracking-wider text-secondary/80 active:scale-[0.98]"
          >
            LEDGER
          </button>
          <button
            onClick={onRestart}
            className="flex-[1.4] rounded-xl py-3 font-display text-lg tracking-wider text-black active:scale-[0.98]"
            style={{ background: 'linear-gradient(160deg,#ffb15c,#ff7a1a)' }}
          >
            SURVIVE AGAIN
          </button>
        </div>
      </div>
    </div>,
    host,
  )
}
