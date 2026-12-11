import { buildMap } from '@/lib/build'
import { readMap, saveMap } from '@/lib/maps'

// a build can take a while on a big account
export const maxDuration = 300

// one build per username an hour, so nobody can run up are.na requests by repeating a call
const COOLDOWN = 60 * 60 * 1000

const valid = (username) => /^[a-z0-9_-]{1,40}$/i.test(username)

// the stored map, or 404 when none has been built yet
export async function GET(request, { params }) {
  const { username } = await params
  if (!valid(username)) return Response.json({ error: 'bad username' }, { status: 400 })
  const map = await readMap(username)
  if (!map) return Response.json({ error: 'no map yet' }, { status: 404 })
  return Response.json(map)
}

// builds a fresh map and saves it, unless one was built in the last hour
export async function POST(request, { params }) {
  const { username } = await params
  if (!valid(username)) return Response.json({ error: 'bad username' }, { status: 400 })

  const existing = await readMap(username)
  const age = existing ? Date.now() - Date.parse(existing.builtAt) : Infinity
  if (existing && age < COOLDOWN) {
    // say when a new sample is allowed, so the page can tell the visitor
    return Response.json({ ...existing, cached: true, nextBuildIn: Math.ceil((COOLDOWN - age) / 60000) })
  }

  try {
    const map = await buildMap(username)
    if (!map.channels.length) {
      return Response.json({ error: 'no public channels for ' + username }, { status: 404 })
    }
    await saveMap(username, map)
    return Response.json(map)
  } catch (err) {
    // the reason goes to the terminal running the site
    console.error('map build failed for ' + username, err)
    return Response.json({ error: 'could not build a map for ' + username }, { status: 502 })
  }
}
