'use client'

import PageTitle from '@/components/Content/PageTitle';
import Section from '@/components/Layout/Section';
import Main from '@/components/Layout/Section/Main';
import { usePageStore } from '@/data/store';
import { PortableText } from '@portabletext/react';
import { useEffect } from 'react';

const EventPage = ({
  data,
}: {
  data: EventPage
}) => {
  const setPageTitle = usePageStore((state) => state.setPageTitle)
  useEffect(() => setPageTitle(data.page?.title ?? 'Events'), [])
  return (
    <Main className='mt-12'>
      <Section className='flex flex-col gap-y-4'>
        {data.page?.title && <PageTitle title={data.page?.title} />}
        {data.page?.content && <PortableText value={data.page.content} />}

        {data.events && (
          <>
            <h2>Upcoming Events:</h2>
            {data.events.map((event, index) => (
              <div key={index}>
                {JSON.stringify(event, null, 2)}
              </div>
            ))}
          </>
        )}

        {data.pastEvents && (
          <>
            <h2>Past Events:</h2>
            {data.pastEvents.map((event, index) => (
              <div key={index}>
                {JSON.stringify(event, null, 2)}
              </div>
            ))}
          </>
        )}
      </Section>
    </Main>
  )
}

export default EventPage
