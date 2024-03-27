import EuroTechnicExtended from '@/fonts/EuroTechnicExtended';
import Eina from '@/fonts/Eina';

export default function Layout({
  children, // will be a page or nested layout
}: {
  children: React.ReactNode
}) {
  return (
    <body className={`${EuroTechnicExtended.variable} ${Eina.variable} no-transition`}>
      <main>      
        <div className='z-10 relative pointer-events-none'>
          {children}
        </div>
      </main>  
      <script dangerouslySetInnerHTML={{__html: `window.addEventListener('load', function() { document.body.classList.remove('no-transition'); });`}}></script>
      <script defer data-domain="immersions.site" src="https://plausible.ichiva.no/js/script.js"></script>
    </body>
  )
}