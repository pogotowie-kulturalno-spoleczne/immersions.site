import EuroTechnicExtended from '@/fonts/EuroTechnicExtended';
import Eina from '@/fonts/Eina';
import VideoBackground from '@/components/layout/VideoBackground';


export default function Layout({
  children, // will be a page or nested layout
}: {
  children: React.ReactNode
}) {
  return (
    <body className={`${EuroTechnicExtended.variable} ${Eina.variable} no-transition`}>
      <div className='relative z-10'>
        {children}
      </div>
      <VideoBackground />
      <script dangerouslySetInnerHTML={{__html: `window.addEventListener('load', function() { document.body.classList.remove('no-transition'); });`}}></script>
      <script defer data-domain="immersions.site" src="https://plausible.ichiva.no/js/script.js"></script>
    </body>
  )
}