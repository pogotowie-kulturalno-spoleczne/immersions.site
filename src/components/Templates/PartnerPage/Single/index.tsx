'use client'

import PageTitle from '@/components/Content/PageTitle';
import PortableTextSection from '@/components/Content/PortableTextSection';
import Section from '@/components/Layout/Section';
import Main from '@/components/Layout/Section/Main';
import { usePageStore } from '@/data/store';
import { useEffect } from 'react';

export default function SinglePartnerPage ({
  data,
}: {
  data: SinglePartnerPage
}) {
  const setPageTitle = usePageStore((state) => state.setPageTitle)
  useEffect(() => setPageTitle(data.page.title ?? 'Partner'), [data.page.title, setPageTitle])
  return (
    <Main className='mt-12'>
      <Section className='flex flex-col gap-y-4'>
        {(data.page?.title || data.page?.longTitle) && (<PageTitle title={data.page.longTitle ?? data.page.title} />)}
        {data.page?.content && <PortableTextSection content={data.page.content} />}
        {JSON.stringify(data.page, null, 2)}
      </Section>
    </Main>
  )
}