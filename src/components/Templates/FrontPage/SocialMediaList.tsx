import Section from '@/components/Layout/Section';
import { getSocialMediaItems } from '@/data/SocialMediaItems';
import Link from 'next/link';

type Props = {
  socialMediaLinks: SocialMediaLinks
}

export default function SocialMediaList({ socialMediaLinks }: Props) {
  const list = getSocialMediaItems(socialMediaLinks)
  return (
    <>
      {list.length > 0 && (
        <Section className='flex items-center pointer-events-auto'>
          <ul className='mx-auto md:border border-white/[.55] rounded-full gap-y-6 md:gap-y-0 xs:p-1 xl:p-3 transition-all flex flex-col md:flex-row items-center justify-between text-offwhite text-base xxs:text-xl xs:text-2xl md:text-sm lg:text-xl xl:text-2xl font-euro-technic-extended uppercase font-light'>
            {list.map((item: SocialMediaItem, i) => (
              <li key={`key-${i}`} className={`rounded-full border border-transparent hover:border-white/[.55]`}>
                <Link className='flex md:pb-2 md:pt-3 md:px-5' href={item.href} target='_blank'>{ item.title }</Link>
              </li>
            ))}
          </ul>
        </Section>
      )}
    </>
  )
}