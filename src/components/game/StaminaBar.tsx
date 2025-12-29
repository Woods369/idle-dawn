import { HeartPulse } from 'lucide-react';

interface StaminaBarProps {
  current: number;
  max: number;
}

export function StaminaBar({ current, max }: StaminaBarProps) {
  const percentage = Math.round((current / max) * 100);

  return (
    <div 
      className="stamina-bar flex items-center gap-2 text-xs"
      style={{ '--percentage': `${percentage}%` } as React.CSSProperties}
    >
      <HeartPulse size={12} color='#fc3f4c' className='ml-1'/>
      {current}/{max} <span className='italic opacity-50'>{percentage}%</span> 
    </div>
  );
}