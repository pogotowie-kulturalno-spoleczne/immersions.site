import PageTitle from '@/components/Content/PageTitle';
import Footer from '@/components/Layout/Footer';
import Header from '@/components/Layout/Header'
import HeaderContainer from '@/components/Layout/Header/HeaderContainer'
import Section from '@/components/Layout/Section';
import Main from '@/components/Layout/Section/Main';
import { defaultGutterClass } from '@/components/constants';
import { getLayoutData } from '@/data/layoutData';

export default async function NotFound() {
  const layoutData = await getLayoutData()
  return (
    <div className='relative z-10 min-h-screen flex flex-col gap-y-12'>
      <div>
        <HeaderContainer>
          <Header navigation={layoutData.navigation} title='' />
        </HeaderContainer>
        <Main className='mt-14'>
          <section className={`max-w-7xl w-full mx-auto ${defaultGutterClass} font-euro-technic-extended uppercase`}>
            <PageTitle className='text-xl xs:text-2xl sm:text-4xl mb-4'>404 Not Found</PageTitle>
            <div className='flex flex-col gap-y-2'>
              <PageTitle size={2} className='text-lg xs:text-xl sm:text-3xl'>We&apos;re sorry,</PageTitle>
              <p className='text-offwhite text-sm xs:text-base sm:text-xl'>but what you&apos;re looking for does not exist.</p>
            </div>
          </section>
        </Main>
      </div>
      <Footer className='flex-grow flex flex-col justify-end' data={layoutData.footer} />
    </div>
  )
}