import Spinner from '@/components/Icons/Spinner'
import { useFormStatus } from 'react-dom'

type Props = {
  disabled?: boolean
}
export default function SubmitButton({ disabled = false }: Props) {
  const { pending } = useFormStatus()
  return (
    <button 
      type='submit' 
      disabled={disabled} 
      className={`bg-transparent w-full relative cursor-pointer text-sm xxs:text-base disabled:opacity-50 rounded-full border-2 border-offwhite font-euro-technic-extended uppercase text-offwhite font-bold py-1 xs:py-0 px-2`}>
        <span className={`${pending ? 'opacity-0': ''}`}>Subscribe</span>
        {pending && (
          <div className='absolute flex items-center justify-center top-0 right-0 bottom-0 left-0'>
            <Spinner className='h-5 w-5 text-transparent fill-white' />
          </div>
        )}
    </button>
  )
}
