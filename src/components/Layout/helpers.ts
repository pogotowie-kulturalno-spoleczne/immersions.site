import { cookies } from 'next/headers'

export const shouldAutoPlay = async (): Promise<boolean> => {
  const autoPlayValue = (await cookies()).get('shouldAutoPlay')
  return autoPlayValue?.value !== 'false'
}
