import { PortableText } from '@portabletext/react';

const EventPage = ({
  data,
}: {
  data: EventPage
}) => {
  return (
    <main>
      <div className="flex flex-col gap-section">
        {data.page?.title && (
          <h1>{data.page.title}</h1>
        )}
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
      </div>
    </main>
  )
}

export default EventPage
