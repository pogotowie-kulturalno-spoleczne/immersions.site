'use client'

import PageTitle from '@/components/Content/PageTitle';
import Section from '@/components/Layout/Section';
import Main from '@/components/Layout/Section/Main';
import { usePageStore } from '@/data/store';
import { PortableText } from '@portabletext/react';
import { useEffect } from 'react';

export default function ActivityPage ({
  data,
}: {
  data: ActivityPage
}) {
  const setPageTitle = usePageStore((state) => state.setPageTitle)
  useEffect(() => setPageTitle(data.page?.title ?? 'Activities'), [data.page?.title, setPageTitle])
  return (
    <Main className='mt-12'>
      <Section className='flex flex-col gap-y-4'>
        {data.page?.title && <PageTitle title={data.page.title} />}
        {data.page?.content && <PortableText value={data.page.content} />}

        {data.activities && (
          <>
            <h2>Activities:</h2>
            {data.activities.map((activity, index) => (
              <div key={index}>
                {JSON.stringify(activity, null, 2)}
              </div>
            ))}
          </>
        )}
      </Section>
    </Main>
  )
}
