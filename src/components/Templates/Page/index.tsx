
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
        <h1 className={`font-euro-technic-extended uppercase text-offwhite font-bold text-2xl xs:text-3xl sm:text-4xl xl:text-6xl 2xl:text-7xl`}>{data.page.title}</h1>
        {data.page.content && (
          <TextSection content={data.page.content} />
        )}
      </Section>
    </Main>
  )
}

export default Page
