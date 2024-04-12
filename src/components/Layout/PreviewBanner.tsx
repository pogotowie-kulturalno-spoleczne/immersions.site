'use client'

import { useSearchParams } from 'next/navigation'
import { defaultGutterClass } from '../constants'

const PreviewBanner = () => {
  const searchParams = useSearchParams()
  const redirectTo = typeof window !== 'undefined' ? window.location.href : false
  return (
    <>
      {searchParams.get('preview') !== 'true' && (
        <div className='fixed z-30 left-0 top-0 w-full bg-blue-900 py-2 text-offwhite'>
          <p className={`text-sm max-w-8xl mx-auto ${defaultGutterClass}`}>
            Just FYI – the changes you are currently viewing have not been published.{' '}
            <a href={`/api/exit-preview${redirectTo ? `?redirectTo=${redirectTo}` : ''}`}>
              Exit preview.
            </a>
          </p>
        </div>
      )}
    </>
  )
}

export default PreviewBanner
