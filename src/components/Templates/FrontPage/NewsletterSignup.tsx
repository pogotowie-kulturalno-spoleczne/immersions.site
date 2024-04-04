'use client'

import { newsletterSignup } from '@/actions/newsletterSignup'
import { useDebounce } from '@/lib/useDebounce'
import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useFormState } from 'react-dom'

type Props = {
  className?: string
}

const initialState = {
  message: '',
  success: false,
}

export default function NewsletterSignup ({ className }: Props) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [state, formAction] = useFormState(newsletterSignup, initialState)
  const [success, setSuccess] = useState<boolean>(false)
  const [error, setError] = useState<string>('')
  const [hasFocus, setHasFocus] = useState<boolean>(false)
  const [hasValue, setHasValue] = useState<boolean>(false)
  const [value, setValue] = useState<string>('')
  const isDirty = useRef<boolean>(false)
  
  useEffect(() => {
    setSuccess(state.success)
    if (state.success) {
      inputRef.current?.blur()
      setValue('')
      setHasFocus(false)
      reset()
    } else {
      setError(state.message)
    }
  }, [state])

  const { debouncedCallback: reset } = useDebounce(() => {
    setHasFocus(false)
    setSuccess(false)
    setError('')
  }, 5000)

  useEffect(() => {
    setHasValue(value.length > 0)
    setError('')
    if (isDirty.current) {
      clear()
      setHasFocus(true)
    }
    if (value.length > 0) {
      isDirty.current = true
    }
  }, [value])
  
  const { debouncedCallback: maybeBlurDebounce, clear } = useDebounce(() => {
    if (value.length === 0) {
      setHasFocus(false)
      setError('')
    }
  }, 750)

  const maybeBlur = useCallback(() => {
    maybeBlurDebounce()
  }, [value])

  return (
    <form className={`${className}`} autoComplete="off" action={formAction}>
      <div className='flex flex-col justify-end'>
        <div className='relative'>
          <label htmlFor='email' className='sr-only'>Email</label>
          <input 
            onChange={(e) => setValue(e.target.value)}
            ref={inputRef}
            value={value}
            onFocus={() => setHasFocus(true)}
            onBlur={() => maybeBlur()}
            type='email' 
            id='email' 
            name='email' 
            required
            className={`${hasFocus ? 'pr-2.5 xxs:pr-4 xs:pr-44' : 'cursor-pointer'} text-sm xxs:text-base bg-transparent w-full rounded-full border-2 ${success ? 'border-green-300' : 'border-offwhite'} xs:min-w-72 placeholder:font-euro-technic-extended placeholder:uppercase placeholder:text-offwhite text-offwhite font-bold pl-2.5 xxs:pl-4 py-1`}
            placeholder={success ? '' : hasFocus ? 'Email' : 'Sign up for news'}
          />
          {success && (
            <div className='absolute top-0 right-1 bottom-0 left-1 flex items-center'>
              <div className='bg-transparent w-full text-sm xxs:text-base text-center font-euro-technic-extended uppercase text-green-300 font-bold px-2'>
                Success
              </div>
            </div>
          )}
          {!success && (
          <div className={`${hasFocus ? 'opacity-100' : 'opacity-0 pointer-events-none'} transition-opacity w-full pt-2 xs:pt-0 xs:w-auto xs:absolute top-0 right-1 bottom-0 flex items-center`}>
            <button 
              type='submit' 
              disabled={!hasValue} 
              className={`bg-transparent w-full cursor-pointer text-sm xxs:text-base disabled:opacity-50 rounded-full border-2 border-offwhite font-euro-technic-extended uppercase text-offwhite font-bold py-1 xs:py-0 px-2`}>
                Subscribe
            </button>
          </div>
          )}
        </div>
        {success && (
          <div className={`transition-all ease-in-out pt-2 w-full`}>
            <div className='border-green-300 border-2 px-4 py-1 text-green-300 text-center rounded-full'>
              Check your email to confirm your subscription
            </div>
          </div>
        )}
        <div className={`${error ? 'h-9' : 'h-0'} transition-all ease-in-out overflow-hidden flex items-end`}>
          <div className='bg-red-500 uppercase px-4 text-white rounded-full'>
            {error}
          </div>
        </div>
        <div className={`${hasFocus && !success ? 'h-8' : 'h-0'} transition-all ease-in-out overflow-hidden flex items-end`}>
          <Link className={`underline hover:no-underline text-offwhite`} href='/'>
            Read our privacy policy
          </Link>
        </div>
        
      </div>
    </form>
  )
}