import localFont from 'next/font/local'

const Eina = localFont({
  src: [
    {
      path: '../../public/fonts/Eina01-Light.woff2',
      weight: '300',
      style: 'normal',
    },
    {
      path: '../../public/fonts/Eina01-Regular.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../../public/fonts/Eina01-SemiBold.woff2',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../../public/fonts/Eina01-Bold.woff2',
      weight: '600',
      style: 'normal',
    },
  ],
  variable: '--font-eina'
})

export default Eina;