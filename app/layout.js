import './globals.css'
import { getSite } from '@/lib/arena'
import { SITE } from '@/lib/shared'
import Nav from '@/components/Nav'
import ThemeToggle from '@/components/ThemeToggle'

export const revalidate = 3600

export const metadata = {
  // set SITE_URL to the deployed address so the preview image gets a full link
  metadataBase: new URL(process.env.SITE_URL || 'http://localhost:3000'),
  title: { default: 'knotwork', template: '%s · knotwork' },
  description: 'a map of the channels yafira keeps on are.na'
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover'
}

export default async function RootLayout({ children }) {
  const site = await getSite()
  return (
    <html lang="en">
      <head>
        {/* set the saved theme before the first paint, so the page never flashes the wrong one */}
        <script
          dangerouslySetInnerHTML={{
            __html: "try{var t=localStorage.getItem('theme');if(t)document.documentElement.dataset.theme=t}catch(e){}"
          }}
        />
      </head>
      <body>
        <header className="bar">
          <h1><a href="/">knotwork</a></h1>
          <span className="counts">
            {site.name} @ electrocute lab · {site.channels.length} channels · {site.total} blocks
          </span>
          <span className="spacer" />
          <Nav />
          <ThemeToggle />
          <a className="out" href={SITE + '/' + site.user} target="_blank" rel="noopener">
            are.na ↗
          </a>
        </header>
        <main>{children}</main>
        <footer className="foot">
          crafted by <a href="https://electrocutelab.com" target="_blank" rel="noopener">electrocute lab</a>
        </footer>
      </body>
    </html>
  )
}
