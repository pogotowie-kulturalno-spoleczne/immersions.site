import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';

export default function Layout({
  children, // will be a page or nested layout
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <Header />
      <main>
        {children}
        {/*
        <div className='z-10 relative pointer-events-none'>
          {children}
        </div>
        */}
      </main>
      <Footer />
    </>
  )
}