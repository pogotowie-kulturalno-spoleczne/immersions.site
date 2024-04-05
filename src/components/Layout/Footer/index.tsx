import Link from 'next/link';
import { ProjectPartners, StrategicPartners, resolvePartnerComponent } from '@/data/Partners';
import { createElement, FC } from 'react';
import EuFundLogo from '@/components/Logo/EuFundLogo';
import EuFundLogoHover from '@/components/Logo/EuFundLogo/Hover';

type Props = {
  displayPartners?: boolean;
  displayFundingNoteLink?: boolean;
}

type Partner = {
  slug: string;
  title: string;
  href: string;
  target?: string;
}

export default function Footer(props: Props) {
  const { displayPartners = true, displayFundingNoteLink = true } = props;
  return (
    <footer className='max-w-7xl mx-auto px-6 xs:px-8 sm:px-14 pt-10 pb-14 pointer-events-auto'>
      <div className='flex flex-col lg:flex-row justify-between gap-y-12'>
        <div className='flex flex-col gap-y-3'>
          <Link href='https://culture.ec.europa.eu/creative-europe' className='-ml-[1px]' target='_blank'>
            <EuFundLogoHover className='h-14 xl:h-14 mx-auto sm:mx-0 max-w-full' />
          </Link>
          {displayFundingNoteLink && (
            <Link href="/eu-funding" className='block text-sm text-center sm:text-left text-lg sm:text- font-eina text-offwhite underline hover:no-underline -ml-[1px]'>Funding note</Link>
          )}
        </div>
        {displayPartners && (
          <div className='flex flex-col md:flex-row gap-y-10 gap-x-16 gap-y-12'>
            <div className='flex flex-col-reverse sm:flex-col gap-y-5'>
              <div className='flex flex-col sm:flex-row items-center sm:gap-x-12 gap-y-12 lg:gap-x-10 justify-between md:justify-normal'>
                {ProjectPartners.map((partner: Partner, i: number) => {
                  const component = resolvePartnerComponent(partner.slug);
                  if (component) {
                    return (
                      <Link key={`key-${i}`} href={partner.href} target={partner?.target || '_blank'} title={partner.title} className='w-full xs:w-1/2 sm:w-auto'>
                        { createElement<React.HTMLAttributes<HTMLElement>>((component?.c || component) as FC<React.HTMLAttributes<HTMLElement>>, { className: 'h-14 mx-auto' }) }
                      </Link>
                    );
                  }
                })}
              </div>
              <span className='text-center sm:text-left text-xl sm:text-sm text-offwhite font-eina text-offwhite'>Project partner{ ProjectPartners.length > 1 ? 's' : '' }</span>
            </div>
            <div className='flex flex-col-reverse sm:flex-col gap-y-5'>
              <div className='flex flex-col sm:flex-row items-center sm:gap-x-12 flex-wrap gap-y-12 lg:gap-x-10 md:justify-normal'>
                {StrategicPartners.map((partner: Partner, i: number) => {
                  const component = resolvePartnerComponent(partner.slug);
                  if (component) {
                    return (
                      <Link key={`key-${i}`} href={partner.href} target={partner?.target || '_blank'} title={partner.title} className='w-full xs:w-1/2 sm:w-auto'>
                        { createElement<React.HTMLAttributes<HTMLElement>>((component?.c || component) as FC<React.HTMLAttributes<HTMLElement>>, { className: 'h-14 mx-auto' }) }
                      </Link>
                    );
                  }
                })}
              </div>
              <a href='/strategic-partner-electrum' className='text-center underline hover:no-underline sm:text-left text-xl sm:text-sm text-offwhite font-eina text-offwhite'>Strategic partner{ StrategicPartners.length > 1 ? 's' : '' }</a>
            </div>
          </div>
        )}
      </div>
    </footer>
  );
}