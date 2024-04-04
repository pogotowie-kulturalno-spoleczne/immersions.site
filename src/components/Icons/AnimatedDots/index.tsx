import classNames from 'classnames';
import styling from './AnimatedDots.module.scss';

export default function AnimatedDots() {
  const dotCount = 3;
  return (
    <div className='flex flex-col gap-y-3 items-center'>
      {Array.from(Array(dotCount)).map((o, i) => (
        <span key={`key-${i}`} className={`${styling.dot} block border-white/[.55] w-4 h-4 border rounded-full`}></span>
      ))}
    </div>
  );
}