import { resolveHref } from '@/components/Content/helpers'
import { draftMode } from 'next/headers'
import { redirect } from 'next/navigation'

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const doc = searchParams.get('doc')
  const secret = searchParams.get('secret')
  const slug = searchParams.get('slug')

  if (secret === process.env.NEXT_PUBLIC_SANITY_PREVIEW_SECRET) {
    (await draftMode()).enable()
    const url = resolveHref({
      _type: doc ?? '',
      slug
    })
    const prewiewUrl = `${url}?preview=true`
    redirect(prewiewUrl)
  } else {
    if (secret !== process.env.NEXT_PUBLIC_SANITY_PREVIEW_SECRET || !slug) {
      return new Response('Invalid token', { status: 401 })
    }
  }
}
