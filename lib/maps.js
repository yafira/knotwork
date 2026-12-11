// saves and reads a person's map as one json file in vercel blob
// the blob store is private, so the file is only read here on the server, with the token

import { put, get } from '@vercel/blob'

const pathOf = (username) => 'maps/' + username + '.json'
const token = process.env.BLOB_READ_WRITE_TOKEN

export async function saveMap(username, map) {
  await put(pathOf(username), JSON.stringify(map), {
    token,
    access: 'private',
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: 'application/json'
  })
}

// null when nobody has built a map for this username yet
export async function readMap(username) {
  try {
    const result = await get(pathOf(username), { access: 'private', token })
    if (!result || result.statusCode !== 200) return null
    return await new Response(result.stream).json()
  } catch (err) {
    return null
  }
}
