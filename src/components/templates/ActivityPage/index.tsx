import { PortableText } from '@portabletext/react';

export default function ActivityPage ({
  data,
}: {
  data: ActivityPage
}) {
  return (
    <main>
      <div className="flex flex-col gap-section">
        {data.page?.title && (
          <h1>{data.page.title}</h1>
        )}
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
      </div>
    </main>
  )
}
