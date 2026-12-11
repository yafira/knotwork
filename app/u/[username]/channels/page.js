import { readMap } from '@/lib/maps'
import { channelUrl } from '@/lib/shared'

// read fresh each time, so a rebuilt map shows up straight away
export const dynamic = 'force-dynamic'

export default async function ChannelList({ params }) {
  const { username } = await params
  const map = await readMap(username)

  if (!map) {
    return (
      <section className="map-page">
        <h2>no map yet</h2>
        <p>nobody has made a map for {username} yet. <a href="/try">make one</a>.</p>
      </section>
    )
  }

  const names = Object.fromEntries(map.channels.map((c) => [c.s, c.t]))
  const { shown, of, blocksPerChannel } = map.sample

  return (
    <section className="map-page">
      <p><a href={'/u/' + username}>back to the graph</a></p>
      <h2>{map.name}</h2>
      <p>
        work in progress. this is a sample: {shown} of {of} channels, with the first {blocksPerChannel} blocks of each.
        links only show blocks shared between channels in this sample.
      </p>
      <h3>channels</h3>
      <ul>
        {map.channels.map((c) => (
          <li key={c.s}>
            <a href={channelUrl(c.s, username)} target="_blank" rel="noopener">{c.t}</a> · {c.n} blocks
          </li>
        ))}
      </ul>
      <h3>shared blocks</h3>
      {map.threads.length ? (
        <ul>
          {map.threads.map(([a, b, n]) => (
            <li key={a + b}>{names[a]} + {names[b]} · {n} shared</li>
          ))}
        </ul>
      ) : (
        <p>no shared blocks in this sample.</p>
      )}
    </section>
  )
}
