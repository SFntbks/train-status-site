// scripts/update-readme.mjs
// 读取 public/data/ 下的统计信息，更新 README.md 中的数据状态区块
// 用法：node scripts/update-readme.mjs

import { readFileSync, writeFileSync, existsSync } from 'node:fs'

const README_PATH = 'README.md'
const REPO_URL = 'https://github.com/SFntbks/train-status-site'

const START = '<!-- DATA-STATUS:START -->'
const END = '<!-- DATA-STATUS:END -->'

// ---------- 读取数据统计 ----------
function safeReadJson(path) {
  try {
    if (!existsSync(path)) return null
    return JSON.parse(readFileSync(path, 'utf8'))
  } catch {
    return null
  }
}

const stations = safeReadJson('public/data/stations.json')
const trains = safeReadJson('public/data/trains.json')
const status = safeReadJson('public/data/status.json')
const delays = safeReadJson('public/live/delays.json')

const stationsCount = Array.isArray(stations) ? stations.length : 0
const trainsCount = Array.isArray(trains) ? trains.length : 0

// 数据日期：优先 status.date，其次 delays.delayAsOf，最后退回今天
const extractDate = (s) => {
  const m = s && String(s).match(/\d{4}-\d{2}-\d{2}/)
  return m ? m[0] : null
}
const dataDate =
  status?.date ||
  extractDate(delays?.delayAsOf) ||
  new Date().toISOString().slice(0, 10)

const now = new Date()
const timeStr = now.toISOString().replace('T', ' ').slice(0, 19) + ' UTC'

const sampledCount = Array.isArray(delays?.sampled) ? delays.sampled.length : 0

// ---------- 组装状态区块 ----------
const block = `${START}
> 📊 **数据状态** · 日期 \`${dataDate}\` · 车站 ${stationsCount} · 车次 ${trainsCount}${sampledCount ? ` · 本轮实测 ${sampledCount} 趟` : ''} · 更新于 ${timeStr}
>
> 项目地址：${REPO_URL} · 数据来自 12306 公开接口与 OpenStreetMap，非官方实时，仅供参考
${END}`

// ---------- 写入 README ----------
let readme = existsSync(README_PATH) ? readFileSync(README_PATH, 'utf8') : '# train-status-site\n'

if (readme.includes(START) && readme.includes(END)) {
  // 替换已有区块
  const re = new RegExp(
    `${escapeRegex(START)}[\\s\\S]*?${escapeRegex(END)}`,
    'g',
  )
  readme = readme.replace(re, block)
  console.log('README: 已替换数据状态区块')
} else {
  // 未找到标记：插到第一个 H1 标题之后（没有 H1 就插到顶部）
  const h1Match = readme.match(/^#\s+.*$/m)
  if (h1Match) {
    const idx = readme.indexOf(h1Match[0]) + h1Match[0].length
    readme = `${readme.slice(0, idx)}\n\n${block}\n${readme.slice(idx)}`
  } else {
    readme = `${block}\n\n${readme}`
  }
  console.log('README: 未找到标记，已插入数据状态区块')
}

writeFileSync(README_PATH, readme)
console.log(`✓ README 已更新（数据日期 ${dataDate}，车站 ${stationsCount}，车次 ${trainsCount}）`)

function escapeRegex(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}
