import { ImageResponse } from 'next/og'

// the link preview image. next serves it at /opengraph-image
export const alt = 'knotwork, a map of the channels yafira keeps on are.na'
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
          background: '#f1eef6',
          color: '#241c36'
        }}
      >
        <div style={{ fontSize: 104, fontWeight: 600, letterSpacing: '-0.01em' }}>knotwork</div>
        <div style={{ fontSize: 36, color: '#6b6282', marginTop: 20 }}>
          a map of the channels yafira keeps on are.na
        </div>
        <div style={{ display: 'flex', marginTop: 56, gap: 14 }}>
          <div style={{ width: 18, height: 18, borderRadius: 9, background: '#cf3a8a' }} />
          <div style={{ width: 18, height: 18, borderRadius: 9, background: '#241c36' }} />
          <div style={{ width: 18, height: 18, borderRadius: 9, background: '#f3d3e5' }} />
        </div>
      </div>
    ),
    size
  )
}
