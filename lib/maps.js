// saves and reads a person's map as one json file in vercel blob
// the file is public, so anyone with the link can see the map

import { put, head } from '@vercel/blob'

const pathOf = (username) => 'maps/' + username + '.json'

export async function saveMap(username, map) {
  await put(pathOf(username), JSON.stringify(map), {
    access: 'public',
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: 'application/json'
  })
}

// null when nobody has built a map for this username yet
export async function readMap(username) {
  try {
    const info = await head(pathOf(username))
    const res = await fetch(info.url, { cache: 'no-store' })
    if (!res.ok) return null
    return res.json()
  } catch (err) {
    return null
  }
}
