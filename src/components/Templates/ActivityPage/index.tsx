'use client'

import PortableTextSection from '@/components/Content/PortableTextSection';
import Section from '@/components/Layout/Section';
import Main from '@/components/Layout/Section/Main';
import CollapsibleRow from './CollapsibleRow';
import { usePageStore } from '@/data/store';
import { useEffect } from 'react';
import { hasContent } from '@/components/Content/helpers';
import { useSearchParams } from 'next/navigation';
import { scrollIntoView } from '@/helpers';

type Props = {
  data: ActivityPage
}

export default function ActivityPage ({ data }: Props) {
  const params = useSearchParams()
  const activeActivity = params.get('active')
  useEffect(() => {
    if (activeActivity) {
      const element = document.getElementById(`activity-${activeActivity}`)
      if (element) {
        scrollIntoView(element, 'center')
      }
    }
  }, [activeActivity])
  
  const setPageTitle = usePageStore((state) => state.setPageTitle)
  useEffect(() => setPageTitle(data.page?.title ?? 'Activities'), [data.page?.title, setPageTitle])
  return (
    <Main className='mt-14 mb-20'>
      <Section className='flex flex-col gap-y-4'>
        <div className='mx-auto w-full max-w-2xl flex flex-col gap-y-12'>
          {data.page?.content && <PortableTextSection content={data.page.content} />}
          {(data.activities && data.activities.length > 0) && (
            <div className='flex flex-col'>
              {data.activities.map((activity, index) => (
                <CollapsibleRow key={index} initiallyOpen={activity._id === activeActivity} id={`activity-${activity._id}`} title={activity.title}>
                  {activity.content && hasContent(activity.content) && <PortableTextSection textSize='small' fontWeight='normal' content={activity.content} />}
                </CollapsibleRow>
              ))}
            </div>
          )}
        </div>
      </Section>
    </Main>
  )
}