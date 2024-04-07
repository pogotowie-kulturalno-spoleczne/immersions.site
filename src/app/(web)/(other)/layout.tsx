import Footer from '@/components/Layout/Footer'
import Header from '@/components/Layout/Header'
import HeaderContainer from '@/components/Layout/Header/HeaderContainer'
import { getLayoutData } from '@/data/layoutData'

export default async function Layout({
  children, // will be a page or nested layout
}: {
  children: React.ReactNode
}) {
  const layoutData = await getLayoutData()
  return (
    <div className='relative z-10'>
      <HeaderContainer>
        <Header navigation={layoutData.navigation} />
      </HeaderContainer>
      {children}
      <Footer data={layoutData.footer} />
    </div>
  )
}