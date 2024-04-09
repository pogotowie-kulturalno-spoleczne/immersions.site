import EuFundLogo from './index'
import EuFundLogoOutline from './Outline'

type Props = {
  className?: string;
}

const EuFundLogoHover = ({ className }: Props) => {
  return (
    <div className={`${className} relative group`}>
      <EuFundLogo className={`${className} group-hover:opacity-0`} />
      <EuFundLogoOutline className={`${className} absolute group-hover:opacity-100 opacity-0 top-0 right-0 bottom-0 left-0`} />
    </div>
  );
};

export default EuFundLogoHover