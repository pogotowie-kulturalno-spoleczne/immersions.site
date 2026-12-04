import 'server-only'

import type { QueryParams } from '@sanity/client'
import { draftMode } from 'next/headers'

import { client } from './client'

export const token = process.env.SANITY_API_READ_TOKEN

const DEFAULT_PARAMS = {} as QueryParams
const DEFAULT_TAGS = [] as string[]

export async function sanityFetch<QueryResponse>({
  query,
  params = DEFAULT_PARAMS,
  tags = DEFAULT_TAGS,
  revalidate = false,
}: {
  query: string
  params?: QueryParams
  tags: string[]
  // Seconds; needed when the query depends on now() (upcoming events), since no webhook fires when time passes
  revalidate?: number | false
}): Promise<QueryResponse> {
  const isDraftMode = (await draftMode()).isEnabled
  if (isDraftMode && !token) {
    throw new Error(
      'The `SANITY_API_READ_TOKEN` environment variable is required.',
    )
  }

  return client.fetch<QueryResponse>(query, params, {
    ...(isDraftMode && {
      token: token,
      perspective: 'drafts',
    }),
    next: {
      revalidate: isDraftMode || process.env.NODE_ENV === 'development' ? 0 : revalidate,
      tags,
    },
  })
}
