'use client'

import { newsletterSignup } from '@/actions/newsletterSignup'
import { useDebounce } from '@/lib/useDebounce'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useFormState } from 'react-dom'
import SubmitButton from './SubmitButton'
import ImmersionsLink from '@/components/Content/Link'

type Props = {
  className?: string
  privacyPolicyLink: Link
}

const initialState = {
  message: '',
  success: false,
}

export default function NewsletterSignup ({ className, privacyPolicyLink }: Props) {
  const inputRef = useRef<HTMLInputElement>(null)
  const didSubmit = useRef<boolean>(false)
  const waitTimeAfterSubmit = 5000
  const waitTimeAfterBlur = 750
  const [state, formAction] = useFormState(newsletterSignup, initialState)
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

  const errorHandler = useCallback((message: string) => {
    setError(message)
  }, [])

  const successHandler = useCallback(() => {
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

  const onSubmit = async (formData: FormData) => {
    didSubmit.current = true
    return formAction(formData)
  };

  // Post submit
  useEffect(() => {
    if (!didSubmit.current) return
    didSubmit.current = false
    setSuccess(state.success)
    if (state.success) {
      successHandler()
    } else {
      errorHandler(state.message)
    }
  }, [state, resetForm, successHandler, errorHandler])

  // Value changed
  useEffect(() => {
    if (value.length > 0) {
      isDirty.current = true
    }
    setHasValue(value.length > 0)
  }, [value])

  return (
    <form className={`${className}`} autoComplete="off" action={onSubmit}>
      <div className='flex flex-col justify-end'>
        <div className='relative'>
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
            className={`${hasFocus ? 'pr-2.5 xxs:pr-4 xs:pr-44' : 'cursor-pointer hover:bg-offwhite placeholder:hover:text-zinc-800'} transition-all text-sm xxs:text-base bg-transparent w-full rounded-full border-2 ${success ? 'border-green-300' : 'border-offwhite'} xs:min-w-72 placeholder:font-euro-technic-extended placeholder:uppercase placeholder:text-offwhite text-offwhite pl-2.5 xxs:pl-4 pb-1 pt-1.5`}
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
            <div className={`${hasFocus ? 'h-12 xs:opacity-100' : 'h-0 xs:opacity-0 pointer-events-none'} xs:h-auto overflow-hidden transition-all w-full xs:pt-0 xs:w-auto xs:absolute top-0 right-1 bottom-0 flex items-center`}>
              <SubmitButton disabled={!hasValue} />
            </div>
          )}
        </div>
        {success && (
          <div className={`transition-all ease-in-out pt-2 w-full`}>
            <div className='border-green-300 font-eina border-2 px-2 py-1 text-green-300 text-center rounded-full'>
              Check your email to confirm your subscription
            </div>
          </div>
        )}
        <div className={`${error ? 'min-h-8 xs:min-h-10' : 'min-h-0'} font-eina transition-all ease-in-out overflow-hidden flex items-end`}>
          <div className={`${error ? 'pt-1.5 pb-1' : ''} bg-red-500 uppercase px-4 text-white rounded-full w-full flex justify-center xs:justify-start xs:w-auto`}>
            {error}
          </div>
        </div>
        {privacyPolicyLink && (
          <div className={`${hasFocus && !success ? 'h-8' : 'h-0'} transition-all font-eina ease-in-out overflow-hidden flex items-end`}>
            <ImmersionsLink link={privacyPolicyLink} className={`underline hover:no-underline text-offwhite`}>
              Read our privacy policy
            </ImmersionsLink>
          </div>
        )}
      </div>
    </form>
  )
}