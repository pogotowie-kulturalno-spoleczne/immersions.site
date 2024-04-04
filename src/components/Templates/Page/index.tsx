
import PageTitle from '@/components/Content/PageTitle';
import TextSection from '../../Content/TextSection';
import Section from '../../Layout/Section';
import Main from '../../Layout/Section/Main';

const Page = ({
  data,
}: {
  data: PageWithExtras<Page>
}) => {
  return (
    <Main className='mt-12'>
      <Section className='flex flex-col gap-y-4'>
        {data.page.title && <PageTitle title={data.page.title} />}
        {data.page.content && (
          <TextSection content={data.page.content} />
        )}
      </Section>
    </Main>
  )
}

export default Page
