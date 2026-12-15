// ── Hero roster: the 4 base heroes + shop heroes (owned) ─────────────────────
import { HEROES } from './config'
import { SHOP_HEROES } from './economy'
import { ownsHero, heroLevel, heroLevelMuls } from '../../lib/economy'

// A display/playable hero entry. Stats = base stats × level multipliers.
export function getRoster() {
  const base = HEROES.map((h) => {
    const m = heroLevelMuls(h.id)
    return {
      ...h,
      elite: false,
      level: heroLevel(h.id),
      muls: m,
      gather: h.gather * m.gather,
      speed: h.speed * m.speed,
      heatMul: h.heatMul * m.heatMul,
      waterMul: h.waterMul * m.waterMul,
      craftMul: h.craftMul * m.craftMul,
    }
  })
  for (const e of SHOP_HEROES) {
    const src = HEROES.find((h) => h.id === e.sprite) || HEROES[0]
    const m = heroLevelMuls(e.id)
    base.push({
      ...src,
      id: e.id,
      name: e.name,
      nameAr: e.nameAr,
      role: e.role,
      roleAr: e.roleAr,
      elite: true,
      owned: ownsHero(e.id),
      tint: e.tint,
      cost: e.cost,
      perk: e.perk,
      level: heroLevel(e.id),
      muls: m,
      gather: e.stats.gather * m.gather,
      speed: e.stats.speed * m.speed,
      heatMul: e.stats.heatMul * m.heatMul,
      waterMul: e.stats.waterMul * m.waterMul,
      craftMul: e.stats.craftMul * m.craftMul,
      bars: { ...src.bars },
    })
  }
  return base
}

export function playableRoster() {
  return getRoster().filter((h) => !h.elite || h.owned)
}

export function readLastHero() {
  try {
    return Number(localStorage.getItem('scorchquest.lastHero') || 0) || 0
  } catch {
    return 0
  }
}

export function saveLastHero(i) {
  try { localStorage.setItem('scorchquest.lastHero', String(i)) } catch { /* ignore */ }
}
