'use client'

import PortableTextSection from '@/components/Content/PortableTextSection';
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
  useEffect(() => setPageTitle(data.page.title ?? 'Recordings'), [data.page.title, setPageTitle])
  return (
    <Main className='mt-12'>
      <Section className='flex flex-col gap-y-4'>
        {data.page.content && <PortableTextSection content={data.page.content} />}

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
