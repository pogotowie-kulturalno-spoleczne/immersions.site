'use client'

import { newsletterSignup } from '@/actions/newsletterSignup'
import { useDebounce } from '@/lib/useDebounce'
import { useCallback, useEffect, useRef, useState, useTransition } from 'react'
import SubmitButton from './SubmitButton'
import SlidedownContent from '@/components/Content/SlidedownContent'
import { hasContent } from '@/components/Content/helpers'
import { TypedObject } from '@portabletext/types'
import PortableTextSectionInner from '@/components/Content/PortableTextSection/Inner'

type Props = {
  className?: string
  privacyPolicyContent: TypedObject
  setOpen: (open: boolean) => void
}

export default function NewsletterSignup({ className, privacyPolicyContent, setOpen }: Props) {
  const inputRef = useRef<HTMLInputElement>(null)
  const waitTimeAfterSubmit = 5000
  const waitTimeAfterBlur = 750
  const [isPending, startTransition] = useTransition()
  const [success, setSuccess] = useState<boolean>(false)
  const [error, setError] = useState<string>('')
  const [hasFocus, setHasFocus] = useState<boolean>(false)
  const [hasValue, setHasValue] = useState<boolean>(false)
  const [value, setValue] = useState<string>('')
  const isDirty = useRef<boolean>(false)

  const { debouncedCallback: resetForm } = useDebounce(() => {
    setHasFocus(false)
    setSuccess(false)
    setValue('')
    resetError()
    isDirty.current = false
  }, waitTimeAfterSubmit)

  const { debouncedCallback: blurField, clear: clearBlurInterval } = useDebounce(() => {
    if (value.length === 0) {
      setHasFocus(false)
    }
  }, waitTimeAfterBlur)

  const resetError = useCallback(() => {
    setError('')
  }, [])

  const errorHandler = useCallback((state: NewsletterSignupResult) => {
    setError(state.message)
    if (state.resubscribeUrl) {
      setTimeout(() => {
        window.open(state.resubscribeUrl, '_blank')
      }, 2250)
    }
  }, [])

  const successHandler = useCallback(() => {
    setSuccess(true)
    setValue('')
    inputRef.current?.blur()
    resetForm()
  }, [resetForm])

  const focusField = useCallback(() => {
    clearBlurInterval()
    setHasFocus(true)
  }, [clearBlurInterval])

  const fieldChanged = useCallback((string: string) => {
    focusField()
    setValue(string)
  }, [focusField])  

  const onKeyDown = useCallback(() => {
    resetError()
  }, [resetError])

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    startTransition(async () => {
      const formData = new FormData(e.currentTarget)
      const state = await newsletterSignup(formData)
      if (state.success) {
        successHandler()
      } else {
        errorHandler(state)
      }
    })
  }

  useEffect(() => {
    setOpen(hasFocus)
  }, [hasFocus, setOpen])

  // Value changed
  useEffect(() => {
    if (value.length > 0) {
      isDirty.current = true
    }
    setHasValue(value.length > 0)
  }, [value])

  return (
    <form className={`${className}`} onSubmit={onSubmit}>
      <div className={`flex flex-col items-end ${hasFocus ? 'max-w-96' : 'max-w-72'} transition-all sm:pb-6 md:pb-14`}>
        <div className='relative w-full'>
          <label htmlFor='email' className='sr-only'>Email</label>
          <input 
            ref={inputRef}
            value={value}
            onKeyDown={() => onKeyDown()}
            onChange={(e) => fieldChanged(e.target.value)}
            onFocus={() => focusField()}
            onBlur={() => blurField()}
            type='email' 
            id='email' 
            name='email' 
            required
            autoComplete='email'
            spellCheck={false}
            aria-invalid={!!error}
            aria-describedby={error ? 'newsletter-error' : undefined}
            className={`${hasFocus ? 'px-4 w-full sm:pr-44' : 'sm:min-w-72 placeholder:text-center cursor-pointer hover:bg-offwhite hover:placeholder:text-zinc-800'} ${success ? 'border-green-300' : 'border-offwhite'} transition-all text-sm xxs:text-base bg-transparent rounded-full border-2 placeholder:font-euro-technic-extended placeholder:uppercase placeholder:text-offwhite text-offwhite w-full pb-1 pt-1.5`}
            placeholder={success ? '' : hasFocus ? 'Email' : 'Sign up for news'}
          />
          {success && (
            <div className='absolute top-0 right-1 bottom-0 left-1 flex items-center'>
              <div className='bg-transparent w-full text-sm xxs:text-base text-center font-euro-technic-extended uppercase text-green-300 px-2'>
                Success
              </div>
            </div>
          )}
          {!success && (
            <div className={`${hasFocus ? '' : 'opacity-0 pointer-events-none'} transition-opacity absolute top-0 right-1 bottom-0 hidden sm:flex items-center`}>
              <SubmitButton isPending={isPending} disabled={!hasValue} />
            </div>
          )}
        </div>
        <SlidedownContent open={!success && hasFocus} className='sm:hidden w-full'>
          <SubmitButton isPending={isPending} className='mt-2' disabled={!hasValue} />
        </SlidedownContent>
        <SlidedownContent className='w-full' open={success}>
          <div className='mt-2 border-green-300 font-eina border-2 px-2 py-1 text-green-300 text-xs sm:text-sm text-center rounded-full'>
            Check your email to confirm your subscription
          </div>
        </SlidedownContent>
        <SlidedownContent className='w-full' open={error ? true : false}>
          <div id='newsletter-error' className='mt-2 py-2 font-eina text-offwhite pt-1.5 pb-1 text-center sm:text-left px-4 bg-red-800 rounded-full uppercase'>
            {error}
          </div>
        </SlidedownContent>
        <p role='status' aria-live='polite' className='sr-only'>{error || (success ? 'Check your email to confirm your subscription' : '')}</p>
        {privacyPolicyContent && hasContent(privacyPolicyContent) && (
          <SlidedownContent className='w-full' open={hasFocus && !success}>
            <div className='mt-2 font-eina text-xs sm:text-sm text-offwhite'>
              <PortableTextSectionInner content={privacyPolicyContent} />
            </div>
          </SlidedownContent>
        )}
      </div>
    </form>
  )
}