import NextLink from 'next/link'
import Link from '@/components/Content/Link'
import EuFundLogoHover from '@/components/Logo/EuFundLogo/Hover'
import LogoHover from './LogoHover'
import { hasLinkContent, resolveHref } from '@/components/Content/helpers'
import { Fragment, useMemo } from 'react'
import { defaultGutterClass } from '@/components/constants'

type Props = {
  data: FooterData
  className?: string
}

export default function Footer({ data, className = '' }: Props) {
  const partnersLink = resolveHref({ _type: 'partnerPage' })
  const hasPrivacyPolicyLink = data?.privacyPolicyLinkActive !== false &&data?.privacyPolicyLink && hasLinkContent(data.privacyPolicyLink)
  return (
    <footer className={`${className} pointer-events-auto`}>
      <div>
        <div className={`max-w-7xl mx-auto ${defaultGutterClass} pt-10 ${hasPrivacyPolicyLink ? 'pb-10' : 'pb-14'}`}>
          <div className='flex flex-col lg:flex-row justify-between gap-y-12'>
            <div className='flex flex-col gap-y-3'>
              <NextLink href='https://culture.ec.europa.eu/creative-europe' aria-label='Co-funded by the European Union – Creative Europe (opens in a new tab)' className='-ml-px' target='_blank'>
                <EuFundLogoHover className='h-14 xl:h-14 mx-auto sm:mx-0 max-w-full fill-offwhite' />
              </NextLink>
              {data?.fundingNoteLink && (
                <Link link={data.fundingNoteLink} className='block text-center sm:text-left text-lg sm:text-sm font-eina text-offwhite underline hover:no-underline -ml-px' />
              )}
            </div>
            {(data?.partners || data?.strategicPartners) && (
              <div className='flex flex-col md:flex-row gap-x-16 gap-y-12'>
                {data?.partners && (
                  <div className='flex flex-col-reverse sm:flex-col gap-y-5'>
                    <div className='flex flex-col sm:flex-row items-center sm:gap-x-12 gap-y-12 lg:gap-x-10 justify-between md:justify-normal'>
                      {data.partners.map((partner: SinglePartnerDocument, i: number) => (
                        <Fragment key={`key-${i}`}>
                          {partner?.logo?.asset && (
                            <NextLink href={partner?.url ?? ''} target='_blank'>
                              <LogoHover image={partner.logo.asset} hoverImage={partner?.logoHover?.asset} alt={partner?.title ?? 'Partner website'} className='h-14 w-auto' />
                            </NextLink>
                          )}
                        </Fragment>
                      ))}
                    </div>
                    {partnersLink && (
                      <div className='flex justify-center sm:justify-normal'>
                        <NextLink target='_self' href={partnersLink} className='text-center underline hover:no-underline sm:text-left text-xl sm:text-sm text-offwhite font-eina'>
                          Project partner{ data.partners.length > 1 ? 's' : '' }
                        </NextLink>
                      </div>
                    )}
                  </div>
                )}
                {data?.strategicPartners && (
                  <div className='flex flex-col-reverse sm:flex-col gap-y-5'>
                    <div className='flex flex-col sm:flex-row items-center sm:gap-x-12 flex-wrap gap-y-12 lg:gap-x-10 md:justify-normal'>
                      {data.strategicPartners.map((partner: StrategicPartner, i: number) => (
                        <Fragment key={`key-${i}`}>
                          {partner?.logo?.asset && (
                            <NextLink href={partner.url} target='_blank'>
                              <LogoHover image={partner.logo.asset} hoverImage={partner?.logoHover?.asset} alt={partner?.title ?? 'Partner website'} className='h-14 w-auto' />
                            </NextLink>
                          )}
                        </Fragment>
                      ))}
                    </div>
                    {data.strategicPartnersLink && (
                      <div className='flex justify-center sm:justify-normal'>
                        <Link link={data.strategicPartnersLink} className='text-center underline hover:no-underline sm:text-left text-xl sm:text-sm text-offwhite font-eina'>
                          Strategic partner{ data.strategicPartners.length > 1 ? 's' : '' }
                        </Link>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
        {hasPrivacyPolicyLink && (
          <div className='w-full bg-offwhite'>
            <div className={`max-w-7xl mx-auto text-center sm:text-left ${defaultGutterClass}`}>
              <Link link={data.privacyPolicyLink} className='w-full block px-4 sm:px-2 py-6 xs:py-4 sm:py-2 sm:inline-block sm:w-auto underline hover:no-underline uppercase' />
            </div>
          </div>
        )}
      </div>
    </footer>
  )
}