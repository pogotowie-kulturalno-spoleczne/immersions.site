import { PortableText } from '@portabletext/react';

export default function SinglePartnerPage ({
  data,
}: {
  data: SinglePartnerPage
}) {
  return (
    <main>
      <div className="flex flex-col gap-section">
        {(data.page?.title || data.page?.longTitle) && (
          <h1>{data.page.longTitle ?? data.page.title}</h1>
        )}
        {data.page?.content && <PortableText value={data.page.content} />}
        {JSON.stringify(data.page, null, 2)}
      </div>
    </main>
  )
}