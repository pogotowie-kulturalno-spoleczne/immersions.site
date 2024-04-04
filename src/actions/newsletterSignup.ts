'use server'
import { sanityFetch } from '@/studio/lib/fetch'
import { mailchimpConfigQuery } from '@/studio/lib/queries'
import { z } from 'zod'

const schema = z.object({
  email: z.string().email(),
})

const mailchimpApiConfig = async (): Promise<MailchimpConfig> => {
  const config = await sanityFetch<MailchimpConfigObject>({
    query: mailchimpConfigQuery,
    tags: ['settings'],
  })
  if (!config || !config?.mailchimpConfig) {
    throw new Error('Mailchimp config not found')
  }
  return config.mailchimpConfig
}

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
    const { listId, dataCenter, apiKey } = await mailchimpApiConfig()

    // https://mailchimp.com/developer/marketing/api/list-members/add-member-to-list/
    const result = await fetch(`https://${dataCenter}.api.mailchimp.com/3.0/lists/${listId}/members`, {
      method: 'POST',
      headers: {
        Authorization: `apikey ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email_address: email,
        status: 'pending',
      }),
    })

    if (!result.ok) {
      throw new Error('Could not add email to list')
    }

    return {
      message: '',
      success: true
    }
  } catch (error: any) {
    return {
      message: error.message ?? 'Mailchimp Error',
      success: false,
    }
  }
}