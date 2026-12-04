//import { revalidateTag, revalidatePath } from 'next/cache'
import { revalidateTag } from 'next/cache'
import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'
import { parseBody } from 'next-sanity/webhook'

export const dynamic = 'force-dynamic'
export const revalidate = 0;
const tags = ['frontPage', 'sitemap', 'eventPage', 'partnerPage', 'recordingPage', 'activityPage', 'pages', 'partnerPages', 'navigation', 'footer']

const revalidateAll = () => {
  // expire: 0 = purge immediately (webhook), not stale-while-revalidate
  tags.forEach((tag) => revalidateTag(tag, { expire: 0 }))
}

export async function POST(req: NextRequest) {
  try {
    const { isValidSignature, body } = await parseBody<BodyInit & { _type: string; slug?: Slug }>(
      req,
      process.env.SANITY_REVALIDATE_SECRET,
    )

    if (!isValidSignature) {
      const message = 'Invalid signature'
      return new Response(JSON.stringify({message, isValidSignature, body}), {status: 401})
    }

    if (!body?._type) {
      return new Response(body, {status: 400})
    }

    revalidateAll() // Revalidate everything on every change

    /*
    revalidateTag('sitemap') // Always invalidate the sitemap since some content has changed

    switch (body._type) {
      case 'settings':
        revalidateAll()
        break
      case 'activity':
      case 'activityPage':
        revalidateTag('activityPage')
        console.log(`Revalidated activity page`)
        break
      case 'event':
      case 'eventPage':
        revalidateTag('eventPage')
        console.log(`Revalidated event page`)
        break
      case 'recording':
      case 'recordingPage':
        revalidateTag('recordingPage')
        console.log(`Revalidated recording page`)
        break
      case 'frontPage':
        revalidateTag('frontPage')
        //revalidatePath('/')
        console.log(`Revalidated front-page`)
        break
      case 'partner':
        if (body.slug?.current) {
          revalidateTag(`partner-${body.slug.current}`)
          revalidateTag('partnerPage')
          //revalidatePath(body.slug.current)
          console.log(`Revalidated partner page with path ${body.slug.current}`)
        } else {
          console.log('No slug found in the partner page object')
        }
      case 'page':
        if (body.slug?.current) {
          revalidateTag(`page-${body.slug.current}`)
          //revalidatePath(body.slug.current)
          console.log(`Revalidated page with path ${body.slug.current}`)
        } else {
          console.log('No slug found in the page object')
        }
        break;
      default:
        revalidateTag(body._type)
        console.log(`Revalidated ${body._type}`)
        break;
    }
    */

    return NextResponse.json({
      status: 200,
      revalidated: true,
      now: Date.now(),
      body
    })
  } catch (err: unknown) {
    console.error(err)
    if (err instanceof Error) {
      return new Response(err.message, { status: 500 })
    }
    return new Response('Error', { status: 500 })
  }
}
