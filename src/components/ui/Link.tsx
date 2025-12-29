import type { ReactNode } from 'react';
import { navigate } from 'vike/client/router';

interface LinkProps {
  href: string;
  children: ReactNode;
  onClick?: () => void;
}

interface LinkButtonProps {
  href: string;
  children: ReactNode;
  onClick?:() => void;
}

export function Link({ href, children, onClick }: LinkProps) {
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    onClick?.();
    navigate(href);
  };
  return <a href={href} onClick={handleClick} className="hover:underline">{children}</a>;
}


export function LinkButton({ href, children, onClick }: LinkButtonProps) {
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    onClick?.();
    navigate(href);
  };
  return <a href={href} onClick={handleClick} className='font-cinzel p-2 border-1 border-gold text-white bg-gradient-to-b from-gold via-yellow-900 to-gold font-bold'>{children}</a>
}
