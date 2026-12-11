// builds one person's map from their public are.na channels
// each channel is a node, and two channels link when they share a block
// this is a sample: a random set of channels and a random page of blocks from each, to keep the build short

const API = 'https://api.are.na/v3'
export const MAX_CHANNELS = 20
// one page is 100 blocks, so this reads the first 100 blocks of each channel
const MAX_PAGES = 1

const token = process.env.ARENA_TOKEN
const headers = token ? { Authorization: 'Bearer ' + token } : {}
// same pause the sync scripts use, longer without a token
const wait = token ? 400 : 2100
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

async function arena(path) {
  for (let i = 0; i < 3; i++) {
    const res = await fetch(API + path, { headers, cache: 'no-store' })
    if (res.status === 429) {
      await sleep(30000)
      continue
    }
    if (!res.ok) throw new Error('are.na answered ' + res.status)
    await sleep(wait)
    return res.json()
  }
  throw new Error('gave up on ' + path)
}

// shuffles a copy, so each build picks a different set of channels
function shuffle(list) {
  const a = [...list]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export async function buildMap(username) {
  const list = await arena('/users/' + username + '/contents?type=Channel&per=100')
  const own = list.data.filter((c) => c.owner && c.owner.slug === username)
  // a random set of channels each time, so the sample changes between builds
  const mine = shuffle(own).slice(0, MAX_CHANNELS)
  const name = (own[0] && own[0].owner.name) || username

  const channels = []
  // block id -> the channels of this person that hold it
  const holders = {}

  for (const c of mine) {
    // start on a random page of this channel, so the blocks differ between builds
    const pages = Math.max(1, Math.ceil((c.counts.contents || 0) / 100))
    let page = 1 + Math.floor(Math.random() * pages)
    let read = 0
    while (page && read < MAX_PAGES) {
      const res = await arena('/channels/' + c.slug + '/contents?per=100&page=' + page)
      for (const b of res.data) {
        if (b.base_type !== 'Block') continue
        ;(holders[b.id] = holders[b.id] || []).push(c.slug)
      }
      page = res.meta.next_page
      read += 1
    }
    channels.push({
      s: c.slug,
      t: c.title,
      d: ((c.description && c.description.plain) || '').trim(),
      n: c.counts.contents,
      u: c.updated_at.slice(0, 10),
      c: c.created_at.slice(0, 10),
      th: []
    })
  }

  // count the blocks each pair of channels shares
  const pairs = {}
  for (const id of Object.keys(holders)) {
    const slugs = [...new Set(holders[id])].sort()
    for (let i = 0; i < slugs.length; i++) {
      for (let j = i + 1; j < slugs.length; j++) {
        const key = slugs[i] + '|' + slugs[j]
        pairs[key] = (pairs[key] || 0) + 1
      }
    }
  }
  const threads = Object.entries(pairs).map(([key, n]) => {
    const [a, b] = key.split('|')
    return [a, b, n]
  })

  return {
    user: username,
    name,
    channels,
    threads,
    total: channels.reduce((sum, c) => sum + c.n, 0),
    // how much of the account this map covers, shown on the map page
    sample: { shown: channels.length, of: (list.meta && list.meta.total_count) || own.length, blocksPerChannel: MAX_PAGES * 100 },
    builtAt: new Date().toISOString()
  }
}
