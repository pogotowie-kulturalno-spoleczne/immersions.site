import Footer from '@/components/Layout/Footer';
import Header from '@/components/Layout/Header';
import HeaderContainer from '@/components/Layout/Header/HeaderContainer';
import { getNavigation } from '@/data/navigation';

export default async function Layout({
  children, // will be a page or nested layout
}: {
  children: React.ReactNode
}) {
  const navigation = await getNavigation()
  return (
    <>
      <div className='relative z-10'>
        <HeaderContainer>
          <Header navigation={navigation} />
        </HeaderContainer>
        {children}
        <Footer />
      </div>
    </>
  )
}