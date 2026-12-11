import { Fragment } from 'react'
import ChannelGrid from '@/components/ChannelGrid'
import { readMap } from '@/lib/maps'

// read fresh each time, so a rebuilt map shows up straight away
export const dynamic = 'force-dynamic'

export default async function ChannelIndex({ params }) {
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
    <section className="index map-root">
      <p className="map-intro">
        <a href={'/u/' + username}>graph</a> · index · work in progress. a sample of {shown} of {of} channels, the first{' '}
        {blocksPerChannel} blocks of each.
      </p>
      <ChannelGrid channels={map.channels} owner={username} showThumbs={false} />
      <div className="map-page map-shared">
        <h3>shared blocks</h3>
        {map.threads.length ? (
          <ul className="shared-list">
            {map.threads.map(([a, b, n]) => (
              <Fragment key={a + b}>
                <li>
                  <span className="end">
                    {names[a]}
                    <small>{n} shared</small>
                  </span>
                  <i className="knot" aria-hidden="true" />
                  <span className="end end-r">{names[b]}</span>
                </li>
              </Fragment>
            ))}
          </ul>
        ) : (
          <p>no shared blocks in this sample.</p>
        )}
      </div>
    </section>
  )
}
