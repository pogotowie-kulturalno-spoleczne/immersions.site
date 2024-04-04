import PageTitle from '@/components/Content/PageTitle';
import TextSection from '@/components/Content/TextSection';
import Section from '@/components/Layout/Section';
import Main from '@/components/Layout/Section/Main';
import { PortableText } from '@portabletext/react';

export default function SinglePartnerPage ({
  data,
}: {
  data: SinglePartnerPage
}) {
  return (
    <Main className='mt-12'>
      <Section className='flex flex-col gap-y-4'>
        {(data.page?.title || data.page?.longTitle) && (<PageTitle title={data.page.longTitle ?? data.page.title} />)}
        {data.page?.content && <TextSection content={data.page.content} />}
        {JSON.stringify(data.page, null, 2)}
      </Section>
    </Main>
  )
}