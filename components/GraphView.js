'use client'

import { useEffect, useRef, useState } from 'react'
import { createGraph } from '@/lib/graph'
import Drawer from '@/components/Drawer'
import { fetchPage } from '@/components/Blocks'

// whether other people's channels are showing. remembered per browser
function readOthers() {
  try {
    return localStorage.getItem('show-others') !== '0'
  } catch (err) {
    return true
  }
}

// the open channel lives in the url as ?c=slug so a link to it can be shared
function slugFromUrl() {
  return new URLSearchParams(location.search).get('c')
}

// the year a channel was made, from its created date
function yearOf(c) {
  return +(c.c || '').slice(0, 4) || null
}

export default function GraphView({ site, name = 'knotwork', base = '/' }) {
  const canvasRef = useRef(null)
  const peekRef = useRef(null)
  const graph = useRef(null)
  const [open, setOpen] = useState(null)
  const [others, setOthers] = useState(true)
  const hasOthers = site.outside && site.outside.length > 0

  // the timeline: channels by the year they were made
  const years = site.channels.map(yearOf).filter(Boolean)
  const lo = years.length ? Math.min(...years) : 0
  const hi = years.length ? Math.max(...years) : 0
  const [from, setFrom] = useState(lo)
  const [to, setTo] = useState(hi)
  const perYear = []
  for (let y = lo; y <= hi; y++) perYear.push(years.filter((v) => v === y).length)
  const most = Math.max(1, ...perYear)
  const shown = site.channels.filter((c) => {
    const y = yearOf(c)
    return y && y >= from && y <= to
  }).length

  // move both ends together so from never passes to, then redraw the graph
  function setYears(f, t) {
    setFrom(f)
    setTo(t)
    if (graph.current) graph.current.setRange(f === lo && t === hi ? null : [f, t])
  }

  function zoom(factor) {
    if (graph.current) graph.current.zoom(factor)
  }

  function show(slug) {
    const url = (slug ? base + '?c=' + slug : base) || '/'
    if (location.pathname + location.search !== url) history.pushState(null, '', url)
    setOpen(slug)
  }

  useEffect(() => {
    graph.current = createGraph({
      canvas: canvasRef.current,
      peek: peekRef.current,
      // the center node is the site itself, so it carries the site's name
      name,
      channels: site.channels,
      threads: site.threads,
      outside: site.outside || [],
      showOutside: readOthers(),
      onOpen: show,
      loadPage: fetchPage
    })
    setOthers(readOthers())
    const back = () => setOpen(slugFromUrl())
    addEventListener('popstate', back)
    back()
    return () => {
      removeEventListener('popstate', back)
      graph.current.destroy()
      graph.current = null
    }
  }, [])

  useEffect(() => {
    if (graph.current) graph.current.select(open)
  }, [open])

  function toggleOthers() {
    const next = !others
    setOthers(next)
    try { localStorage.setItem('show-others', next ? '1' : '0') } catch (err) {}
    if (graph.current) graph.current.setOutside(next)
  }

  return (
    <section className="graph" aria-label="graph of channels">
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="a graph with a node for each channel, a smaller node for each block inside it, and hollow nodes for other people\'s channels that hold the same blocks. the index view lists the channels as links."
      />
      {hi > lo && (
        <div className="timeline">
          <div className="bars" aria-hidden="true">
            {perYear.map((n, i) => {
              const y = lo + i
              return (
                <i
                  key={y}
                  className={y >= from && y <= to ? 'on' : ''}
                  style={{ height: Math.max(2, (n / most) * 100) + '%', animationDelay: i * 40 + 'ms' }}
                />
              )
            })}
          </div>
          <div className="years">
            <label>
              from {from}
              <input
                type="range"
                min={lo}
                max={hi}
                value={from}
                aria-label="from year"
                onChange={(e) => setYears(Math.min(+e.target.value, to), to)}
              />
            </label>
            <label>
              to {to}
              <input
                type="range"
                min={lo}
                max={hi}
                value={to}
                aria-label="to year"
                onChange={(e) => setYears(from, Math.max(+e.target.value, from))}
              />
            </label>
          </div>
          <p className="count">
            {shown} of {site.channels.length} channels made {from === to ? 'in ' + from : from + ' to ' + to}
          </p>
        </div>
      )}
      <div className="zoom">
        <button onClick={() => zoom(1.25)} aria-label="zoom in">+</button>
        <button onClick={() => zoom(0.8)} aria-label="zoom out">−</button>
      </div>
      <div className="legend">
        <span>
          <i className="dot big" />
          channel
        </span>
        <span>
          <i className="dot" />
          block inside it
        </span>
        <span>
          <i className="key pink" />
          my channels that share blocks
        </span>
        {hasOthers && (
          <button className="others" aria-pressed={others} onClick={toggleOthers}>
            <i className="dot hollow" />
            other people's channels holding my blocks
            <em>{others ? 'on' : 'off'}</em>
          </button>
        )}
        <span className="hint">drag to move · scroll to zoom · click a node</span>
      </div>
      <div className="peek" ref={peekRef} hidden>
        <img alt="" hidden />
        <b />
        <span />
        <span className="links">
          <a className="out" target="_blank" rel="noopener" hidden>
            open on are.na ↗
          </a>
          <a className="drift" hidden>
            drift from here
          </a>
        </span>
      </div>
      {open && (
        <Drawer
          site={site}
          slug={open}
          onOpen={show}
          onClose={() => show(null)}
        />
      )}
    </section>
  )
}
