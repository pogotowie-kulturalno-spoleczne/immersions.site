import Spinner from '@/components/Icons/Spinner'

type Props = {
  isPending: boolean
  className?: string
  disabled?: boolean
}

export default function SubmitButton({ isPending, className = '', disabled = false }: Props) {
  return (
    <button 
      type='submit' 
      disabled={disabled} 
      className={`${className} bg-transparent w-full relative cursor-pointer text-sm xxs:text-base disabled:opacity-50 rounded-full border-2 border-offwhite font-euro-technic-extended uppercase text-offwhite py-1 xs:py-0 px-2`}>
        <span className={`${isPending ? 'opacity-0': ''}`}>Subscribe</span>
        {isPending && (
          <div className='absolute flex items-center justify-center top-0 right-0 bottom-0 left-0'>
            <Spinner className='h-5 w-5 text-transparent fill-offwhite' />
          </div>
        )}
    </button>
  )
}
