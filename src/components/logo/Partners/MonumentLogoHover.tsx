import MonumentLogoOutline from '@/src/components/Logo/Partners/MonumentLogoOutline';
import MonumentLogo from '@/src/components/Logo/Partners/MonumentLogo';
import classNames from 'classnames';

const MonumentLogoHover = (props: any) => {
  const { hover = 'solid', className = '' } = props;
  const a = 'group-hover:opacity-0 w-full';
  const b = 'absolute group-hover:opacity-100 opacity-0 top-0 right-0 bottom-0 left-0';
  return (
    <div className={classNames(className, 'relative group')}>
      <MonumentLogoOutline className={classNames(className, hover === 'outline' ? b : a, 'fill-offwhite')} />
      <MonumentLogo className={classNames(className, hover === 'outline' ? a : b, 'fill-offwhite')} />
    </div>
  );
};

export default MonumentLogoHover