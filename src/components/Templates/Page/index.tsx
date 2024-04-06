
'use client'

import PortableTextSection from '@/components/Content/PortableTextSection'
import Section from '@/components/Layout/Section'
import Main from '@/components/Layout/Section/Main'
import { usePageStore } from '@/data/store'
import { useEffect } from 'react'

const Page = ({
  data,
}: {
  data: PageWithExtras<Page>
}) => {
  const setPageTitle = usePageStore((state) => state.setPageTitle)
  useEffect(() => setPageTitle(data.page?.title ?? ''), [data.page?.title, setPageTitle])
  return (
    <Main className='mt-12'>
      <Section className='flex flex-col gap-y-4'>
        {data.page.content && (
          <PortableTextSection content={data.page.content} />
        )}
      </Section>
    </Main>
  )
}

export default Page
