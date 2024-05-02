import PageTitle from '@/components/Content/PageTitle'
import SlidedownContent from '@/components/Content/SlidedownContent'
import PlusMinusIcon from '@/components/Icons/PlusMinusIcon'
import { useRouter, usePathname, useSearchParams } from 'next/navigation'
import path from 'path'
import { useCallback, useEffect, useMemo, useState } from 'react'
import slugify from 'slugify'

type Props = {
  id?: string|number
  title: string
  persistStateKey?: string
  children: React.ReactNode
  initiallyOpen?: boolean | null
  setOpen?: (open: boolean) => void
}



export default function CollapsibleRow({ id = '', persistStateKey = 'open', title, children, initiallyOpen = null, setOpen: setOpenParent }: Props) {
  const router = useRouter()
  const queryString = useSearchParams()
  const pathname = usePathname()
  
  const heightMargin = 50;
  const identifier = useMemo(() => `${id}` ?? slugify(title, { lower: true }), [id, title])

  const isOpen = useCallback((id: string | number, persistStateKey: string): boolean => {
    const existing = queryString.get(persistStateKey)?.split(',') ?? []
    console.log('existing', existing)
    return existing.includes(`${id}`)
  }, [id, persistStateKey, queryString])

  const addToQueryString = useCallback((id: string | number, persistStateKey: string) => {
    const existing = queryString.get(persistStateKey)?.split(',') ?? []
    if (!existing.includes(`${id}`)) {
      existing.push(`${id}`)
      setQueryString(existing)
    }
  }, [id, persistStateKey, queryString])

  const removeFromQueryString = useCallback((id: string | number, persistStateKey: string) => {
    const existing = queryString.get(persistStateKey)?.split(',') ?? []
    const updated = existing.filter((item) => item != `${id}`)
    setQueryString(updated)
  }, [id, persistStateKey, queryString])

  const setQueryString = useCallback((existing: string[]) => {
    const query = existing.length > 0 ? existing.join(',') : null
    router.push(`${pathname}${query ? `?${persistStateKey}=${query}` : ''}`)
  }, [id, persistStateKey, queryString])

  const [open, setOpen] = useState<boolean>(typeof initiallyOpen === 'boolean' ? initiallyOpen : isOpen(id, persistStateKey))

  useEffect(() => {
    if (id) {
      open ? addToQueryString(id, persistStateKey) : removeFromQueryString(id, persistStateKey)
    }
    if (setOpenParent) {
      setOpenParent(open)
    }
  }, [open, setOpenParent])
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