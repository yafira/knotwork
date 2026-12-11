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

      <h3>03 — a hand-written layout, drawn on canvas</h3>
      <p>
        the positions come from a force-directed layout that I wrote myself. every channel pushes away from every other
        channel, and each knot acts like a spring that pulls its two channels together. the simulation repeats small
        steps until the movement levels off, so the picture settles into clusters without anyone placing a node by hand.
      </p>
      <p>
        it is drawn on a single canvas element rather than as one dom node per block. that keeps all 972 blocks moving
        smoothly, and it lets hover and click work by testing positions against the layout instead of against elements.
      </p>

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

      <h3>08 — what's next</h3>
      <p>
        thumbnails for every block type are still being filled in through the sync script, so text, link and image
        blocks do not all have previews yet. channel notes are in place, and the next step is writing more of them, so
        each channel can say why it matters, not only what it holds.
      </p>

      <p className="cs-links">
        <a href="/">open the graph ↗</a>
        <a href="https://github.com/yafira/knotwork" target="_blank" rel="noopener noreferrer">source ↗</a>
      </p>
    </article>
  )
}
