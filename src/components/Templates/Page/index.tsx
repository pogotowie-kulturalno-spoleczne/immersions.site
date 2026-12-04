
'use client'

import PortableTextSection from '@/components/Content/PortableTextSection'
import Section from '@/components/Layout/Section'
import Main from '@/components/Layout/Section/Main'
import { usePageStore } from '@/data/store'
import { useEffect } from 'react'

const Page = ({
  data,
}: {
  data: DynamicPage
}) => {
  const setPageTitle = usePageStore((state) => state.setPageTitle)
  useEffect(() => setPageTitle(data.page?.title ?? ''), [data.page?.title, setPageTitle])
  return (
    <Main className='mt-14 mb-20'>
      <h1 className='sr-only'>{data.page?.title}</h1>
      <Section className='flex flex-col gap-y-4'>
        <div className='mx-auto w-full max-w-4xl'>
          {data.page?.content && (
            <PortableTextSection content={data.page.content} />
          )}
        </div>
      </Section>
    </Main>
  )
}

export default Page
