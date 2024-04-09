import ImmersionsLogo from './index'
import ImmersionsLogoOutline from './Outline'

type Props = {
  className?: string;
}

const ImmersionsLogoHover = ({ className = '' }: Props) => {
  return (
    <div className={`${className} relative group`}>
      <ImmersionsLogo className={`${className} group-hover:opacity-0`} />
      <ImmersionsLogoOutline className={`${className} absolute group-hover:opacity-100 opacity-0 top-0 right-0 bottom-0 left-0`} />
    </div>
  );
};

export default ImmersionsLogoHover