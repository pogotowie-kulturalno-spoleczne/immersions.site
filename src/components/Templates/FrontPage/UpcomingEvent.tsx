import Section from '@/components/Layout/Section'
import EventCard from '../EventPage/EventCard'

type Props = {
  event: EventDocument
}

export default function UpcomingEvent({ event }: Props) {
  return (
    <Section>
      {event && (
        <EventCard title='Upcoming event' event={event} />
      )}
    </Section>
  )
}