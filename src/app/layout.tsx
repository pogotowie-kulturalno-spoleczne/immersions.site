import type { Metadata } from 'next'
import './styling/globals.css'
import { defaultDescription, defaultTitle } from '@/constants';

const language = 'en'
/*export const metadata: Metadata = {
  title: defaultTitle,
  description: defaultDescription,
}*/

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang={language}>
      {children}
    </html>
  )
}
