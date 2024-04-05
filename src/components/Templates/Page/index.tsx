
'use client'

import PageTitle from '@/components/Content/PageTitle'
import TextSection from '@/components/Content/TextSection'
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
  useEffect(() => setPageTitle(data.page?.title ?? ''), [])
  return (
    <Main className='mt-12'>
      <Section className='flex flex-col gap-y-4'>
        {data.page.content && (
          <TextSection content={data.page.content} />
        )}
      </Section>
    </Main>
  )
}

export default Page
