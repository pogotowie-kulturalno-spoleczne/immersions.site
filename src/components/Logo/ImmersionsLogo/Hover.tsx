import ImmersionsLogo from './index'
import ImmersionsLogoOutline from './Outline'

const ImmersionsLogoHover = (props: any) => {
  const { hover = 'solid', className = '' } = props;
  const a = 'group-hover:opacity-0';
  const b = 'absolute group-hover:opacity-100 opacity-0 top-0 right-0 bottom-0 left-0';
  return (
    <div className={`${className} relative group`}>
      <ImmersionsLogo className={`${className} group-hover:opacity-0`} />
      <ImmersionsLogoOutline className={`${className} absolute group-hover:opacity-100 opacity-0 top-0 right-0 bottom-0 left-0`} />
    </div>
  );
};

export default ImmersionsLogoHover