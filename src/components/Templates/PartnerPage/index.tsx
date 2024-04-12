'use client'

import PortableTextSection from '@/components/Content/PortableTextSection'
import Section from '@/components/Layout/Section'
import Main from '@/components/Layout/Section/Main'
import { usePageStore } from '@/data/store'
import { useEffect } from 'react'
import PartnerItem from './PartnerItem'

export default function PartnerPage ({
  data,
}: {
  data: PartnerPage
}) {
  const setPageTitle = usePageStore((state) => state.setPageTitle)
  useEffect(() => setPageTitle(data.page?.title ?? 'Partners'), [data.page?.title, setPageTitle])
  return (
    <Main className='mt-14 mb-20'>
      <Section>
        <div className='mx-auto w-full max-w-3xl flex flex-col gap-y-12 text-offwhite'>
          {data.page?.content && <PortableTextSection content={data.page.content} />}
          {(data.page.partners && data.page.partners.length > 0) && (
            <div className='flex flex-col'>
              {data.page.partners.map((partner, index) => <PartnerItem key={index} partner={partner} />)}
            </div>
          )}
        </div>        
      </Section>
    </Main>
  )
}
