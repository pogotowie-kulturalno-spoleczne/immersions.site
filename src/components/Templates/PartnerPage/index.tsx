'use client'

import PageTitle from '@/components/Content/PageTitle'
import TextSection from '@/components/Content/TextSection'
import Section from '@/components/Layout/Section'
import Main from '@/components/Layout/Section/Main'
import { usePageStore } from '@/data/store'
import { useEffect } from 'react'

export default function PartnerPage ({
  data,
}: {
  data: PartnerPage
}) {
  const setPageTitle = usePageStore((state) => state.setPageTitle)
  useEffect(() => setPageTitle(data.page?.title ?? 'Partners'), [])
  return (
    <Main className='mt-12'>
      <Section className='flex flex-col gap-y-4'>
        {data.page.content && <TextSection content={data.page.content} />}
        {data.partners && data.partners.map((partner, index) => (
          <div key={index} className='flex flex-col gap-y-4'>
            <PageTitle title={partner.title} />
            {partner.content && <TextSection content={partner.content} />}
          </div>
        ))}
        
      </Section>
    </Main>
  )
}
