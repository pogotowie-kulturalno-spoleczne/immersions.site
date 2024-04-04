'use server'
import { getClient } from '@/lib/mailchimp'
import { z } from 'zod'

const schema = z.object({
  email: z.string().email(),
})



export const newsletterSignup = async (prevState: any, formData: FormData) => {  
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

  try {
    const { mailchimp, config } = await getClient()

    let response = await mailchimp.searchMembers.search(email);
    if (response?.exact_matches?.total_items > 0) {
      throw new Error('Email already signed up')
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