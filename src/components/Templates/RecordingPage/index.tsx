'use client'

import PageTitle from '@/components/Content/PageTitle';
import TextSection from '@/components/Content/TextSection';
import Section from '@/components/Layout/Section';
import Main from '@/components/Layout/Section/Main';
import { usePageStore } from '@/data/store';
import { useEffect } from 'react';

export default function RecordingPage ({
  data,
}: {
  data: RecordingPage
}) {
  const setPageTitle = usePageStore((state) => state.setPageTitle)
  useEffect(() => setPageTitle(data.page.title ?? 'Recordings'), [])
  return (
    <Main className='mt-12'>
      <Section className='flex flex-col gap-y-4'>
        {data.page.title && <PageTitle title={data.page.title} />}
        {data.page.content && <TextSection content={data.page.content} />}

        {data.recordings && (
          <>
            <h2>Recordings:</h2>
            {data.recordings.map((recording, index) => (
              <div key={index}>
                {JSON.stringify(recording, null, 2)}
              </div>
            ))}
          </>
        )}
      </Section>
    </Main>
  )
}
