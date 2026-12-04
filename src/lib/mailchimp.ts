import { client } from '@/studio/lib/client'
import { mailchimpConfigQuery } from '@/studio/lib/queries'
import mailchimp from '@mailchimp/mailchimp_marketing'

type MailchimpConfigObject = {
  mailchimpConfig: MailchimpConfig
}

const mailchimpApiConfig = async (): Promise<MailchimpConfig> => {
  const config = await client.fetch<MailchimpConfigObject>(mailchimpConfigQuery, {}, {
    next: {
      revalidate: 0,
    },
  })
  if (!config || !config?.mailchimpConfig) {
    throw new Error('Mailchimp config not found')
  }
  return config.mailchimpConfig
}

export const getClient = async (): Promise<any> => {
  const config = await mailchimpApiConfig()

  // Key lives in env, not Sanity: the dataset is publicly readable
  mailchimp.setConfig({
    apiKey: process.env.MAILCHIMP_API_KEY,
    server: config.dataCenter,
  })

  return { mailchimp, config }
}