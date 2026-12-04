import { createFileRoute } from '@tanstack/react-router'
import { ImageResponse } from '@vercel/og'

// Satori can't read woff2, so the OG renderer gets its own static fonts.
import jakarta400 from '@/assets/fonts/plus-jakarta-sans-400.ttf?inline'
import jakarta600 from '@/assets/fonts/plus-jakarta-sans-600.ttf?inline'

import { RESUME_DATA, SITE_URL } from '@/data/resume'

const fromDataUrl = (dataUrl: string) =>
  Buffer.from(dataUrl.slice(dataUrl.indexOf(',') + 1), 'base64')

const fonts = [
  { name: 'Jakarta', data: fromDataUrl(jakarta400), weight: 400 },
  { name: 'Jakarta', data: fromDataUrl(jakarta600), weight: 600 },
] as const

const INK = '#0a0a0a'
const MUTED = '#737373'
const LINE = '#e5e5e5'
const SKELETON = '#ebebeb'

const Bar = ({
  width,
  color = SKELETON,
  height = 10,
}: {
  width: number | string
  color?: string
  height?: number
}) => (
  <div
    style={{
      display: 'flex',
      width,
      height,
      borderRadius: 5,
      backgroundColor: color,
    }}
  />
)

// A miniature of the printed resume: name, contact, a job row with its
// dashed leader and date, then body lines. Cropped by the card's bottom edge.
const Sheet = () => (
  <div
    style={{
      position: 'absolute',
      left: 360,
      top: 396,
      width: 480,
      height: 320,
      display: 'flex',
      flexDirection: 'column',
      gap: 14,
      padding: '36px 40px',
      backgroundColor: '#ffffff',
      border: `1px solid ${LINE}`,
      borderRadius: 16,
      boxShadow: '0 -4px 32px rgba(0, 0, 0, 0.06)',
    }}
  >
    <Bar width={190} height={16} color={INK} />
    <Bar width={300} />
    <div
      style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 12 }}
    >
      <Bar width={120} height={12} color={INK} />
      <div
        style={{
          display: 'flex',
          flexGrow: 1,
          borderTop: `2px dashed ${LINE}`,
        }}
      />
      <Bar width={64} color="#d4d4d4" />
    </div>
    <Bar width="100%" />
    <Bar width="82%" />
    <Bar width="94%" />
    <Bar width="60%" />
  </div>
)

export const Route = createFileRoute('/og.png')({
  server: {
    handlers: {
      GET: () =>
        new ImageResponse(
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              width: '100%',
              height: '100%',
              paddingTop: 88,
              fontFamily: 'Jakarta',
              color: INK,
              backgroundColor: '#ffffff',
            }}
          >
            <span style={{ fontSize: 24, color: MUTED }}>
              {new URL(SITE_URL).host}
            </span>
            <span
              style={{
                marginTop: 32,
                fontSize: 76,
                fontWeight: 600,
                letterSpacing: '-0.02em',
              }}
            >
              {RESUME_DATA.name}
            </span>
            <span style={{ marginTop: 8, fontSize: 34, color: MUTED }}>
              {RESUME_DATA.title}
            </span>
            <Sheet />
          </div>,
          { width: 1200, height: 630, fonts: [...fonts] },
        ),
    },
  },
})
