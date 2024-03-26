import localFont from 'next/font/local'

const EuroTechnicExtended = localFont({
  src: [
    {
      path: '../../public/fonts/EuroTechnicExtBold.woff2',
      weight: '600',
      style: 'normal',
    },
  ],
  variable: '--font-euro-technic-extended'
})

export default EuroTechnicExtended