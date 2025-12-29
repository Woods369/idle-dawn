import type { ReactNode } from 'react';

interface ButtonProps {
  onClick?: () => void;
  disabled?: boolean;
  children: ReactNode;
  variant?: 'primary' | 'secondary';
}

export function Button({ onClick, disabled = false, children, variant = 'primary' }: ButtonProps) {
  return (
    <button 
      onClick={onClick} 
      disabled={disabled}
      className={disabled ? 'font-cinzel p-2 border-1 border-red-500 text-red-500 bg-gradient-to-b from-red-500 via-black to-red-500 font-bold opacity-50 cursor-not-allowed' : 'font-cinzel p-2 border-1 border-gold text-white bg-gradient-to-b from-gold via-yellow-900 to-gold font-bold'}
    >
      {disabled ? 'wait' : children}
    </button>
  );
}
