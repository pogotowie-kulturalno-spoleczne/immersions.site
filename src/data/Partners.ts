import FomoLogo from '../components/Logo/Partners/FomoLogoHover';
import FomoLogoHover from '../components/Logo/Partners/FomoLogoHover';
import MonumentLogo from '../components/Logo/Partners/MonumentLogoHover';
import MonumentLogoHover from '../components/Logo/Partners/MonumentLogoHover';
import GareLogo from '../components/Logo/Partners/GareLogoHover';
import GareLogoHover from '../components/Logo/Partners/GareLogoHover';
import UabNovistaLogo from '../components/Logo/Partners/UabNovistaLogoHover'
import UabNovistaLogoHover from '../components/Logo/Partners/UabNovistaLogoHover'
import ElectrumLogo from '@/components/Logo/Partners/ElectrumLogo';
import ElectrumLogoHover from '@/components/Logo/Partners/ElectrumLogoHover';

const ProjectPartners = [
  {
    slug: 'fomo',
    title: 'Fomo',
    href: 'https://www.facebook.com/FOMOklub/',
  },
  {
    slug: 'monument',
    title: 'Monument',
    href: 'https://mnmt.no/',
  },
  {
    slug: 'uab-novista',
    title: 'Uab Novista',
    href: 'https://www.mankablys.lt/',
  },
  {
    slug: 'gare-porto',
    title: 'Gare Porto',
    href: 'https://gareporto.com/',
  },
];

const StrategicPartners = [
  {
    slug: 'electrum',
    title: 'Electrum',
    href: 'https://electrum.pl/en/',
  }
];

const resolvePartnerComponent = (name: string, hover: boolean = true): any => {
  switch (name) {
    case 'electrum':
      return hover ? ElectrumLogoHover : ElectrumLogo;
    case 'fomo':
      return hover ? FomoLogoHover : FomoLogo;
    case 'monument':
      return hover ? MonumentLogoHover : MonumentLogo;
    case 'gare-porto':
      return {
        c: hover ? GareLogoHover : GareLogo,
        size: 'md:h-20 md:w-auto'
      };
    case 'uab-novista':
      return hover ? UabNovistaLogoHover : UabNovistaLogo;
  }
  return null;
};

export { ProjectPartners, StrategicPartners, resolvePartnerComponent };