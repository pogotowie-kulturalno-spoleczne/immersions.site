import Section from '@/components/Layout/Section'
import EventCard from '../EventPage/EventCard'

type Props = {
  event: EventDocument
}

export default function UpcomingEvent({ event }: Props) {
  return (
    <>
      {event && (
        <Section>
          <EventCard className='mx-auto max-w-2xl' title='Upcoming event' event={event} />
        </Section>
      )}
    </>
  )
}