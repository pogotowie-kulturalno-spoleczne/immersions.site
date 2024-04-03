import { buildTitle } from '@/helpers'
import { Metadata } from 'next'

export const metadata: Metadata = { title: buildTitle('Could not find page') }

export default async function NotFound() {
  return (
    <h1>Not Found</h1>
  )
}
