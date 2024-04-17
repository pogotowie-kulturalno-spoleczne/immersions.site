import { getVideoElement } from '@/components/Content/helpers'
import DotsIcon from '@/components/Icons/DotsIcon'
import { usePageStore } from '@/data/store'
import { useEffect, useState } from 'react'

type Props = {
  shouldAutoPlay: boolean
  data: FrontPage
}

export default function HeaderTextWithSymbol({ shouldAutoPlay, data }: Props) {
  const didAutoplay = usePageStore((state) => state.didAutoplay)

  const displayText = !shouldAutoPlay || didAutoplay === null || (shouldAutoPlay && didAutoplay === true)
  //const display = !shouldAutoPlay || didAutoplay === null || (shouldAutoPlay && didAutoplay === false)

  return (
    <>
      <div>
        <p>shouldAutoPlay: {shouldAutoPlay ? 'true' : 'false'}</p>
        <p>didAutoplay: {didAutoplay === null ? 'null' : (didAutoplay ? 'true' : 'false')}</p>
        <p>displayText: {displayText ? 'true' : 'false'}</p>
      </div>
      <div className={`${displayText ? '' : 'opacity-0'} duration-1000 transition-opacity flex flex-col-reverse sm:flex-row items-center gap-y-16 sm:gap-y-32 gap-x-12 justify-center`}>
        {data.page?.heading && (
          <div className='text-offwhite font-eina text-lg sm:text-xl xl:text-lg 2xl:text-xl uppercase text-center sm:text-right'>
            {data.page.heading}
          </div>
        )}
        <DotsIcon className='w-24 min-h-12 sm:w-32 fill-offwhite' />
      </div>
    </>
  )
}