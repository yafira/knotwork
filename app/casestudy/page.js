export const metadata = { title: 'case study' }

// how knotwork was made and why, written from the project itself
export default function CaseStudy() {
  return (
    <article className="page about">
      <h2>case study</h2>
      <p className="lead">
        a network graph of how my are.na channels connect.
      </p>

      <figure className="diagram">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/casestudy.gif"
          alt="the knotwork graph moving: channels as nodes, blocks around them, and pink knot lines where two channels share a block"
          style={{ width: '100%', height: 'auto', display: 'block' }}
        />
      </figure>

      <h3>the problem</h3>
      <p>
        are.na shows each channel as a list, so it's hard to see how my channels overlap, or which blocks keep
        turning up in more than one place.
      </p>

      <h3>the approach</h3>
      <p>
        it is a network graph: each channel is a node and each block a small dot around it. when two channels
        hold the same block, a pink line joins them, so shared blocks become knots. the layout is force-directed,
        so the nodes push apart and pull together until they settle, and it is drawn on canvas.
      </p>
      <p>
        a year timeline filters channels by the year they were made. a searchable index sorts them. channel pages
        show who else keeps each block. drift walks through one block at a time. data comes from the are.na API,
        cached hourly, with a snapshot for thumbnails.
      </p>

      <h3>the result</h3>
      <p>a live site that maps 26 channels and 972 blocks.</p>
      <p>
        <a href="/">open the graph</a> · <a href="https://github.com/yafira/knotwork">code</a>
      </p>
    </article>
  )
}
