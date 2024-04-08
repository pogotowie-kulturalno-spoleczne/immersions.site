import PageTitle from '@/components/Content/PageTitle';
import Header from '@/components/Layout/Header'
import HeaderContainer from '@/components/Layout/Header/HeaderContainer'
import Section from '@/components/Layout/Section';
import Main from '@/components/Layout/Section/Main';
import { getNavigation } from '@/data/layoutData';

export default async function NotFound() {
  const navigation = await getNavigation()
  return (
    <div className='relative z-10'>
      <HeaderContainer>
        <Header navigation={navigation} title='' />
      </HeaderContainer>
      <Main className='mt-14'>
        <Section className='font-euro-technic-extended uppercase flex flex-col gap-y-4'>
          <PageTitle className='text-xl xs:text-2xl sm:text-4xl mb-4'>404 Not Found</PageTitle>
          <div className='flex flex-col gap-y-2'>
            <PageTitle size={2} className='text-lg xs:text-xl sm:text-3xl'>We&apos;re sorry,</PageTitle>
            <p className='text-offwhite text-sm xs:text-base sm:text-xl'>but what you&apos;re looking for does not exist.</p>
          </div>
        </Section>
      </Main>
    </div>
  )
}