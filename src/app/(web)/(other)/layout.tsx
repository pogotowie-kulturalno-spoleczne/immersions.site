import Footer from '@/src/components/Layout/Footer';
import Header from '@/src/components/Layout/Header';
import HeaderContainer from '@/src/components/Layout/Header/HeaderContainer';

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