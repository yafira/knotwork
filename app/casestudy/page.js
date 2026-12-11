export const metadata = { title: 'case study' }

// how knotwork was built and why it looks the way it does
export default function CaseStudy() {
  return (
    <article className="page about cs">
      <header className="cs-hero">
        <p className="cs-label">case study</p>
        <h2>knotwork</h2>
        <p className="lead">a network graph of how my are.na channels connect.</p>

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
        are.na shows each channel as a list. that works for keeping things, but it hides the thing I most wanted to
        see: which blocks keep turning up in more than one place, and which channels are really talking to each other.
      </p>
      <p className="cs-callout">the question: which of my channels share a block, and how many?</p>

      <h3>02 — nodes, dots, and knots</h3>
      <p>
        the map has three kinds of marks, and the table below is the key. a shared block is the one that does the most
        work, because it is the only thing that joins two channels.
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

      <h3>03 — let the graph settle</h3>
      <p>
        the layout is force-directed. the channels push apart and the knots pull linked ones together, so the picture
        settles into clusters without me placing anything by hand. it is drawn on canvas, which keeps it smooth across
        all 972 blocks.
      </p>

      <h3>04 — a timeline, an index, and a walk</h3>
      <p>
        the timeline filters channels by the year each one was made, so the map can show how my thinking moved from
        one period to the next. the index is a searchable list for when I already know the name. a channel page shows
        its blocks and who else keeps them. drift moves through one block at a time, mostly inside a channel and
        sometimes across a knot.
      </p>

      <h3>05 — where the data comes from</h3>
      <p>
        channels come live from the are.na api and are cached for an hour, so visitors never touch are.na's rate limit.
        thumbnails and the knot lines come from a snapshot that I rebuild with a sync script, because they are slower
        to fetch than the channel list.
      </p>

      <h3>06 — stack</h3>
      <dl className="cs-stack">
        <div>
          <dt>frontend</dt>
          <dd>next.js with the app router, plain css</dd>
        </div>
        <div>
          <dt>rendering</dt>
          <dd>a hand-written force layout drawn on canvas</dd>
        </div>
        <div>
          <dt>data</dt>
          <dd>are.na api, cached hourly, with a local snapshot</dd>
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
        the map is only useful if other people can see it too. anyone can enter an are.na username on the make a map
        page, and the site builds a sample of their public channels. the first build reads their first 20 channels and
        the first 100 blocks of each, and works out which channels share a block. the result is saved as one private
        file in vercel blob, so the site reads it back for the map page.
      </p>
      <p>
        a sample keeps the build short. each map says how many channels it shows out of the total, and its links only
        cover blocks shared inside that sample. a second build within an hour returns the saved map instead of rebuilding,
        and the builder paces its requests to are.na so it stays within their rate limit.
      </p>
      <p>
        a map opens as the same graph as the home page, with a timeline and the pink knots. the index beside it is a grid
        of cards, and each card opens that channel on are.na, since the site only keeps the sample and not the blocks.
      </p>

      <h3>08 — what's next</h3>
      <p>
        thumbnails for every block type are still being filled in through the sync script. channel notes are in
        place, and the next step is writing more of them, so each channel can say why it matters, not only what it holds.
      </p>

      <p className="cs-links">
        <a href="/">open the graph ↗</a>
        <a href="https://github.com/yafira/knotwork" target="_blank" rel="noopener noreferrer">source ↗</a>
      </p>
    </article>
  )
}
