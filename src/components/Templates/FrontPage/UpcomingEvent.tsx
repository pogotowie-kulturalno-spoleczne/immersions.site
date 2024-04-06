import Section from '@/components/Layout/Section'

type Props = {
  event: EventDocument
}

export default function UpcomingEvent({ event }: Props) {
  return (
    <Section>
      {event && (
        <pre>{JSON.stringify({})}</pre>  
      )}
    </Section>
  )
}