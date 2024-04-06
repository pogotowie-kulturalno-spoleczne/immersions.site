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

  mailchimp.setConfig({
    apiKey: config.apiKey,
    server: config.dataCenter,
  })

  return { mailchimp, config }
}