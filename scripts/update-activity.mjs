import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const DAY = 86_400_000
const USER = 'Godavenger'
const sourceUrl = `https://github.com/users/${USER}/contributions`
const escape = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[char]))
const attributes = tag => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map(match => [match[1], match[2]]))

// Use the same anonymous calendar visible on the public profile. No token,
// private repository API, third-party stats service or estimated counts.
export function parseCalendar(html) {
  const counts = new Map()
  for (const match of html.matchAll(/<tool-tip\b([^>]*)>([\s\S]*?)<\/tool-tip>/g)) {
    const id = attributes(match[1]).for
    const label = match[2].replace(/<[^>]+>/g, '').trim()
    const count = label.match(/^(No|\d[\d,]*) contributions? on\b/i)
    if (id && count) counts.set(id, count[1].toLowerCase() === 'no' ? 0 : Number(count[1].replaceAll(',', '')))
  }
  const calendar = new Map()
  for (const match of html.matchAll(/<td\b[^>]*>/g)) {
    const attrs = attributes(match[0])
    if (!attrs['data-date']) continue
    const date = attrs['data-date']
    const count = counts.get(attrs.id)
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(Date.parse(date)) || new Date(date).toISOString().slice(0, 10) !== date || !Number.isSafeInteger(count) || count < 0 || calendar.has(date)) {
      throw new Error('The public calendar format changed; existing artwork has been preserved.')
    }
    calendar.set(date, { date, count })
  }
  const days = [...calendar.values()].sort((a, b) => a.date.localeCompare(b.date))
  if (days.length < 350 || days.length > 380) throw new Error('The public calendar is incomplete; existing artwork has been preserved.')
  for (let i = 1; i < days.length; i++) {
    if (Date.parse(days[i].date) - Date.parse(days[i - 1].date) !== DAY) throw new Error('The public calendar has missing dates; existing artwork has been preserved.')
  }
  return days
}

export function activityWindow(calendar, today = new Date().toISOString().slice(0, 10)) {
  const end = calendar.at(-1).date
  if (end > today || Date.parse(today) - Date.parse(end) > 2 * DAY) throw new Error('The public calendar is stale; existing artwork has been preserved.')
  const days = calendar.slice(-84)
  const weeks = Array.from({ length: 12 }, (_, i) => {
    const slice = days.slice(i * 7, i * 7 + 7)
    return { from: slice[0].date, to: slice.at(-1).date, count: slice.reduce((sum, day) => sum + day.count, 0) }
  })
  return { username: USER, source: sourceUrl, from: days[0].date, to: end,
    total: days.reduce((sum, day) => sum + day.count, 0), activeDays: days.filter(day => day.count > 0).length, days, weeks }
}

export function renderActivity(data) {
  const dateLabel = (date, year = false) => new Date(`${date}T00:00:00Z`).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: year ? 'numeric' : undefined, timeZone: 'UTC'
  })
  const contributions = data.total === 1 ? 'contribution' : 'contributions'
  const activeDays = data.activeDays === 1 ? 'active day' : 'active days'
  const description = `${data.total} public ${contributions} across ${data.activeDays} ${activeDays}, from ${data.from} to ${data.to}. Each bar is one seven-day total, oldest first.`
  const peak = Math.max(1, ...data.weeks.map(week => week.count))
  const bars = data.weeks.map(({ from, to, count }, i) => {
    const height = 108 * count / peak
    const label = `${from} to ${to}: ${count} ${count === 1 ? 'contribution' : 'contributions'}`
    const width = String(count).length > 3 ? ' textLength="62" lengthAdjust="spacingAndGlyphs"' : ''
    return `  <g transform="translate(${62 + 76 * i} 232)">
    <title>${escape(label)}</title>
    <rect class="bar" x="-23" y="-${height.toFixed(2)}" width="46" height="${height.toFixed(2)}" rx="5" style="animation-delay:${i * 45}ms"/>
    <text class="count" y="-${(height + 12).toFixed(2)}"${width}>${count}</text>
    <text class="date wide" y="39">${dateLabel(to)}</text>
  </g>`
  }).join('\n')
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 300" width="960" height="300" role="img" aria-labelledby="title description">
<title id="title">Weekly activity on GitHub — ${USER}</title>
<desc id="description">${escape(description)}</desc>
<style>
  text { font-family:Arial,'Helvetica Neue',sans-serif; fill:#fff7e3 }
  .summary { font-size:28px }
  .total { font-weight:bold; fill:#ffcc8d; font-size:1.2em }
  .count { font-size:22px; font-weight:bold; text-anchor:middle }
  .date { font-size:18px; text-anchor:middle; fill:#b4d8dd }
  .range { display:none; font-size:33px; fill:#b4d8dd }
  .bar { fill:#72d5cb; animation:brighten .6s ease-out backwards }
  @keyframes brighten { from { opacity:.68 } to { opacity:1 } }
  @media (max-width:560px) {
    .wide { display:none }
    .range { display:inline }
    .summary { font-size:38px }
    .count { font-size:33px }
  }
  @media (prefers-reduced-motion:reduce) { .bar { animation:none } }
</style>
<rect width="960" height="300" rx="16" fill="#092839"/>
<text x="37" y="57" class="summary"><tspan class="total">${data.total}</tspan> ${contributions}</text>
<text x="923" y="57" class="summary" text-anchor="end"><tspan class="total">${data.activeDays}</tspan> ${activeDays}</text>
<path d="M37 234H923" stroke="#40717d" stroke-width="3"/>
${bars}
<text x="37" y="278" class="range">${dateLabel(data.from, true)}</text>
<text x="923" y="278" class="range" text-anchor="end">${dateLabel(data.to, true)}</text>
</svg>\n`
}

async function main() {
  const index = process.argv.indexOf('--source')
  let html
  if (index >= 0) html = await readFile(process.argv[index + 1], 'utf8')
  else {
    const response = await fetch(sourceUrl, { headers: { Accept: 'text/html', 'Accept-Language': 'en-US', 'User-Agent': 'Godavenger-Profile-Activity' }, signal: AbortSignal.timeout(30_000) })
    if (!response.ok) throw new Error(`Public calendar request returned HTTP ${response.status}; existing artwork has been preserved.`)
    html = await response.text()
  }
  if (Buffer.byteLength(html) > 2_000_000) throw new Error('Unexpected calendar response size.')
  const data = activityWindow(parseCalendar(html))
  await mkdir(path.join(root, 'assets'), { recursive: true })
  await mkdir(path.join(root, 'data'), { recursive: true })
  await writeFile(path.join(root, 'assets/activity.svg'), renderActivity(data))
  await writeFile(path.join(root, 'data/activity.json'), `${JSON.stringify(data, null, 2)}\n`)
  console.log(`Updated ${USER}: ${data.total} public contributions across ${data.activeDays} days (${data.from} to ${data.to}).`)
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main().catch(error => { console.error(error.message); process.exitCode = 1 })
