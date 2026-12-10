export const metadata = { title: 'about' }

// a short note on what the graph shows and how it sits in the practice
export default function About() {
  return (
    <article className="page about">
      <h2>about</h2>
      <p>
        are.na shows a channel as a list. knotwork shows the same channels as a graph, so you can see how they
        touch.
      </p>
      <h3>the connections</h3>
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
          <b>a hollow dot</b> is another person's channel that holds blocks I also saved. I turned these off on
          the graph, so only my own channels show there now.
        </li>
      </ul>
      <h3>how it fits the practice</h3>
      <p>
        electrocute lab is about computing that is soft, handmade, and a little slower than the usual. the
        channels are where that work starts: references, textures, circuits, poems, and half-finished ideas
        that keep turning into one another. the knots show where two of those threads meet. a block that sits in
        both soft computing and tender circuits is a clue about what the next piece could be.
      </p>
      <p>
        the graph is also a way of looking at the archive as a whole. the timeline shows when each channel was
        made, and the index lets you search the channels by name. drift moves through one block at a time, so you
        can follow a thread without planning the route.
      </p>
      <p className="sign">yafira</p>
    </article>
  )
}
