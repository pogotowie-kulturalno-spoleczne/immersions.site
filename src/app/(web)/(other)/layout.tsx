import Footer from '@/components/Layout/Footer';
import Header from '@/components/Layout/Header';
import HeaderContainer from '@/components/Layout/Header/HeaderContainer';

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