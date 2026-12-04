import EuroTechnicExtended from '@/fonts/EuroTechnicExtended'
import Eina from '@/fonts/Eina'
import VideoBackground from '@/components/Layout/VideoBackground'
import Inter from '@/fonts/Inter'
import PreviewBanner from '@/components/Layout/PreviewBanner'
import { draftMode } from 'next/headers'
import ScrollToTop from '@/components/ScrollToTop'
import SkipToMainContent from '@/components/SkipToMainContent'
import { videoPosterUrl } from '@/constants'
import { Suspense } from 'react'
import { preload } from 'react-dom'
import type { Viewport } from 'next'

// No colorScheme: 'dark' — elements relying on the default black text (privacy bar) would turn white
export const viewport: Viewport = {
  themeColor: '#27272a', // bg-zinc-800
}

export default async function Layout(
  {
    children, // will be a page or nested layout
  }: {
    children: React.ReactNode
  }
) {
  // The video poster is the LCP element; without this it is discovered only after hydration
  preload(videoPosterUrl, { as: 'image', fetchPriority: 'high' })
  return (
    <body className={`${EuroTechnicExtended.variable} ${Eina.variable} ${Inter.className} bg-zinc-800`}>
      <SkipToMainContent />
      <ScrollToTop />
      <script dangerouslySetInnerHTML={{__html: `document.body.classList.add('no-transition');`}}></script>
      {(await draftMode()).isEnabled && <Suspense><PreviewBanner /></Suspense>}
      <VideoBackground />
      {children}
      <script dangerouslySetInnerHTML={{__html: `window.addEventListener('load', function() { document.body.classList.remove('no-transition'); });`}}></script>
    </body>
  );
}