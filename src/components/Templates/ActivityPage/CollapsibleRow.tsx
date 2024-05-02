import PageTitle from '@/components/Content/PageTitle'
import SlidedownContent from '@/components/Content/SlidedownContent'
import PlusMinusIcon from '@/components/Icons/PlusMinusIcon'
import { useRouter, usePathname, useSearchParams } from 'next/navigation'
import { useCallback, useEffect, useMemo, useState } from 'react'
import slugify from 'slugify'

type Props = {
  id?: string|number
  title: string
  persistState?: boolean
  persistStateKey?: string
  children: React.ReactNode
  initiallyOpen?: boolean | null
  setOpen?: (open: boolean) => void
}

export default function CollapsibleRow({ id = '', persistState = false, persistStateKey = 'open', title, children, initiallyOpen = null, setOpen: setOpenParent }: Props) {
  const router = useRouter()
  const queryString = useSearchParams()
  const pathname = usePathname()
  
  const heightMargin = 50;
  const identifier = useMemo(() => id ? `${id}` : slugify(title, { lower: true }), [id, title])

  const isOpen = useCallback((): boolean => {
    return (queryString.get(persistStateKey)?.split(',') ?? []).includes(`${identifier}`)
  }, [identifier, persistStateKey, queryString])

  const setQueryString = useCallback((existing: string[]) => {
    const query = existing.length > 0 ? existing.join(',') : null
    router.replace(`${pathname}${query ? `?${persistStateKey}=${query}` : ''}`, { scroll: false })
  }, [pathname, router, persistStateKey])

  const addToQueryString = useCallback(() => {
    const existing = queryString.get(persistStateKey)?.split(',') ?? []
    if (!existing.includes(`${identifier}`)) {
      existing.push(`${identifier}`)
      setQueryString(existing)
    }
  }, [identifier, persistStateKey, queryString, setQueryString])

  const removeFromQueryString = useCallback(() => {
    const existing = queryString.get(persistStateKey)?.split(',') ?? []
    const updated = existing.filter((item) => item != `${identifier}`)
    setQueryString(updated)
  }, [identifier, persistStateKey, queryString, setQueryString])

  

  const [open, setOpen] = useState<boolean>(typeof initiallyOpen === 'boolean' ? initiallyOpen : isOpen())

  useEffect(() => {
    if (persistState) {
      open ? addToQueryString() : removeFromQueryString()
    }
    if (setOpenParent) {
      setOpenParent(open)
    }
  }, [open, setOpenParent, persistState, addToQueryString, removeFromQueryString])
  return (
    <>
      <div className='ml-10 sm:ml-16 h-[1px] border-t border-offwhite first:hidden'></div>
      <div className='flex flex-col gap-y-2 mt-4 mb-2'>
        <button className='flex flex-row gap-x-4' onClick={() => setOpen(!open)} aria-controls={identifier} aria-expanded={open}>
          <div className='w-6 sm:w-12'>
            <PlusMinusIcon open={open} className='w-6 h-6 sm:w-10 sm:h-10 fill-offwhite' />
          </div>
          <PageTitle size={2} className='text-left text-xl sm:text-3xl lg:text-4xl'>
            {title}
          </PageTitle>
        </button>
        <SlidedownContent id={identifier} open={open} heightMargin={heightMargin}>
          <div className='mb-2 font-light pl-10 sm:pl-16 text-offwhite'>{children}</div>
        </SlidedownContent>
      </div>
    </>
  )
}