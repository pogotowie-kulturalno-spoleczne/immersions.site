import { buildTitle, notFoundMetadata } from '@/helpers'
import { Metadata } from 'next'

export const generateMetadata = (): Metadata => notFoundMetadata()

export default async function NotFound() {
  return (
    <h1>Not Found</h1>
  )
}
