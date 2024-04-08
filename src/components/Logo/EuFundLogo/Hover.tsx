import EuFundLogo from './index'
import EuFundLogoOutline from './Outline'

const EuFundLogoHover = (props: any) => {
  const { hover = 'solid', className = '' } = props;
  const a = 'group-hover:opacity-0';
  const b = 'absolute group-hover:opacity-100 opacity-0 top-0 right-0 bottom-0 left-0';
  return (
    <div className={`${className} relative group`}>
      <EuFundLogo className={`${className} ${hover === 'outline' ? b : a} fill-offwhite`} />
      <EuFundLogoOutline className={`${className} ${hover === 'outline' ? a : b} fill-offwhite`} />
    </div>
  );
};

export default EuFundLogoHover