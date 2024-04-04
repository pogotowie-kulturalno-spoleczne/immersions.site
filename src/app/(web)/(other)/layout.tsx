import Footer from '@/src/components/layout/Footer';
import Header from '@/src/components/layout/Header';
import HeaderContainer from '@/src/components/layout/Header/HeaderContainer';

export default function Layout({
  children, // will be a page or nested layout
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <HeaderContainer>
        <Header />
      </HeaderContainer>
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