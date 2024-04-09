'use client'

import PortableTextSection from '@/components/Content/PortableTextSection';
import Section from '@/components/Layout/Section';
import Main from '@/components/Layout/Section/Main';
import { usePageStore } from '@/data/store';
import { Fragment, useEffect } from 'react';
import CollapsibleRow from '../ActivityPage/CollapsibleRow';
import EventCard from './EventCard';

const EventPage = ({
  data,
}: {
  data: EventPage
}) => {
  const setPageTitle = usePageStore((state) => state.setPageTitle)
  useEffect(() => setPageTitle(data.page?.title ?? 'Events'), [data.page?.title, setPageTitle])
  return (
    <Main className='mt-14 mb-20'>
      <Section>
        <div className='mx-auto max-w-3xl flex flex-col gap-y-12'>
          {data.page?.content && <PortableTextSection content={data.page.content} />}
          <div className='flex flex-col'>
            <CollapsibleRow id='pastEvents' title='Past events'>
              {(data.pastEvents && data.pastEvents.length > 0) ? (
                <div className='my-8'>
                  {data.pastEvents.map((event: EventDocument, index: number) => (
                    <Fragment key={index}>
                      <div className='h-[1px] border-t border-offwhite first:hidden my-12'></div>
                      <EventCard event={event} />
                    </Fragment>
                  ))}
                </div>
              ) : (
                <p>No past events</p>
              )}
            </CollapsibleRow>
            <CollapsibleRow id='futureEvents' initiallyOpen={true} title='Upcoming events'>
              {(data.events && data.events.length > 0) ? (
                <div className='my-8'>
                  {data.events.map((event: EventDocument, index: number) => (
                    <Fragment key={index}>
                      <div className='h-[1px] border-t border-offwhite first:hidden my-12'></div>
                      <EventCard event={event} />
                    </Fragment>
                  ))}
                </div>
              ) : (
                <p>No future events</p>
              )}
            </CollapsibleRow>
          </div>
        </div>
      </Section>
    </Main>
  )
}

export default EventPage
