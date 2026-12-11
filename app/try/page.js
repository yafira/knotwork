'use client'

import { useEffect, useState } from 'react'

// enter an are.na username, get a sample map of their public channels
export default function Try() {
  const [name, setName] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [cached, setCached] = useState(null)

  // a link from a map page can prefill the username
  useEffect(() => {
    const u = new URLSearchParams(window.location.search).get('u')
    if (u) setName(u)
  }, [])

  async function submit(e) {
    e.preventDefault()
    const user = name.trim().toLowerCase()
    if (!user) return
    setBusy(true)
    setError('')
    try {
      // the build waits on are.na, so this takes about a minute
      const res = await fetch('/api/map/' + encodeURIComponent(user), { method: 'POST' })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'something went wrong')
      if (data.cached) {
        setCached({ user, minutes: data.nextBuildIn })
        setBusy(false)
        return
      }
      window.location.href = '/u/' + user
    } catch (err) {
      setError(err.message)
      setBusy(false)
    }
  }

  return (
    <section className="map-page try">
      <h2>make a map of your are.na</h2>
      <p>enter your are.na username. this makes a sample map of your first 20 public channels. it's a work in progress, so expect rough edges.</p>
      <form onSubmit={submit}>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="your are.na username"
          aria-label="are.na username"
          disabled={busy}
        />
        <button type="submit" disabled={busy}>{busy ? 'reading channels…' : 'make map'}</button>
      </form>
      {busy && <p>this takes about a minute. keep this page open.</p>}
      {cached && (
        <p>
          a map for {cached.user} was built recently. a new sample can be made in {cached.minutes} min.{' '}
          <a href={'/u/' + cached.user}>view it</a>
        </p>
      )}
      {error && <p className="err">{error}</p>}
    </section>
  )
}
