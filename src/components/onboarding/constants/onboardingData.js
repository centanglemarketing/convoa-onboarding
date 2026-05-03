export const LEFT_COPY = [
  { tag: 'Your business',    quote: 'Every business starts with a name on the door.' },
  { tag: 'Your industry',    quote: 'Every business has a door. Which one is yours?' },
  { tag: 'Your trade',       quote: 'The right tool for the right job.' },
  { tag: 'Your team',        quote: 'Every great business is built around a table.' },
  { tag: 'Your goals',       quote: 'Know what you want. Build toward it.' },
  { tag: 'Coverage hours',   quote: 'Business never stops. Now neither do you.' },
  { tag: 'Urgent calls',     quote: 'When it matters most, it gets to you.' },
  { tag: 'Spam filter',      quote: "The right callers get through. The rest don't." },
  { tag: 'Your team',        quote: 'Make room for the people who make it work.' },
  { tag: "You're ready",     quote: 'The door is open. The phone is answered.' },
]

export const CATS = [
  { id: 'home',   ic: '🏠', l: 'Home Services',       s: 'Plumbing, HVAC, electrical, roofing, and other trades' },
  { id: 'health', ic: '🏥', l: 'Healthcare',           s: 'Dental, chiropractic, medical clinics' },
  { id: 'hosp',   ic: '🍽', l: 'Hospitality',          s: 'Restaurants, salons, hotels, spas' },
  { id: 'pro',    ic: '💼', l: 'Professional Services', s: 'Legal, accounting, consulting' },
  { id: 'other',  ic: '•',  l: 'Other',                s: 'Tell us about your business' },
]

export const SUBS = {
  home:   [{ id: 'plumbing', l: 'Plumbing' }, { id: 'hvac', l: 'HVAC' }, { id: 'electrical', l: 'Electrical' }, { id: 'roofing', l: 'Roofing' }, { id: 'landscaping', l: 'Landscaping' }, { id: 'home_other', l: 'Other' }],
  health: [{ id: 'dental', l: 'Dental' }, { id: 'chiro', l: 'Chiropractic' }, { id: 'medical', l: 'Medical clinic' }, { id: 'health_other', l: 'Other' }],
  hosp:   [{ id: 'restaurant', l: 'Restaurant' }, { id: 'salon', l: 'Salon / spa' }, { id: 'hotel', l: 'Hotel' }, { id: 'hosp_other', l: 'Other' }],
  pro:    [{ id: 'legal', l: 'Legal' }, { id: 'accounting', l: 'Accounting' }, { id: 'consulting', l: 'Consulting' }, { id: 'pro_other', l: 'Other' }],
  other:  null,
}

export const PROFILES = {
  plumbing:    { h: '24/7',         rec: 'afterhours', pn: 'Alex',    pd: 'Alex answers every call, filters spam, and captures lead details — 24 hours a day.' },
  hvac:        { h: '24/7',         rec: 'afterhours', pn: 'Morgan',  pd: 'Morgan flags emergencies and captures leads — day and night.' },
  electrical:  { h: 'after-hours',  rec: 'afterhours', pn: 'Riley',   pd: 'Riley answers after-hours calls and captures job details.' },
  roofing:     { h: 'business',     rec: 'capture',    pn: 'Sam',     pd: 'Sam captures estimate requests and filters spam.' },
  landscaping: { h: 'business',     rec: 'capture',    pn: 'Casey',   pd: 'Casey captures quote requests and filters spam.' },
  dental:      { h: 'business',     rec: 'book',       pn: 'Jordan',  pd: 'Jordan handles appointment requests for your dental practice.' },
  chiro:       { h: 'business',     rec: 'book',       pn: 'Jordan',  pd: 'Jordan handles bookings and patient questions.' },
  medical:     { h: '24/7',         rec: 'capture',    pn: 'Jordan',  pd: 'Jordan handles patient enquiries — 24 hours a day.' },
  restaurant:  { h: 'business',     rec: 'book',       pn: 'Charlie', pd: 'Charlie handles reservations and menu questions.' },
  salon:       { h: 'business',     rec: 'book',       pn: 'Taylor',  pd: 'Taylor handles bookings and filters spam.' },
  _default:    { h: 'business',     rec: 'capture',    pn: 'Alex',    pd: 'Alex answers every call and takes detailed messages.' },
}

export const GOALS = [
  { id: 'capture',    l: 'Capture leads and take messages',  s: 'Every caller gets a full response' },
  { id: 'spam',       l: 'Filter spam calls',                s: 'Stop answering robocalls and solicitors' },
  { id: 'book',       l: 'Book or schedule appointments',    s: 'Fill your calendar automatically' },
  { id: 'afterhours', l: 'Handle after-hours calls',         s: "Stay covered when you're off the clock" },
]

export const HOURS_LABELS = {
  '24/7': 'All hours, 24/7',
  'after-hours': 'After-hours only',
  'business': 'Business hours only',
}

export const SPAM_LABELS = [
  'Let most calls through',
  'Block obvious spam',
  'Block aggressively',
]

export const SPAM_SUBS = [
  'Only blocks confirmed spam. Best if you get many calls from new numbers.',
  'Blocks known robocallers and solicitors. Recommended for most businesses.',
  'Blocks anything suspicious. Occasional false positives possible.',
]

export const TOTAL_STEPS = 9

export function getProfile(cat, sub) {
  return PROFILES[sub] || PROFILES[cat] || PROFILES._default
}

export function getGoalLabel(id) {
  const g = GOALS.find(x => x.id === id)
  return g ? g.l : id
}

export function buildGreeting(biz) {
  return `Hi, you've reached ${biz || 'us'}. How can I help you today?`
}

export function getAreaCode(city) {
  const c = (city || '').toLowerCase()
  const map = { phoenix: '602', 'san antonio': '210', nashville: '615', charlotte: '704', raleigh: '919' }
  for (const k in map) if (c.includes(k)) return map[k]
  return '512'
}

export function brushPath(band) {
  const t60 = 1.732
  const bh = 26, ov = 6, step = bh - ov
  const xoff = bh * t60
  const y0 = band * step
  const y1 = y0 + bh
  const tl_x = -xoff - 5, tr_x = 105, bl_x = -5, br_x = 105 + xoff + 5
  const seed = band * 7
  const w1 = 1.2 + (seed % 3) * 0.4
  const w2 = -1.0 - (seed % 2) * 0.6
  const w3 = 0.8 + (seed % 4) * 0.3
  const tc1x = tl_x + (tr_x - tl_x) * 0.3, tc1y = y0 - w1
  const tc2x = tl_x + (tr_x - tl_x) * 0.7, tc2y = y0 + w2
  const bc1x = br_x - (br_x - bl_x) * 0.3, bc1y = y1 + w3
  const bc2x = br_x - (br_x - bl_x) * 0.7, bc2y = y1 - w1
  return (
    `M ${tl_x} ${y0}` +
    ` C ${tc1x} ${tc1y},${tc2x} ${tc2y},${tr_x} ${y0}` +
    ` C ${tr_x - 2} ${y0 + (y1 - y0) * 0.4},${br_x + 1} ${y0 + (y1 - y0) * 0.6},${br_x} ${y1}` +
    ` C ${bc1x} ${bc1y},${bc2x} ${bc2y},${bl_x} ${y1}` +
    ` C ${tl_x + 2} ${y0 + (y1 - y0) * 0.4},${bl_x - 1} ${y0 + (y1 - y0) * 0.6},${tl_x} ${y0}` +
    ` Z`
  )
}
