import { PortableText } from '@portabletext/react';

export default function RecordingPage ({
  data,
}: {
  data: RecordingPage
}) {
  return (
    <main>
      <div className="flex flex-col gap-section">
        {data.page?.title && (
          <h1>{data.page.title}</h1>
        )}
        {data.page?.content && <PortableText value={data.page.content} />}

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
      </div>
    </main>
  )
}
