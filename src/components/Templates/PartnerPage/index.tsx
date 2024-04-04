import PageTitle from '@/components/Content/PageTitle'
import TextSection from '@/components/Content/TextSection'
import Section from '@/components/Layout/Section'
import Main from '@/components/Layout/Section/Main'

export default function PartnerPage ({
  data,
}: {
  data: PartnerPage
}) {
  return (
    <Main className='mt-12'>
      <Section className='flex flex-col gap-y-4'>
        {data.page.title && <PageTitle title={data.page.title} />}
        {data.page.content && <TextSection content={data.page.content} />}
      </Section>
    </Main>
  )
}
