import PageTitle from '@/components/Content/PageTitle'
import SlidedownContent from '@/components/Content/SlidedownContent'
import PlusMinusIcon from '@/components/Icons/PlusMinusIcon'
import { useEffect, useMemo, useState } from 'react'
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

const readOpenRows = (key: string): string[] => new URLSearchParams(window.location.search).get(key)?.split(',').filter(Boolean) ?? []

export default function CollapsibleRow({ id = '', persistState = false, persistStateKey = 'open', title, children, initiallyOpen = null, setOpen: setOpenParent }: Props) {
  const heightMargin = 50
  const identifier = useMemo(() => id ? `${id}` : slugify(title, { lower: true }), [id, title])

  const [open, setOpen] = useState<boolean>(initiallyOpen ?? false)
  const [restored, setRestored] = useState(false)

  // Read the URL after hydration: useSearchParams() would make the statically generated page render client-side only
  useEffect(() => {
    if (initiallyOpen === null && readOpenRows(persistStateKey).includes(identifier)) {
      setOpen(true)
    }
    setRestored(true)
  }, [initiallyOpen, persistStateKey, identifier])

  useEffect(() => {
    if (persistState && restored) {
      const rows = readOpenRows(persistStateKey).filter((row) => row !== identifier)
      if (open) rows.push(identifier)
      const url = new URL(window.location.href)
      if (rows.length > 0) url.searchParams.set(persistStateKey, rows.join(','))
      else url.searchParams.delete(persistStateKey)
      window.history.replaceState(window.history.state, '', url)
    }
    setOpenParent?.(open)
  }, [open, restored, setOpenParent, persistState, persistStateKey, identifier])
  return (
    <>
      <div className='ml-10 sm:ml-16 h-px border-t border-offwhite first:hidden'></div>
      <div className='flex flex-col gap-y-2 mt-4 mb-2'>
        <PageTitle size={2} className='text-xl sm:text-3xl lg:text-4xl'>
          <button type='button' className='flex flex-row gap-x-4 text-left uppercase' onClick={() => setOpen(!open)} aria-controls={identifier} aria-expanded={open}>
            <span aria-hidden='true' className='block w-6 sm:w-12'>
              <PlusMinusIcon open={open} className='w-6 h-6 sm:w-10 sm:h-10 fill-offwhite' />
            </span>
            <span>{title}</span>
          </button>
        </PageTitle>
        <SlidedownContent id={identifier} open={open} heightMargin={heightMargin}>
          <div className='mb-2 font-light pl-10 sm:pl-16 text-offwhite'>{children}</div>
        </SlidedownContent>
      </div>
    </>
  )
}