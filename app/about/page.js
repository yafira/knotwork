export const metadata = { title: 'about' }

// what each view shows and how the archive sits in the practice
export default function About() {
  return (
    <article className="page about">
      <h2>about</h2>
      <p className="lead">
        are.na shows a channel as a list. knotwork shows the same channels as a map, so you can see how they
        touch, and which ones keep returning to the same blocks.
      </p>

      <figure className="diagram">
        <svg viewBox="0 0 640 240" role="img" aria-labelledby="dg-title dg-desc">
          <title id="dg-title">two channels that share one block</title>
          <desc id="dg-desc">
            two channels sit apart, each with its own blocks around it. one block belongs to both, and a pink knot
            line joins the two channels through it.
          </desc>
          <line className="knot" x1="150" y1="120" x2="320" y2="120" />
          <line className="knot" x1="320" y1="120" x2="490" y2="120" />
          <g>
            <circle className="blk" cx="92" cy="120" r="4" />
            <circle className="blk" cx="109" cy="79" r="4" />
            <circle className="blk" cx="150" cy="62" r="4" />
            <circle className="blk" cx="191" cy="79" r="4" />
            <circle className="blk" cx="191" cy="161" r="4" />
            <circle className="blk" cx="150" cy="178" r="4" />
            <circle className="blk" cx="109" cy="161" r="4" />
          </g>
          <g>
            <circle className="blk" cx="548" cy="120" r="4" />
            <circle className="blk" cx="531" cy="79" r="4" />
            <circle className="blk" cx="490" cy="62" r="4" />
            <circle className="blk" cx="449" cy="79" r="4" />
            <circle className="blk" cx="449" cy="161" r="4" />
            <circle className="blk" cx="490" cy="178" r="4" />
            <circle className="blk" cx="531" cy="161" r="4" />
          </g>
          <circle className="ch" cx="150" cy="120" r="16" />
          <circle className="ch" cx="490" cy="120" r="16" />
          <circle className="shared" cx="320" cy="120" r="7" />
          <text x="150" y="212">a channel</text>
          <text x="320" y="92">a shared block</text>
          <text x="490" y="212">a channel</text>
        </svg>
        <figcaption>
          the pink line is a knot. the more blocks two channels share, the thicker the line.
        </figcaption>
      </figure>

      <h3>the graph</h3>
      <ul className="glossary">
        <li>
          <span className="swatch ch" aria-hidden="true" />
          <span>
            <b>a channel</b> is a big dot. it is one of my collections on are.na, like soft computing or poetronics.
          </span>
        </li>
        <li>
          <span className="swatch blk" aria-hidden="true" />
          <span>
            <b>a block</b> is a small dot around its channel. it is one thing I saved: a link, an image, a note.
          </span>
        </li>
        <li>
          <span className="swatch knot" aria-hidden="true" />
          <span>
            <b>a knot</b> is a pink line between two channels that hold the same block.
          </span>
        </li>
        <li>
          <span className="swatch tl" aria-hidden="true" />
          <span>
            <b>the timeline</b> at the top left filters by the year each channel was made. drag the handles to narrow
            the map to a period.
          </span>
        </li>
      </ul>
      <p>hover a block to see it, and click a channel to open its page. the graph can be zoomed.</p>

      <h3>the index</h3>
      <p>
        every channel as a card, with its first blocks as thumbnails. search by name or description, or sort by
        the most recently updated, the most blocks, or alphabetically.
      </p>

      <h3>drift</h3>
      <p>
        one block at a time, moving on every twelve seconds. it mostly stays inside one channel, sometimes crosses
        a shared block into another, and now and then jumps somewhere unexpected. space pauses it, and the arrow
        keys step through by hand. turn on wander to let it follow threads into other people's channels.
      </p>

      <h3>other people</h3>
      <p>
        the graph only draws my own channels, so nothing else crowds the map. other people enter in two places:
        a channel page lists who else keeps its blocks, and drift can wander into their channels when you let it.
      </p>

      <h3>how it fits the practice</h3>
      <p>
        electrocute lab is about computing that is soft, handmade, and a little slower than the usual. the
        channels are where that work starts: references, textures, circuits, poems, and half-finished ideas
        that keep turning into one another. the knots show where two of those threads meet. a block that sits in
        both soft computing and tender circuits is a clue about what the next piece could be.
      </p>
      <p>
        the timeline shows how that thinking changed over the years, and the index is the easiest way to find a
        collection you half remember. drift is for the times you want to stop planning the route and just follow
        one thread.
      </p>

      <p>
        want a sample map of your own are.na? <a href="/try">make one here</a>. it's a work in progress.
      </p>

      <p className="sign">yafira</p>
    </article>
  )
}
