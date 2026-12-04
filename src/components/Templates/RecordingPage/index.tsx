'use client'

import PortableTextSection from '@/components/Content/PortableTextSection'
import Section from '@/components/Layout/Section'
import Main from '@/components/Layout/Section/Main'
import { usePageStore } from '@/data/store'
import { useEffect } from 'react'
import RecordingCard from './RecordingCard'

export default function RecordingPage ({
  data,
}: {
  data: RecordingPage
}) {
  const setPageTitle = usePageStore((state) => state.setPageTitle)
  useEffect(() => setPageTitle(data.page?.title ?? 'Recordings'), [data.page?.title, setPageTitle])
  return (
    <Main className='mt-14 mb-20'>
      <h1 className='sr-only'>{data.page?.title ?? 'Recordings'}</h1>
      <Section>
        <div className='mx-auto w-full max-w-2xl flex flex-col gap-y-12'>
          {data.page?.content && <PortableTextSection content={data.page.content} />}
          {(data.recordings && data.recordings.length > 0) && (
            <div className='flex flex-col gap-y-10'>
              {data.recordings.map((recording, index) => (
                <RecordingCard key={index} recording={recording} />
              ))}
            </div>
          )}
        </div>
      </Section>
    </Main>
  )
}
