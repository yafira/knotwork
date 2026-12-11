import { ImageResponse } from 'next/og'

// the link preview image. next serves it at /opengraph-image
export const alt = 'knotwork, a network graph of how my are.na channels connect'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          width: '100%',
          height: '100%',
          padding: '80px',
          background: '#f7f3e4',
          color: '#3a2d62'
        }}
      >
        <div style={{ fontSize: 104, fontWeight: 600, letterSpacing: '-0.01em' }}>knotwork</div>
        <div style={{ fontSize: 36, color: '#7e72a8', marginTop: 20 }}>
          a network graph of how my are.na channels connect
        </div>
        <div style={{ display: 'flex', marginTop: 56, gap: 14 }}>
          <div style={{ width: 18, height: 18, borderRadius: 9, background: '#f6b8d1' }} />
          <div style={{ width: 18, height: 18, borderRadius: 9, background: '#3a2d62' }} />
          <div style={{ width: 18, height: 18, borderRadius: 9, background: '#c7b5f4' }} />
        </div>
      </div>
    ),
    size
  )
}
