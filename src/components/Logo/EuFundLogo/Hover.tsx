import EuFundLogo from './index';
import EuFundLogoOutline from './Outline';
import classNames from 'classnames';

const EuFundLogoHover = (props: any) => {
  const { hover = 'solid', className = '' } = props;
  const a = 'group-hover:opacity-0 w-full';
  const b = 'absolute group-hover:opacity-100 opacity-0 top-0 right-0 bottom-0 left-0';
  return (
    <div className={classNames(className, 'relative group')}>
      <EuFundLogo className={classNames(className, hover === 'outline' ? b : a, 'fill-offwhite')} />
      <EuFundLogoOutline className={classNames(className, hover === 'outline' ? a : b, 'fill-offwhite')} />
    </div>
  );
};

export default EuFundLogoHover