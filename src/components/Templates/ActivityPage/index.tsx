'use client'

import PortableTextSection from '@/components/Content/PortableTextSection'
import Section from '@/components/Layout/Section'
import Main from '@/components/Layout/Section/Main'
import CollapsibleRow from './CollapsibleRow'
import { usePageStore } from '@/data/store'
import { useEffect } from 'react'
import { hasContent } from '@/components/Content/helpers'
import ScrollToOpen from '@/components/ScrollToOpen'

type Props = {
  data: ActivityPage
}

export default function ActivityPage ({ data }: Props) {
  const setPageTitle = usePageStore((state) => state.setPageTitle)
  useEffect(() => setPageTitle(data.page?.title ?? 'Activities'), [data.page?.title, setPageTitle])
  return (
    <>
      <ScrollToOpen />
      <Main className='mt-14 mb-20'>
        <h1 className='sr-only'>{data.page?.title ?? 'Activities'}</h1>
        <Section className='flex flex-col gap-y-4'>
          <div className='mx-auto w-full max-w-2xl flex flex-col gap-y-12'>
            {data.page?.content && <PortableTextSection content={data.page.content} />}
            {(data.activities && data.activities.length > 0) && (
              <div className='flex flex-col'>
                {data.activities.map((activity, index) => (
                  <CollapsibleRow persistState={true} key={index} id={`activity-${activity._id}`} title={activity.title}>
                    {activity.content && hasContent(activity.content) && <PortableTextSection textSize='small' fontWeight='normal' content={activity.content} />}
                  </CollapsibleRow>
                ))}
              </div>
            )}
          </div>
        </Section>
      </Main>
    </>
  )
}