export const metadata = { title: 'about' }

// what each view shows and how the archive sits in the practice
export default function About() {
  return (
    <article className="page about">
      <h2>about</h2>
      <p>
        are.na shows a channel as a list. knotwork shows the same channels as a map, so you can see how they
        touch, and which ones keep returning to the same blocks.
      </p>

      <h3>the graph</h3>
      <ul>
        <li>
          <b>a channel</b> is a big dot. it is one of my collections on are.na, like soft computing or poetronics.
        </li>
        <li>
          <b>a block</b> is a small dot around its channel. it is one thing I saved: a link, an image, a note.
        </li>
        <li>
          <b>a knot</b> is a pink line between two channels that hold the same block. the more blocks they share,
          the thicker the line.
        </li>
        <li>
          <b>the timeline</b> at the top left filters by the year each channel was made. drag the two handles to
          narrow the map to a period.
        </li>
      </ul>
      <p>hover a block to see it, and click a channel to open its page. the graph is best with a mouse, and it can be zoomed.</p>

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

      <p className="sign">yafira</p>
    </article>
  )
}
