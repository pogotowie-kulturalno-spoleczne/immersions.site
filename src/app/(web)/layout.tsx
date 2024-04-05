import EuroTechnicExtended from '@/fonts/EuroTechnicExtended';
import Eina from '@/fonts/Eina';
import VideoBackground from '@/components/Layout/VideoBackground';


export default function Layout({
  children, // will be a page or nested layout
}: {
  children: React.ReactNode
}) {
  return (
    <body className={`${EuroTechnicExtended.variable} ${Eina.variable} bg-pink-300 no-transition`}>
      <VideoBackground>
        {children}
      </VideoBackground>
      <script dangerouslySetInnerHTML={{__html: `window.addEventListener('load', function() { document.body.classList.remove('no-transition'); });`}}></script>
      <script defer data-domain="immersions.site" src="https://plausible.ichiva.no/js/script.js"></script>
    </body>
  )
}