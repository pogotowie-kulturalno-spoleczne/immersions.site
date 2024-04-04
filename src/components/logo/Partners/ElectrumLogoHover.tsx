import ElectrumLogoOutline from '@/src/components/Logo/Partners/ElectrumLogoOutline';
import ElectrumLogo from '@/src/components/Logo/Partners/ElectrumLogo';
import classNames from 'classnames';

const ElectrumLogoHover = (props: any) => {
  const { hover = 'solid', className = '' } = props;
  const a = 'group-hover:opacity-0 w-full';
  const b = 'absolute group-hover:opacity-100 opacity-0 top-0 right-0 bottom-0 left-0';
  return (
    <div className={classNames(className, 'relative group')}>
      <ElectrumLogoOutline className={classNames(className, hover === 'outline' ? b : a, 'fill-offwhite')} />
      <ElectrumLogo className={classNames(className, hover === 'outline' ? a : b, 'fill-offwhite')} />
    </div>
  );
};

export default ElectrumLogoHover