import { generateNotFoundMetadata } from '@/helpers'
import { Metadata } from 'next'

export const generateMetadata = (): Metadata => generateNotFoundMetadata()

export default async function NotFound() {
  return (
    <h1>Not Found</h1>
  )
}
