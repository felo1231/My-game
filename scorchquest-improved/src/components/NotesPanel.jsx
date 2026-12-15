import { createPortal } from 'react-dom'

const NOTES = [
  {
    title: 'The heat never sleeps',
    body: 'Temperature climbs every second. Shade, water, and rest keep you alive longer than raw speed.',
  },
  {
    title: 'Gather everything',
    body: 'Walk over crates and debris to pick them up. Water, food, fabric, metal, wood, and tech all matter.',
  },
  {
    title: 'Craft at the workbench',
    body: 'Open Craft to turn scrap into cooler gear, canteens, and tools. A prepared survivor lasts days longer.',
  },
  {
    title: 'Six zones',
    body: 'Explore the wastes. New zones hold better loot — and harder heat.',
  },
  {
    title: 'Leave a cache',
    body: 'When a run ends you can drop leftover supplies. Next time you may find them again.',
  },
  {
    title: 'Heat Mirage',
    body: 'Once per run you get a free revive. Use it when the next crate is almost in reach.',
  },
  {
    title: 'Long objective chain',
    body: 'Dozens of field tasks queue one after another — scavenge, explore every zone, craft gear, ride storms, and seal a bunker.',
  },
  {
    title: 'Scavenger board',
    body: 'Submit your run to rank on Top Scavengers by total resources hauled, not only by score.',
  },
  {
    title: 'Offline ready',
    body: 'After the first load, the game works without internet. Guest play and your ledger stay on this device.',
  },
]

export default function NotesPanel({ onClose }) {
  const host = typeof document !== 'undefined' ? document.getElementById('app-shell') || document.body : null
  if (!host) return null

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-end justify-center md:items-center"
      style={{ height: 'var(--visual-height, 100dvh)' }}
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div
        className="relative w-full overflow-y-auto rounded-t-3xl scorch-panel p-4 pb-[calc(env(safe-area-inset-bottom,0px)+1rem)] rise-in md:max-w-lg md:rounded-3xl md:pb-4"
        style={{ maxHeight: 'calc(var(--visual-height, 100dvh) - 3rem)' }}
      >
        <div className="mb-3 flex items-center justify-between">
          <div>
            <div className="font-display text-2xl tracking-wider text-secondary">FIELD NOTES</div>
            <div className="text-[10px] uppercase tracking-[0.16em] text-secondary/40">How to last another day</div>
          </div>
          <button onClick={onClose} className="h-10 w-10 rounded-full border border-white/15 text-secondary/70 active:scale-95">
            ✕
          </button>
        </div>

        <div className="space-y-2">
          {NOTES.map((n) => (
            <div key={n.title} className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5">
              <div className="font-display text-[15px] tracking-wide text-primary">{n.title}</div>
              <div className="mt-0.5 text-[12px] leading-snug text-secondary/65">{n.body}</div>
            </div>
          ))}
        </div>
      </div>
    </div>,
    host,
  )
}
