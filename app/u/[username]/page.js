import GraphView from '@/components/GraphView'
import { readMap } from '@/lib/maps'

// read fresh each time, so a rebuilt map shows up straight away
export const dynamic = 'force-dynamic'

export default async function MapPage({ params }) {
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

  // the graph reads the same fields as the home page, so the saved map fills them in
  const built = new Date(map.builtAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })

  const site = {
    user: username,
    name: map.name,
    channels: map.channels,
    threads: map.threads,
    total: map.total,
    outside: [],
    outsideCount: 0,
    outsideBy: {}
  }

  return (
    <div className="map-root">
      <GraphView site={site} name={map.name} base={'/u/' + username} />
      <p className="map-sample">
        work in progress. a sample of {map.sample.shown} of {map.sample.of} channels, the first {map.sample.blocksPerChannel} blocks of each, built {built}.{' '}
        <a href={'/u/' + username + '/channels'}>index</a> · <a href={'/try?u=' + username}>make a new sample</a>
      </p>
    </div>
  )
}
