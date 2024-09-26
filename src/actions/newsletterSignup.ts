'use server'

import { getClient } from '@/lib/mailchimp'
import { z } from 'zod'

const schema = z.object({
  email: z.string().email(),
})

const getSignupFormUrl = async (listId: string): Promise<string | false> => {
  try {
    const { mailchimp } = await getClient()
    const signupForms = await mailchimp.lists.getListSignupForms(listId)
    const signupForm = signupForms?.signup_forms?.[0]
    return signupForm?.signup_form_url
  } catch(error) {
    return false;
  } 
}

export const newsletterSignup = async (formData: FormData): Promise<NewsletterSignupResult> => {  
  const email = formData.get('email')

  const validatedFields = schema.safeParse({
    email,
  })

  if (!validatedFields.success) {
    return {
      message: 'Invalid email',
      success: false,
    }
  }

  const { mailchimp, config } = await getClient()

  try {

    let response = await mailchimp.searchMembers.search(email)
    if (response?.exact_matches?.members?.filter((m: any) => m.status === 'subscribed').length > 0) {
      throw new Error('Email already signed up')
    }

    if (response?.exact_matches?.members?.filter((m: any) => m.status === 'pending').length > 0) {
      throw new Error('Email already signed up, check email to confirm')
    }

    response = await mailchimp.lists.addListMember(config.listId, {
      email_address: email,
      status: 'pending',
    })
    
    if (!response) {
      throw new Error('Could not add email to list')
    }

    return {
      message: '',
      success: true
    }
  } catch (error: any) {
    
    if (error?.response?.body.title === 'Forgotten Email Not Subscribed') {
      const signupFormUrl = await getSignupFormUrl(config.listId)
      if (signupFormUrl) {
        return {
          message: 'Email must resubscribe to list',
          resubscribeUrl: signupFormUrl,
          success: false,
        }
      } else {
        return {
          message: 'Email is permanently unsubscribed',
          success: false,
        }
      }
    }
    if (error?.response?.body.title === 'Member Exists') {
      return {
        message: 'Email already signed up',
        success: false,
      }
    }
    return {
      message: error.message ?? 'Mailchimp Error',
      success: false,
    }
  }
}