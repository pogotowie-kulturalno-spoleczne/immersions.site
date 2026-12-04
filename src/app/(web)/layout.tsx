import EuroTechnicExtended from '@/fonts/EuroTechnicExtended'
import Eina from '@/fonts/Eina'
import VideoBackground from '@/components/Layout/VideoBackground'
import Inter from '@/fonts/Inter'
import PreviewBanner from '@/components/Layout/PreviewBanner'
import { draftMode } from 'next/headers'
import ScrollToTop from '@/components/ScrollToTop'
import SkipToMainContent from '@/components/SkipToMainContent'
import { shouldAutoPlay } from '@/components/Layout/helpers'

export default async function Layout(
  {
    children, // will be a page or nested layout
  }: {
    children: React.ReactNode
  }
) {
  return (
    <body className={`${EuroTechnicExtended.variable} ${Eina.variable} ${Inter.className} bg-zinc-800`}>
      <SkipToMainContent />
      <ScrollToTop />
      <script dangerouslySetInnerHTML={{__html: `document.body.classList.add('no-transition');`}}></script>
      {(await draftMode()).isEnabled && <PreviewBanner />}
      <VideoBackground shouldAutoPlay={await shouldAutoPlay()} />
      {children}
      <script dangerouslySetInnerHTML={{__html: `window.addEventListener('load', function() { document.body.classList.remove('no-transition'); });`}}></script>
    </body>
  );
}