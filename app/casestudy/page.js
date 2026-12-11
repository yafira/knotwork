export const metadata = { title: 'case study' }

// how knotwork is built, how the layout works, and why it looks the way it does
export default function CaseStudy() {
  return (
    <article className="page about cs">
      <header className="cs-hero">
        <p className="cs-label">case study</p>
        <h2>knotwork</h2>
        <p className="lead">a network graph of how my are.na channels connect, built so anyone can make one of their own.</p>

        <dl className="cs-meta">
          <div>
            <dt>role</dt>
            <dd>design + build</dd>
          </div>
          <div>
            <dt>stack</dt>
            <dd>next.js, canvas, are.na api</dd>
          </div>
          <div>
            <dt>status</dt>
            <dd>live</dd>
          </div>
        </dl>

        <div className="cs-buttons">
          <a href="/">open the graph</a>
          <a href="https://github.com/yafira/knotwork" target="_blank" rel="noopener noreferrer">
            view source ↗
          </a>
        </div>
      </header>

      <figure className="diagram">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/casestudy.gif"
          alt="the knotwork graph moving: channels as nodes, blocks around them, and pink knot lines where two channels share a block"
          style={{ width: '100%', height: 'auto', display: 'block' }}
        />
      </figure>

      <h3>01 — lists hide the overlaps</h3>
      <p>
        are.na shows each channel as a list. that works for keeping things, but it hides the thing I most wanted to see:
        which blocks keep turning up in more than one place, and which channels are really talking to each other.
      </p>
      <p className="cs-callout">the question: which of my channels share a block, and how many?</p>

      <h3>02 — the data model</h3>
      <p>
        the map is built from two kinds of record. a channel is a collection. a block is one saved item, and a block can
        sit in any number of channels. that second fact is the whole graph. a block that lives in only one channel tells
        us nothing about the others, but a block that lives in two becomes a link between them. so each channel is a
        node, each block is a dot around its channel, and each shared block is drawn as a knot.
      </p>
      <dl className="glossary cs-table">
        <div>
          <dt>channel</dt>
          <dd>a big node. one of my collections on are.na.</dd>
        </div>
        <div>
          <dt>block</dt>
          <dd>a small dot around its channel. one thing I saved.</dd>
        </div>
        <div>
          <dt>knot</dt>
          <dd>a pink line between two channels that hold the same block. thicker means more shared blocks.</dd>
        </div>
      </dl>

      <figure className="diagram">
        <svg viewBox="0 0 640 240" role="img" aria-label="two channel nodes joined by one shared block, with unshared blocks around each">
          <circle cx="170" cy="120" r="48" style={{ fill: 'none', stroke: 'currentColor', strokeWidth: 1.5 }} />
          <circle cx="470" cy="120" r="48" style={{ fill: 'none', stroke: 'currentColor', strokeWidth: 1.5 }} />
          <line x1="218" y1="120" x2="422" y2="120" style={{ stroke: 'var(--thread)', strokeWidth: 4 }} />
          <circle cx="320" cy="120" r="8" style={{ fill: 'var(--thread)' }} />
          <text x="320" y="96" textAnchor="middle" fontSize="12" fill="currentColor">shared block</text>
          <text x="320" y="150" textAnchor="middle" fontSize="12" fill="currentColor">knot</text>
          {[[120, 70], [108, 132], [150, 180], [214, 62]].map(([x, y], i) => (
            <circle key={'a' + i} cx={x} cy={y} r="4" style={{ fill: 'currentColor' }} />
          ))}
          {[[520, 70], [532, 134], [490, 180], [426, 62]].map(([x, y], i) => (
            <circle key={'b' + i} cx={x} cy={y} r="4" style={{ fill: 'currentColor' }} />
          ))}
          <text x="170" y="210" textAnchor="middle" fontSize="13" fill="currentColor">channel A</text>
          <text x="470" y="210" textAnchor="middle" fontSize="13" fill="currentColor">channel B</text>
        </svg>
        <figcaption>a block that sits in two channels is the only link between them.</figcaption>
      </figure>

      <h3>03 — a hand-written layout, drawn on canvas</h3>
      <p>
        the positions come from a force-directed layout that I wrote myself. every channel pushes away from every other
        channel, and each knot acts like a spring that pulls its two channels together. the simulation repeats small
        steps until the movement levels off, so the picture settles into clusters without anyone placing a node by hand.
        the idea goes back to fruchterman and reingold's 1991 paper on force-directed placement, which treats a graph as a
        set of particles that repel and connected particles that attract (<a href="https://www.reingold.co/force-directed.pdf" target="_blank" rel="noopener noreferrer">source ↗</a>).
      </p>
      <p>
        it is drawn on a single canvas element rather than as one dom node per block. that keeps all 972 blocks moving
        smoothly, and it lets hover and click work by testing positions against the layout instead of against elements.
      </p>

      <figure className="diagram">
        <svg viewBox="0 0 640 200" role="img" aria-label="three channels settling into place: two pulled together by knots, one pushed away">
          <line x1="120" y1="100" x2="320" y2="60" style={{ stroke: 'var(--thread)', strokeWidth: 3 }} />
          <line x1="320" y1="60" x2="500" y2="140" style={{ stroke: 'var(--thread)', strokeWidth: 1.5 }} />
          <circle cx="120" cy="100" r="26" style={{ fill: 'none', stroke: 'currentColor', strokeWidth: 1.5 }} />
          <circle cx="320" cy="60" r="26" style={{ fill: 'none', stroke: 'currentColor', strokeWidth: 1.5 }} />
          <circle cx="500" cy="140" r="26" style={{ fill: 'none', stroke: 'currentColor', strokeWidth: 1.5 }} />
          <line x1="20" y1="178" x2="90" y2="178" style={{ stroke: 'currentColor', strokeWidth: 1, strokeDasharray: '4 4' }} />
          <text x="100" y="182" fontSize="12" fill="currentColor">channels push apart</text>
          <line x1="330" y1="178" x2="400" y2="178" style={{ stroke: 'var(--thread)', strokeWidth: 3 }} />
          <text x="410" y="182" fontSize="12" fill="currentColor">knots pull linked channels together</text>
        </svg>
        <figcaption>every channel pushes away from the others, and each knot pulls its two channels closer.</figcaption>
      </figure>

      <h3>04 — a timeline, an index, and a walk</h3>
      <p>
        the timeline filters channels by the year each one was made, so the map shows how my thinking moved from one
        period to the next. the index is a searchable list for when I already know the name. a channel page lists its
        blocks and every other channel that keeps them.
      </p>
      <p>
        drift walks through the blocks one at a time, every twelve seconds. most steps jump to a random channel of mine.
        when the current block is shared, about a third of the steps cross the knot into the other channel. a short trail
        keeps the last few stops, so you can step back to any of them.
      </p>

      <figure className="diagram">
        <svg viewBox="0 0 640 220" role="img" aria-label="a drift walk across three channels: stays inside a channel, a jump to another channel, and a crossing through a shared block">
          {[[20, 'channel A'], [230, 'channel B'], [440, 'channel C']].map(([x, t]) => (
            <g key={t}>
              <rect x={x} y="30" width="180" height="160" rx="10" style={{ fill: 'none', stroke: 'currentColor', strokeWidth: 1.5 }} />
              <text x={x + 90} y="54" textAnchor="middle" fontSize="13" fill="currentColor">{t}</text>
            </g>
          ))}
          <line x1="80" y1="110" x2="150" y2="150" style={{ stroke: 'currentColor', strokeWidth: 1.5 }} />
          <path d="M150 150 Q335 10 520 120" style={{ fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeDasharray: '5 5' }} />
          <line x1="520" y1="120" x2="320" y2="130" style={{ stroke: 'var(--thread)', strokeWidth: 4 }} />
          <line x1="320" y1="130" x2="300" y2="170" style={{ stroke: 'currentColor', strokeWidth: 1.5 }} />
          {[[80, 110, 1], [150, 150, 2], [520, 120, 3], [320, 130, 4], [300, 170, 5]].map(([x, y, n]) => (
            <g key={n}>
              <circle cx={x} cy={y} r="12" style={{ fill: 'var(--surface)', stroke: 'currentColor', strokeWidth: 1.5 }} />
              <text x={x} y={y + 4} textAnchor="middle" fontSize="12" fill="currentColor">{n}</text>
            </g>
          ))}
          <line x1="20" y1="206" x2="60" y2="206" style={{ stroke: 'currentColor', strokeWidth: 1.5 }} />
          <text x="68" y="210" fontSize="12" fill="currentColor">stays in a channel</text>
          <line x1="250" y1="206" x2="290" y2="206" style={{ stroke: 'currentColor', strokeWidth: 1.5, strokeDasharray: '5 5' }} />
          <text x="298" y="210" fontSize="12" fill="currentColor">jumps to another channel</text>
          <line x1="470" y1="206" x2="510" y2="206" style={{ stroke: 'var(--thread)', strokeWidth: 4 }} />
          <text x="518" y="210" fontSize="12" fill="currentColor">crosses a knot</text>
        </svg>
        <figcaption>a walk is a sequence of blocks. most steps jump to another channel, and a shared block can carry it across a knot.</figcaption>
      </figure>

      <h3>05 — where the data comes from</h3>
      <p>
        channels come live from the are.na v3 api. each channel's contents are fetched a hundred at a time, and each
        block's connections say which other channels hold it. responses are cached for an hour, so visitors do not hit
        are.na's rate limit on every page view.
      </p>
      <p>
        fetching connections for every block is slow, so the thumbnails and the full set of knot lines come from a
        snapshot. a sync script rebuilds that snapshot, and the site reads it when it is there and falls back to live
        data when it is not.
      </p>

      <h3>06 — stack</h3>
      <dl className="cs-stack">
        <div>
          <dt>frontend</dt>
          <dd>next.js with the app router, plain css with light and dark themes</dd>
        </div>
        <div>
          <dt>rendering</dt>
          <dd>a hand-written force layout drawn on canvas</dd>
        </div>
        <div>
          <dt>data</dt>
          <dd>are.na v3 api, cached hourly, with a local snapshot for thumbnails and knots</dd>
        </div>
        <div>
          <dt>storage</dt>
          <dd>vercel blob, one private json file per map</dd>
        </div>
        <div>
          <dt>hosting</dt>
          <dd>vercel</dd>
        </div>
      </dl>

      <h3>07 — make your own map</h3>
      <p>
        anyone can enter an are.na username on the make a map page. the builder reads the account's first 100 channels,
        picks 20 of them at random, and loads the first 100 blocks of each. each channel starts on a random page, so two
        people who build a map of the same account do not see the same blocks. it then counts shared blocks for every
        pair of channels and stores the result as one private file, maps/[username].json, in vercel blob.
      </p>
      <p>
        the builder is careful with are.na. it waits about two seconds between requests when there is no token, and
        under half a second when there is one. if are.na answers with a rate limit, it waits thirty seconds and tries
        again, up to three times. a second build within an hour returns the saved map instead of rebuilding it, and a
        username is checked against a simple pattern before any request is made.
      </p>
      <p>
        a map opens as the same graph as the home page, with the timeline and the pink knots. because it is a sample,
        each map says how many channels it shows out of the total, and its knots only cover blocks shared inside that
        sample. the index beside it is a grid of cards. each card opens that channel on are.na, since the site keeps the
        sample and not the full block lists.
      </p>

      <figure className="diagram">
        <svg viewBox="0 0 640 200" role="img" aria-label="the map build pipeline, six steps across two rows">
          {[
            [10, 20, 'username', 'entered on make a map'],
            [230, 20, 'first 100 channels', '20 picked at random'],
            [450, 20, 'blocks, 100 each', 'random start page'],
            [450, 124, 'shared pairs', 'counted per pair'],
            [230, 124, 'saved to vercel blob', 'maps/[username].json'],
            [10, 124, 'map page', 'reads the saved file'],
          ].map(([x, y, a, b], i) => (
            <g key={i}>
              <rect x={x} y={y} width="180" height="60" style={{ fill: 'none', stroke: 'currentColor', strokeWidth: 1.5 }} />
              <text x={x + 90} y={y + 24} textAnchor="middle" fontSize="13" fill="currentColor">{a}</text>
              <text x={x + 90} y={y + 44} textAnchor="middle" fontSize="11" fill="currentColor">{b}</text>
            </g>
          ))}
          <line x1="190" y1="50" x2="226" y2="50" style={{ stroke: 'currentColor', strokeWidth: 1.5 }} />
          <line x1="410" y1="50" x2="446" y2="50" style={{ stroke: 'currentColor', strokeWidth: 1.5 }} />
          <line x1="540" y1="80" x2="540" y2="120" style={{ stroke: 'currentColor', strokeWidth: 1.5 }} />
          <line x1="446" y1="154" x2="414" y2="154" style={{ stroke: 'currentColor', strokeWidth: 1.5 }} />
          <line x1="226" y1="154" x2="194" y2="154" style={{ stroke: 'currentColor', strokeWidth: 1.5 }} />
        </svg>
        <figcaption>the build runs once per username, then the map page reads the saved file.</figcaption>
      </figure>

      <h3>08 — what's next</h3>
      <p>
        the map now shows when it was built, and a visitor can start a new sample once the hour is up. the next steps:
      </p>
      <ul>
        <li>
          explain build failures. a missing, private, or rate-limited username should each get its own message and a retry.
        </li>
        <li>
          finish the thumbnails. the sync script still skips some block types, so those show only a title.
        </li>
        <li>
          search the graph, not only the index, so a typed channel name lights up its node.
        </li>
      </ul>

      <p className="cs-links">
        <a href="/">open the graph ↗</a>
        <a href="https://github.com/yafira/knotwork" target="_blank" rel="noopener noreferrer">source ↗</a>
      </p>
    </article>
  )
}
