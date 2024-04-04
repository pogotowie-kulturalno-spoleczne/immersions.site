import GareLogoOutline from '@/src/components/Logo/Partners/GareLogoOutline';
import GareLogo from '@/src/components/Logo/Partners/GareLogo';
import classNames from 'classnames';

const GareLogoHover = (props: any) => {
  const { hover = 'solid', className = '' } = props;
  const a = 'group-hover:opacity-0 w-full';
  const b = 'absolute group-hover:opacity-100 opacity-0 top-0 right-0 bottom-0 left-0';
  return (
    <div className={classNames(className, 'relative group')}>
      <GareLogoOutline className={classNames(className, hover === 'outline' ? b : a, 'fill-offwhite')} />
      <GareLogo className={classNames(className, hover === 'outline' ? a : b, 'fill-offwhite')} />
    </div>
  );
};

export default GareLogoHover