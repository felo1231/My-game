// ── Daily streak + login rewards for ScorchQuest ─────────────────────────────
// Keeps players coming back every day. Rewards scale with streak length.
// Stored in localStorage under scorchquest.daily.v1

const KEY = 'scorchquest.daily.v1'

function todayKey() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

function yesterdayKey() {
  const d = new Date()
  d.setDate(d.getDate() - 1)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

function load() {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return { lastClaim: null, streak: 0, totalClaims: 0, claimedToday: false }
    return JSON.parse(raw)
  } catch {
    return { lastClaim: null, streak: 0, totalClaims: 0, claimedToday: false }
  }
}

function save(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    /* ignore */
  }
}

/** Streak reward table — grows then soft-caps. */
export function streakReward(streak) {
  const s = Math.max(1, streak)
  const coins = 40 + Math.min(s, 14) * 18 + (s >= 7 ? 50 : 0)
  const ep = 4 + Math.min(s, 10) * 2 + (s >= 7 ? 8 : 0)
  const water = s >= 3 ? 1 : 0
  const food = s >= 5 ? 1 : 0
  const gift = s > 0 && s % 7 === 0 // every 7 days a gift box
  return { coins, ep, water, food, gift, streak: s }
}

/**
 * Check if player can claim today's reward.
 * Returns { canClaim, streak, reward, state }
 */
export function getDailyStatus() {
  const state = load()
  const today = todayKey()
  const yest = yesterdayKey()

  if (state.lastClaim === today) {
    return {
      canClaim: false,
      claimedToday: true,
      streak: state.streak || 0,
      reward: streakReward(state.streak || 1),
      state,
    }
  }

  // Continuing streak if claimed yesterday; otherwise reset to 1
  let nextStreak = 1
  if (state.lastClaim === yest) nextStreak = (state.streak || 0) + 1
  else if (state.lastClaim === today) nextStreak = state.streak || 1

  return {
    canClaim: true,
    claimedToday: false,
    streak: nextStreak,
    reward: streakReward(nextStreak),
    state,
  }
}

/**
 * Claim today's reward. Caller must apply the economy changes.
 * Returns { ok, reward, streak } or { ok:false, reason }
 */
export function claimDaily() {
  const status = getDailyStatus()
  if (!status.canClaim) return { ok: false, reason: 'already_claimed' }

  const next = {
    lastClaim: todayKey(),
    streak: status.streak,
    totalClaims: (status.state.totalClaims || 0) + 1,
    claimedToday: true,
  }
  save(next)
  return { ok: true, reward: status.reward, streak: status.streak }
}

/** Daily challenge of the day (deterministic by date). */
export function getDailyChallenge() {
  const day = todayKey()
  let hash = 0
  for (let i = 0; i < day.length; i++) hash = (hash * 31 + day.charCodeAt(i)) >>> 0
  const challenges = [
    { id: 'scavenge20', label: 'اجمع 20 مورد اليوم', field: 'gathered', target: 20, reward: { coins: 120, ep: 12 }, icon: '🎒' },
    { id: 'day2', label: 'عش حتى اليوم 2', field: 'day', target: 2, reward: { coins: 150, ep: 14 }, icon: '🌙' },
    { id: 'craft4', label: 'اصنع 4 مرات', field: 'crafted', target: 4, reward: { coins: 110, ep: 10 }, icon: '🔧' },
    { id: 'drops2', label: 'افتح صندوقين إمداد', field: 'drops', target: 2, reward: { coins: 130, ep: 12 }, icon: '📦' },
    { id: 'oasis', label: 'وصل للواحة المنسية', field: 'oasisSeen', target: 1, reward: { coins: 140, ep: 12 }, icon: '💧' },
    { id: 'storm', label: 'اجتز عاصفة رملية', field: 'storms', target: 1, reward: { coins: 160, ep: 15 }, icon: '🌪️' },
    { id: 'zones3', label: 'اكتشف 3 مناطق', field: 'zones', target: 3, reward: { coins: 130, ep: 12 }, icon: '🗺️' },
  ]
  return challenges[hash % challenges.length]
}

const CHALLENGE_KEY = 'scorchquest.dailyChallenge.v1'

export function getChallengeProgress() {
  try {
    const raw = localStorage.getItem(CHALLENGE_KEY)
    if (!raw) return { day: null, completed: false, progress: 0 }
    return JSON.parse(raw)
  } catch {
    return { day: null, completed: false, progress: 0 }
  }
}

export function updateChallengeProgress(runSnapshot) {
  const ch = getDailyChallenge()
  const today = todayKey()
  let state = getChallengeProgress()
  if (state.day !== today) {
    state = { day: today, completed: false, progress: 0, claimed: false }
  }
  if (state.completed) return state

  const val = Number(runSnapshot?.[ch.field] || 0)
  state.progress = Math.max(state.progress || 0, val)
  if (state.progress >= ch.target) state.completed = true
  try {
    localStorage.setItem(CHALLENGE_KEY, JSON.stringify(state))
  } catch {
    /* ignore */
  }
  return state
}

export function claimChallengeReward() {
  const ch = getDailyChallenge()
  let state = getChallengeProgress()
  if (!state.completed || state.claimed) return { ok: false, reason: 'not_ready' }
  state.claimed = true
  try {
    localStorage.setItem(CHALLENGE_KEY, JSON.stringify(state))
  } catch {
    /* ignore */
  }
  return { ok: true, reward: ch.reward, challenge: ch }
}
