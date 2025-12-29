import { Sparkles } from 'lucide-react';

interface ExpBarProps {
  current: number;
  required: number;
}

export function ExpBar({ current, required }: ExpBarProps) {
  const percentage = Math.round((current / required) * 100);
  return (
    <div className='exp-bar flex items-center gap-2 text-xs'
    style={{ '--percentage': `${percentage}%` } as React.CSSProperties}>
      <Sparkles size={12} color='#8e3ffc' className='ml-1'/>
      {current}/{required}
      <span className='italic opacity-50'>
        {percentage}%
      </span>
    </div>
  );
}
